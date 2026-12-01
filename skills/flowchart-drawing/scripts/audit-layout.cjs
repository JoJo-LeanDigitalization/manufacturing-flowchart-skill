// 检查配套 draw.io 的可见连线、线端、线标、业务节点外廓和标题。原图只读。
const fs = require('node:fs/promises');
const { existsSync } = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createRequire } = require('node:module');
const { pathToFileURL } = require('node:url');

function inspectRenderedPage(checkTitles) {
  const ui = window.__flowchartLabelAuditUi;
  const graph = ui.editor.graph;
  const view = graph.view;
  graph.zoomTo(1);
  view.validate();

  function rectangle(box) {
    return { left: box.x, top: box.y, right: box.x + box.width, bottom: box.y + box.height };
  }

  function overlap(a, b) {
    return a.left <= b.right && a.right >= b.left && a.top <= b.bottom && a.bottom >= b.top;
  }

  function intersectsInterior(from, to, box) {
    let start = 0, end = 1;
    // Ignores contact at the outer rounding pixel of a label.
    for (const [a, b, lower, upper] of [
      [from.x, to.x, box.left + 0.5, box.right - 0.5],
      [from.y, to.y, box.top + 0.5, box.bottom - 0.5],
    ]) {
      if (a === b) {
        if (a <= lower || a >= upper) return false;
        continue;
      }
      const atLower = (lower - a) / (b - a);
      const atUpper = (upper - a) / (b - a);
      start = Math.max(start, Math.min(atLower, atUpper));
      end = Math.min(end, Math.max(atLower, atUpper));
    }
    return start < end;
  }

  function textOf(cell) {
    const element = document.createElement('div');
    element.innerHTML = graph.convertValueToString(cell);
    return (element.textContent || '').trim();
  }

  const graphToScreen = view.getDrawPane().getScreenCTM();
  const screenToGraph = graphToScreen.inverse();
  const labels = [];
  const titles = [];
  const strokes = [];
  const boxes = [];
  let edges = 0, withoutVisiblePaths = 0;
  const systemEndpointReviews = [];
  let systemEndpointsMeasured = 0;
  const arrowEndpointHits = [];
  const arrowEndpointUnverified = [];
  let arrowEndpointsChecked = 0;
  const sourceEndpointHits = [];
  const sourceEndpointUnverified = [];
  let sourceEndpointsChecked = 0;
  const contourCache = new Map();
  const decisionPortHits = [];
  const decisionPortUnverified = [];
  let decisionPortsChecked = 0;

  function paintedPaths(shape, selector) {
    return [...(shape?.node?.querySelectorAll(selector) || [])].filter(node => {
      const css = getComputedStyle(node);
      return css.visibility === 'visible' && css.display !== 'none' && Number(css.opacity) > 0 &&
        ((css.stroke !== 'none' && Number(css.strokeOpacity) > 0) ||
         (css.fill !== 'none' && Number(css.fillOpacity) > 0)) &&
         typeof node.getTotalLength === 'function' && node.getTotalLength() > 0;
    });
  }

  function asCanvas(node) {
    return screenToGraph.multiply(node.getScreenCTM());
  }

  function samplePath(node, transform, visit) {
    const length = node.getTotalLength();
    const samples = Math.max(1, Math.ceil(length / 2));
    const step = length / samples;
    let prior = node.getPointAtLength(0);
    for (let i = 1; i <= samples; i++) {
      const next = node.getPointAtLength(Math.min(length, i * step));
      // A move between separate SVG subpaths is not a drawn segment.
      if (Math.hypot(prior.x - next.x, prior.y - next.y) <= step + 0.6) {
        visit(prior.matrixTransform(transform), next.matrixTransform(transform));
      }
      prior = next;
    }
  }

  function contourOf(target) {
    if (!contourCache.has(target.id)) {
      const paths = paintedPaths(view.getState(target)?.shape, 'path,polygon,polyline,line,rect,ellipse,circle');
      const segments = [];
      for (const outline of paths) {
        samplePath(outline, asCanvas(outline), (from, to) => segments.push([from,to]));
      }
      const fills = paths.filter(node => typeof node.isPointInFill === 'function' &&
        getComputedStyle(node).fill !== 'none' && Number(getComputedStyle(node).fillOpacity) > 0)
        .map(node => ({ node, toLocal: asCanvas(node).inverse() }));
      contourCache.set(target.id, { segments, fills });
    }
    return contourCache.get(target.id);
  }

  function pointToSegment(point, [from, to]) {
    const dx = to.x - from.x, dy = to.y - from.y;
    const square = dx*dx + dy*dy;
    const fraction = square ? Math.min(1, Math.max(0,
      ((point.x-from.x)*dx + (point.y-from.y)*dy)/square)) : 0;
    return Math.hypot(point.x-from.x-fraction*dx, point.y-from.y-fraction*dy);
  }

  function visibleGap(points, contour) {
    // A stroke entering a frame is reported separately by the interior check.
    if (points.some(point => contour.fills.some(({node,toLocal}) =>
      node.isPointInFill(point.matrixTransform(toLocal))))) return 0;
    let gap = Infinity;
    for (const point of points) {
      for (const segment of contour.segments) gap = Math.min(gap, pointToSegment(point, segment));
    }
    return gap;
  }

  function inspectElectronicSource(edge, state, shown) {
    const { source } = edge;
    const { style } = state;
    if (style.shape !== 'mxgraph.lean_mapping.electronic_info_flow_edge' ||
      !source?.vertex || Number(style.sourcePerimeterSpacing || 0) > 0) return;
    const contour = contourOf(source);
    const shaft = shown[0];
    if (!shaft || !contour.segments.length) {
      sourceEndpointUnverified.push({ edge: edge.id, source: source.id, direction: '发送端' });
      return;
    }
    sourceEndpointsChecked++;
    const start = shaft.getPointAtLength(0).matrixTransform(asCanvas(shaft));
    const gap = visibleGap([start], contour);
    const tolerance = 3;
    if (gap > tolerance) {
      const frameText = [source, ...(source.children || [])].map(textOf).filter(Boolean).join(' / ');
      sourceEndpointHits.push({ edge: edge.id, source: source.id, direction: '发送端',
        text: frameText.slice(0, 160), gap: Number(gap.toFixed(1)), tolerance });
    }
  }

  function inspectOrdinarySystemEnd(edge, terminal, points, direction) {
    const state = view.getState(terminal);
    const style = state?.style;
    if (!terminal?.vertex || !style?.shape?.startsWith('stencil(')) return;
    const isSystem = (Number(style.container) === 1 && (terminal.children?.length || 0) > 0) ||
      ((graph.model.isLayer(terminal.parent) || view.getState(terminal.parent)?.style?.shape === 'swimlane') &&
       state.width >= 100 && state.height >= 50);
    const isEnd = direction === '接收端' && /^(?:结束|End)$/iu.test(textOf(terminal));
    if (!isSystem && !isEnd) return;
    const contour = contourOf(terminal);
    if (!contour.segments.length) return;
    systemEndpointsMeasured++;
    const gap = visibleGap(points, contour);
    if (gap <= 2.5) return;
    const frame = (terminal.children || []).map(textOf).filter(Boolean)[0] || textOf(terminal);
    systemEndpointReviews.push({
      edge: edge.id, terminal: terminal.id, frame: frame.slice(0, 160),
      kind: isEnd ? '结束' : '系统窗', direction, gap: Number(gap.toFixed(1)),
    });
  }

  function inspectArrow(edge, state, shown) {
    const style = state.style;
    const intrinsicArrow = /(?:manual|electronic)_info_flow_edge$/.test(style.shape || '');
    const marker = style.endArrow && style.endArrow !== 'none' && style.endArrow !== '0';
    if (!intrinsicArrow && marker && !Number(style.sourcePerimeterSpacing || 0) &&
      (!style.startArrow || style.startArrow === 'none' || style.startArrow === '0') && shown.length) {
      const shaft = shown[0];
      const point = shaft.getPointAtLength(0).matrixTransform(asCanvas(shaft));
      inspectOrdinarySystemEnd(edge, edge.source, [point], '发送端');
    }
    // Free ends and arrowless references have no required arrow-to-outline contact.
    if (!edge.target?.vertex || (!marker && !intrinsicArrow) || Number(style.targetPerimeterSpacing || 0) > 0) return;
    const contour = contourOf(edge.target);
    if (!shown.length || !contour.segments.length) {
      arrowEndpointUnverified.push({ edge: edge.id, target: edge.target.id });
      return;
    }
    arrowEndpointsChecked++;
    // The first path is the shaft. A native marker can be painted as a separate path.
    const shaft = shown[0];
    const end = shaft.getPointAtLength(shaft.getTotalLength()).matrixTransform(asCanvas(shaft));
    const terminalPaint = [end];
    const radius = Math.max(16, 2*(Number(style.endSize) || 6) + 2*(Number(style.strokeWidth) || 1));
    for (const part of shown.slice(1)) {
      samplePath(part, asCanvas(part), (from, to) => {
        for (const point of [from,to]) {
          if (Math.hypot(point.x-end.x,point.y-end.y) <= radius) terminalPaint.push(point);
        }
      });
    }
    if (!intrinsicArrow) inspectOrdinarySystemEnd(edge, edge.target, terminalPaint, '接收端');
    const gap = visibleGap(terminalPaint, contour);
    // Ordinary draw.io markers are inset from their ports, and library frames
    // can have a small inset of their own. Information flows paint their own tip.
    const tolerance = intrinsicArrow ? 3 : 7;
    if (gap > tolerance) {
      arrowEndpointHits.push({ edge: edge.id, target: edge.target.id, text: textOf(edge.target).slice(0,160),
        gap: Number(gap.toFixed(1)), tolerance });
    }
  }

  const cells = Object.values(graph.model.cells);
  const decisionStyles = new Set(['mxgraph.flowchart.decision', 'rhombus']);
  const decisionOutlines = new Map();
  const portTolerance = 1;

  for (const cell of cells) {
    const state = view.getState(cell);
    if (!cell.vertex || !decisionStyles.has(state?.style.shape)) continue;
    const outline = paintedPaths(state.shape, 'path,polygon')[0];
    if (!outline) {
      decisionOutlines.set(cell.id, { cell, tips: [] });
      continue;
    }
    const { x, y, width, height } = outline.getBBox();
    const toCanvas = asCanvas(outline);
    const tips = [
      ['上', x + width / 2, y], ['右', x + width, y + height / 2],
      ['下', x + width / 2, y + height], ['左', x, y + height / 2],
    ].map(([name, u, v]) => ({ name, point: new DOMPoint(u, v).matrixTransform(toCanvas) }));
    decisionOutlines.set(cell.id, { cell, tips });
  }

  function inspectDecisionPorts(edge, state, shown) {
    const { style, absolutePoints } = state;
    const intrinsic = /(?:manual|electronic)_info_flow_edge$/.test(style.shape || '');
    const hasMarker = value => value && value !== 'none' && value !== '0';
    // Arrowless annotation leaders are not flow links.
    if (!intrinsic && Number(style.dashed) === 1 && !hasMarker(style.startArrow) && !hasMarker(style.endArrow)) return;
    const ends = [
      { terminal: edge.source, point: absolutePoints?.[0], direction: '出线' },
      { terminal: edge.target, point: absolutePoints?.at(-1), direction: '进线' },
    ];
    if (intrinsic && shown.length) {
      // 58/59 paint their own endpoints, which can differ from the editor's link coordinates.
      const shaft = shown[0];
      const toCanvas = asCanvas(shaft);
      ends[0].point = shaft.getPointAtLength(0).matrixTransform(toCanvas);
      ends[1].point = shaft.getPointAtLength(shaft.getTotalLength()).matrixTransform(toCanvas);
    }
    for (const { terminal, point, direction } of ends) {
      const bound = decisionOutlines.get(terminal?.id);
      if (bound && (!point || !bound.tips.length || !shown.length)) {
        decisionPortUnverified.push({ edge: edge.id, node: bound.cell.id, direction });
        continue;
      }
      if (!point) continue;

      // A detached line on the outline looks connected. Flag it separately from a wrong port.
      const expected = bound ? [bound] : terminal ? [] :
        [...decisionOutlines.values()].filter(({ tips }) =>
          tips.some(({ point: start }, index) =>
            pointToSegment(point, [start, tips[(index + 1) % tips.length].point]) <= portTolerance));
      for (const { cell, tips } of expected) {
        let nearest = null;
        for (const tip of tips) {
          const distance = Math.hypot(point.x - tip.point.x, point.y - tip.point.y);
          if (!nearest || distance < nearest.distance) nearest = { name: tip.name, distance };
        }
        decisionPortsChecked++;
        if (bound && nearest.distance <= portTolerance) continue;
        const label = [edge, ...(edge.children || [])].map(textOf).filter(Boolean).join(' / ');
        decisionPortHits.push({ edge: edge.id, node: cell.id, text: textOf(cell), direction, label,
          reason: bound ? 'off-tip' : 'unbound', nearestTip: nearest.name,
          distance: Number(nearest.distance.toFixed(2)) });
      }
    }
  }

  for (const edge of cells) {
    const state = view.getState(edge);
    if (!edge.edge || !state || !state.shape?.node) continue;
    edges += 1;
    for (const label of [edge, ...(edge.children || [])]) {
      const rendered = view.getState(label)?.text?.boundingBox;
      const value = graph.convertValueToString(label).trim();
      if (rendered && value && rendered.width > 1 && rendered.height > 1) {
        labels.push({ id: label.id, owner: edge.id, value, box: rectangle(rendered) });
      }
    }
    const shown = paintedPaths(state.shape, 'path,polyline,line,polygon');
    if (!shown.length) withoutVisiblePaths += 1;
    inspectElectronicSource(edge, state, shown);
    inspectArrow(edge,state,shown);
    inspectDecisionPorts(edge, state, shown);
    for (const [index, node] of shown.entries()) {
      const transform = screenToGraph.multiply(node.getScreenCTM());
      const area = node.getBBox();
      const corners = [
        [area.x, area.y], [area.x + area.width, area.y],
        [area.x, area.y + area.height], [area.x + area.width, area.y + area.height],
      ].map(([x, y]) => new DOMPoint(x, y).matrixTransform(transform));
      const box = {
        left: Math.min(...corners.map(p => p.x)), top: Math.min(...corners.map(p => p.y)),
        right: Math.max(...corners.map(p => p.x)), bottom: Math.max(...corners.map(p => p.y)),
      };
      strokes.push({ owner: edge.id, node, box, transform, shaft: index === 0 });
    }
  }

  function nodeFill(state) {
    const candidates = state.shape?.node?.querySelectorAll('path,polygon,rect,ellipse,circle') || [];
    return [...candidates].filter(node => {
      const css = getComputedStyle(node);
      return css.visibility === 'visible' && css.display !== 'none' && Number(css.opacity) > 0 &&
        css.fill !== 'none' && Number(css.fillOpacity) > 0 && typeof node.isPointInFill === 'function';
    }).map(node => ({
      node, toLocal: node.getScreenCTM().inverse().multiply(graphToScreen),
    }));
  }

  for (const cell of cells) {
    if (!cell.vertex || cell.parent?.edge || cell.isConnectable?.() === false) continue;
    const state = view.getState(cell);
    if (!state || state.width < 16 || state.height < 16) continue;
    const style = state.style;
    const namedStyle = (cell.style || '').split(';');
    const parent = cell.parent && view.getState(cell.parent);
    const inBusinessLayer = graph.model.isLayer(cell.parent) || parent?.style?.shape === 'swimlane';
    const nestedAction = !inBusinessLayer && style.shape === 'rectangle' && style.rounded &&
      (style.container == 1 || (cell.children || []).length > 0);
    if (!inBusinessLayer && !nestedAction) continue;
    if (namedStyle.includes('text') || ['swimlane', 'group'].includes(style.shape) ||
        (style.strokeColor === 'none' || namedStyle.includes('strokeColor=none')) ||
        ['stage', 'branch', 'note'].includes(style.flowchartTitle) ||
        (['singleArrow','mxgraph.arrows2.arrow'].includes(style.shape) && /^\d{2}\s+\S/u.test(textOf(cell)))) {
      continue;
    }
    const fills = nodeFill(state);
    if (!fills.length) continue;
    const geometry = rectangle(state);
    // Ignore normal arrow tips on an outline. Require the visible stroke to reach the filled interior.
    const inset = 2;
    const box = { left: geometry.left + inset, right: geometry.right - inset,
      top: geometry.top + inset, bottom: geometry.bottom - inset };
    boxes.push({ id: cell.id, text: textOf(cell).slice(0, 160), box, fills });
  }

  if (checkTitles) {
    for (const cell of cells) {
      const state = view.getState(cell);
      const rendered = state?.text?.boundingBox;
      if (!cell.vertex || !rendered || rendered.width <= 1 || rendered.height <= 1) continue;
      const style = state.style;
      const explicit = style.flowchartTitle;
      const value = textOf(cell);
      const plainText = (cell.style || '').split(';').includes('text');
      const bold = (Number(style.fontStyle) & 1) ||
        /<(?:b|strong)\b/iu.test(graph.convertValueToString(cell));
      if (!value) continue;
      let kind = ['stage', 'branch', 'note'].includes(explicit) ? explicit : null;
      if (!kind) {
        if (['singleArrow', 'mxgraph.arrows2.arrow'].includes(style.shape) && /^\d{2}\s+\S/u.test(value)) {
          kind = 'stage';
        } else if (style.align === 'left' && (plainText || !style.strokeColor || style.strokeColor === 'none') &&
                   bold && /[（(][^）)]+[）)]$/u.test(value)) {
          kind = 'branch';
        } else if (plainText && graph.model.isLayer(cell.parent)) {
          kind = 'note';
        }
      }
      if (!kind) continue;

      const shapeNode = state.shape?.node;
      const candidateFills = kind === 'note' ? [] : shapeNode?.querySelectorAll('path,polygon,rect') || [];
      const painted = [...candidateFills].filter(node => {
        const css = getComputedStyle(node);
        return css.fill !== 'none' && Number(css.fillOpacity) > 0 && css.visibility === 'visible' &&
          typeof node.isPointInFill === 'function';
      });
      const labelBox = rectangle(rendered);
      const shapeBox = painted.length ? rectangle(state) : labelBox;
      const graphToShape = painted.map(node => node.getScreenCTM().inverse().multiply(graphToScreen));
      titles.push({ id: cell.id, kind, value, box: shapeBox, labelBox,
        painted, graphToShape, state });
    }
  }

  function crossesTitle(from, to, title) {
    if (intersectsInterior(from, to, title.labelBox)) return true;
    if (!title.painted.length || !intersectsInterior(from, to, title.box)) return false;
    const mid = new DOMPoint((from.x + to.x) / 2, (from.y + to.y) / 2);
    // Check the painted arrow, so an edge in the empty corner beside the tip stays clear.
    return title.painted.some((shape, index) => shape.isPointInFill(mid.matrixTransform(title.graphToShape[index])));
  }

  function crossesBox(from, to, item) {
    if (!intersectsInterior(from, to, item.box)) return false;
    const x = (from.x + to.x) / 2, y = (from.y + to.y) / 2;
    // Test real fill, so the clear corner of a diamond or rounded box is not occupied.
    return item.fills.some(({ node, toLocal }) => [[0,0], [-2,0], [2,0], [0,-2], [0,2]]
      .every(([dx,dy]) => node.isPointInFill(new DOMPoint(x+dx, y+dy).matrixTransform(toLocal))));
  }

  const hits = new Map();
  const selfLabelHits = new Map();
  const nodeHits = new Map();
  const titleHits = new Map();
  for (const { owner, node, box, transform } of strokes) {
    const nearby = labels.filter(label => overlap(box, label.box));
    const nearbyBoxes = boxes.filter(item => overlap(box, item.box));
    const adjacentTitles = titles.filter(title => overlap(box, title.box) || overlap(box, title.labelBox));
    if (!nearby.length && !nearbyBoxes.length && !adjacentTitles.length) continue;
    const length = node.getTotalLength();
    const samples = Math.max(1, Math.ceil(length / 2));
    const step = length / samples;
    let prior = node.getPointAtLength(0);
    for (let i = 1; i <= samples; i++) {
      const next = node.getPointAtLength(Math.min(length, i * step));
      // Do not connect two separate subpaths from one SVG path element.
      if (Math.hypot(prior.x - next.x, prior.y - next.y) <= step + 0.6) {
        const from = prior.matrixTransform(transform), to = next.matrixTransform(transform);
        for (const label of nearby) {
          const found = label.owner === owner ? selfLabelHits : hits;
          const key = JSON.stringify([owner, label.id]);
          if (!found.has(key) && intersectsInterior(from, to, label.box)) {
            found.set(key, { crossingEdge: owner, label: label.id, labelOnEdge: label.owner, text: label.value });
          }
        }
        for (const item of nearbyBoxes) {
          const key = JSON.stringify([owner, item.id]);
          if (!nodeHits.has(key) && crossesBox(from, to, item)) {
            const edge = graph.model.getCell(owner);
            const relation = edge.source?.id === item.id ? 'source' : edge.target?.id === item.id ? 'target' : 'other';
            nodeHits.set(key, { crossingEdge: owner, node: item.id, relation, text: item.text });
          }
        }
        for (const title of adjacentTitles) {
          if (crossesTitle(from, to, title)) {
            titleHits.set(JSON.stringify([owner, title.id]), {
              crossingEdge: owner, title: title.id, kind: title.kind, text: title.value,
            });
          }
        }
      }
      prior = next;
    }
  }
  // Use the rendered label bounds and the actual filled contour of the node.
  // Empty corners beside a diamond or a delay shape should remain available.
  const labelNodeHits = [];
  for (const label of labels) {
    for (const item of boxes) {
      const left = Math.max(label.box.left, item.box.left);
      const right = Math.min(label.box.right, item.box.right);
      const top = Math.max(label.box.top, item.box.top);
      const bottom = Math.min(label.box.bottom, item.box.bottom);
      if (right - left <= 1 || bottom - top <= 1) continue;
      const columns = Math.ceil((right - left) / 3);
      const rows = Math.ceil((bottom - top) / 3);
      let intersectsFill = false;
      for (let row = 0; row < rows && !intersectsFill; row++) {
        const y = top + (bottom - top) * (row + 0.5) / rows;
        for (let column = 0; column < columns && !intersectsFill; column++) {
          const x = left + (right - left) * (column + 0.5) / columns;
          intersectsFill = item.fills.some(({ node, toLocal }) =>
            [[-0.5, 0], [0.5, 0], [0, -0.5], [0, 0.5]].every(([dx, dy]) =>
              node.isPointInFill(new DOMPoint(x + dx, y + dy).matrixTransform(toLocal))));
        }
      }
      if (intersectsFill) {
        labelNodeHits.push({ label: label.id, labelOnEdge: label.owner, labelText: label.value,
          node: item.id, text: item.text });
      }
    }
  }

  // 箭头标题的文字边框常包含排版留白。取实际渲染字框内的点，
  // 用可见底色的填充轮廓验证，避免把外接矩形当作箭形。
  function renderedCharacterBoxes(textNode) {
    const html = textNode?.localName === 'foreignObject' ?
      textNode : textNode?.querySelector('foreignObject');
    const characters = [];
    if (html) {
      const walker = document.createTreeWalker(html, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        let offset = 0;
        for (const character of node.data) {
          const end = offset + character.length;
          if (character.trim()) {
            const range = document.createRange();
            range.setStart(node, offset);
            range.setEnd(node, end);
            for (const rect of range.getClientRects()) {
              if (rect.width > 1 && rect.height > 1) {
                characters.push({ character, rect, toCanvas: screenToGraph });
              }
            }
          }
          offset = end;
        }
      }
      return characters;
    }
    for (const text of textNode?.querySelectorAll('text') || []) {
      const value = text.textContent;
      const length = text.getNumberOfChars();
      // SVG 字符索引与文字对应不明时交回目检。
      if (value.length !== length) continue;
      const toCanvas = asCanvas(text);
      for (let index = 0; index < length; index++) {
        if (!value[index].trim()) continue;
        const rect = text.getExtentOfChar(index);
        if (rect.width > 1 && rect.height > 1) {
          characters.push({ character: value[index], rect, toCanvas });
        }
      }
    }
    return characters;
  }

  const titleTextOverflowHits = [];
  const titleTextOverflowUnverified = [];
  let arrowTitleTextChecked = 0;
  for (const title of titles) {
    const { style } = title.state;
    if (title.kind !== 'stage' ||
        !['singleArrow', 'mxgraph.arrows2.arrow'].includes(style.shape) ||
        (style.direction || 'east') !== 'east' || Number(style.rotation || 0) !== 0 ||
        Number(style.flipH || 0) || Number(style.flipV || 0)) continue;
    const chars = renderedCharacterBoxes(title.state.text?.node);
    if (!title.painted.length || !chars.length) {
      titleTextOverflowUnverified.push({ title: title.id, text: title.value });
      continue;
    }
    arrowTitleTextChecked++;
    const outside = chars.filter(({ rect, toCanvas }) => {
      const xs = [0.20, 0.50, 0.85];
      const ys = [0.27, 0.50, 0.73];
      return xs.some(x => ys.some(y => {
        const point = new DOMPoint(rect.x + rect.width * x, rect.y + rect.height * y)
          .matrixTransform(toCanvas);
        return !title.painted.some((fill, index) =>
          fill.isPointInFill(point.matrixTransform(title.graphToShape[index])));
      }));
    });
    if (outside.length) {
      titleTextOverflowHits.push({ title: title.id, text: title.value,
        outsideCharacters: outside.map(({ character }) => character).join('') });
    }
  }

  // 只接受图层上无字、无描边、不可连接且明确固定的矩形底色。
  // 圆角矩形只核对实际 SVG 直边，弧段交给目检。
  const regions = [];
  const roundedRegions = [];
  for (const cell of cells) {
    if (!cell.vertex || !graph.model.isLayer(cell.parent) ||
        cell.isConnectable?.() !== false || textOf(cell)) continue;
    const state = view.getState(cell);
    if (!state || state.width < 128 || state.height < 100) continue;
    const { style } = state;
    if (!['rectangle', 'label'].includes(style.shape) || Number(style.rotation || 0) ||
        Number(style.movable) !== 0 || Number(style.resizable) !== 0 ||
        (Number(style.locked) !== 1 && Number(style.pointerEvents) !== 0)) continue;
    const fills = nodeFill(state);
    if (fills.length !== 1) continue;
    const { node } = fills[0];
    if (node.localName !== 'rect' || getComputedStyle(node).stroke !== 'none') continue;
    const { x, y, width, height } = node.getBBox();
    const transform = asCanvas(node);
    const start = new DOMPoint(x, y).matrixTransform(transform);
    const end = new DOMPoint(x + width, y + height).matrixTransform(transform);
    if (transform.b !== 0 || transform.c !== 0 || start.x >= end.x || start.y >= end.y) continue;
    const box = { left: start.x, top: start.y, right: end.x, bottom: end.y };
    const rx = node.rx.baseVal.value;
    const ry = node.ry.baseVal.value;
    if (Number(style.rounded || 0) && (rx || ry)) {
      roundedRegions.push({ id: cell.id, box,
        rx: Math.min((rx || ry) * transform.a, (end.x - start.x) / 2),
        ry: Math.min((ry || rx) * transform.d, (end.y - start.y) / 2),
        contains: point => node.isPointInFill(point.matrixTransform(fills[0].toLocal)) });
    } else if (!Number(style.rounded || 0) && !rx && !ry) {
      regions.push({ id: cell.id, box });
    }
  }

  function crossingRegionSides(label, region) {
    const xOverlap = Math.min(label.right, region.right) - Math.max(label.left, region.left);
    const yOverlap = Math.min(label.bottom, region.bottom) - Math.max(label.top, region.top);
    const tolerance = 2;
    if (xOverlap <= tolerance || yOverlap <= tolerance) return [];
    const straddles = (low, high, boundary) => boundary - low > tolerance && high - boundary > tolerance;
    return [
      ['左', straddles(label.left, label.right, region.left)],
      ['右', straddles(label.left, label.right, region.right)],
      ['上', straddles(label.top, label.bottom, region.top)],
      ['下', straddles(label.top, label.bottom, region.bottom)],
    ].filter(([, crosses]) => crosses).map(([side]) => side);
  }

  const labelRegionBoundaryReviews = [];
  const labelRoundedRegionBoundaryReviews = [];

  function crossesRoundedStraightSides(label, { box, rx, ry }) {
    // 两侧都须有可见余量；沿边重叠不得只碰到圆角弧或转角。
    const tolerance = 0.75;
    const overlapLength = (a, b, c, d) => Math.min(b, d) - Math.max(a, c);
    const crosses = (start, end, boundary) =>
      boundary - start > tolerance && end - boundary > tolerance;
    const flatY = overlapLength(label.top, label.bottom, box.top + ry, box.bottom - ry) > 2;
    const flatX = overlapLength(label.left, label.right, box.left + rx, box.right - rx) > 2;
    return [
      ['左', flatY && crosses(label.left, label.right, box.left)],
      ['右', flatY && crosses(label.left, label.right, box.right)],
      ['上', flatX && crosses(label.top, label.bottom, box.top)],
      ['下', flatX && crosses(label.top, label.bottom, box.bottom)],
    ].filter(([, crossesSide]) => crossesSide).map(([side]) => side);
  }

  for (const label of labels) {
    const edge = graph.model.getCell(label.owner);
    const source = view.getState(edge.source);
    const target = view.getState(edge.target);
    if (!source || !target) continue;
    for (const region of regions) {
      const box = region.box;
      const within = state => {
        const x = state.x + state.width / 2, y = state.y + state.height / 2;
        return x > box.left && x < box.right && y > box.top && y < box.bottom;
      };
      if (within(source) === within(target)) continue;
      const sides = crossingRegionSides(label.box, box);
      if (sides.length) labelRegionBoundaryReviews.push({ label: label.id, edge: label.owner,
        labelText: textOf(graph.model.getCell(label.id)), region: region.id, sides });
    }
    for (const region of roundedRegions) {
      const within = state => region.contains(new DOMPoint(
        state.x + state.width / 2, state.y + state.height / 2));
      if (within(source) === within(target)) continue;
      const sides = crossesRoundedStraightSides(label.box, region);
      if (sides.length) labelRoundedRegionBoundaryReviews.push({ label: label.id, edge: label.owner,
        labelText: textOf(graph.model.getCell(label.id)), region: region.id, sides });
    }
  }

  function segmentGapUnderLabel(from, to, box) {
    // 在同一水平投影上量垂直距离。与标签无横向重叠的线段不参加。
    const left = Math.max(box.left, Math.min(from.x, to.x));
    const right = Math.min(box.right, Math.max(from.x, to.x));
    if (right <= left) return Infinity;
    const yAt = x => from.y + (x - from.x) * (to.y - from.y) / (to.x - from.x);
    const y1 = yAt(left), y2 = yAt(right);
    return Math.max(0, box.top - Math.max(y1, y2), Math.min(y1, y2) - box.bottom);
  }

  const gapLimit = 8;
  const swapPoint = point => ({ x: point.y, y: point.x });
  const swapBox = box => ({ left: box.top, right: box.bottom, top: box.left, bottom: box.right });
  function adjacentRuns(neighbor, projectedBox, ownGap, vertical = false) {
    const runs = [];
    samplePath(neighbor.node, neighbor.transform, (start, end) => {
      const from = vertical ? swapPoint(start) : start;
      const to = vertical ? swapPoint(end) : end;
      if (Math.abs(from.y - to.y) > 0.02) return;
      const gap = segmentGapUnderLabel(from, to, projectedBox);
      if (gap > gapLimit || gap === 0 || gap + 2 >= ownGap) return;
      const left = Math.max(projectedBox.left, Math.min(from.x, to.x));
      const right = Math.min(projectedBox.right, Math.max(from.x, to.x));
      const prior = runs.at(-1);
      if (prior && Math.abs(prior.y - from.y) <= 0.02 &&
          left <= prior.right + 0.02 && right >= prior.left - 0.02) {
        prior.left = Math.min(prior.left, left);
        prior.right = Math.max(prior.right, right);
      } else {
        runs.push({ y: from.y, left, right, gap });
      }
    });
    return runs;
  }

  // 近线只作目检提示。先量自有电子信息流，再比较标签附近的长水平邻线。
  // 已穿标的情况仍由原有相交检查报告。
  const nearbyLineReviews = [];
  let electronicLabelsChecked = 0;
  const shafts = strokes.filter(stroke => stroke.shaft);
  for (const label of labels) {
    const owner = graph.model.getCell(label.owner);
    if (view.getState(owner)?.style.shape !== 'mxgraph.lean_mapping.electronic_info_flow_edge') continue;
    const own = shafts.find(stroke => stroke.owner === label.owner);
    if (!own) continue;
    const box = label.box;
    let ownGap = Infinity;
    samplePath(own.node, own.transform, (from, to) => {
      ownGap = Math.min(ownGap, segmentGapUnderLabel(from, to, box));
    });
    if (!Number.isFinite(ownGap)) continue;
    electronicLabelsChecked++;
    const expanded = { ...box, top: box.top - gapLimit, bottom: box.bottom + gapLimit };
    for (const neighbor of shafts) {
      if (neighbor.owner === label.owner || !overlap(expanded, neighbor.box) ||
          hits.has(JSON.stringify([neighbor.owner, label.id]))) continue;
      const runs = adjacentRuns(neighbor, box, ownGap);
      const run = runs.find(item => item.right - item.left >= (box.right - box.left) * 0.6);
      if (run) {
        nearbyLineReviews.push({ label: label.id, edge: label.owner, nearbyEdge: neighbor.owner,
          labelText: textOf(graph.model.getCell(label.id)), gap: Number(run.gap.toFixed(1)),
          ownGap: Number(ownGap.toFixed(1)), gapLimit });
      }
    }
  }

  // 竖向电子信息流的线标仍用真实渲染线身。沿水平和竖直投影，
  // 找足够长、明显比自有线更近的邻边，包括横向注释引线。
  const verticalNearbyLineReviews = [];
  let verticalElectronicLabelsChecked = 0;
  function measureNeighborRun(neighbor, box, vertical, ownGap) {
    const projectedBox = vertical ? swapBox(box) : box;
    const minimumSpan = (projectedBox.right - projectedBox.left) * 0.5;
    return adjacentRuns(neighbor, projectedBox, ownGap, vertical)
      .filter(run => run.right - run.left >= minimumSpan)
      .reduce((minimum, run) => Math.min(minimum, run.gap), Infinity);
  }

  for (const label of labels) {
    const edge = graph.model.getCell(label.owner);
    if (view.getState(edge)?.style.shape !== 'mxgraph.lean_mapping.electronic_info_flow_edge') continue;
    const own = shafts.find(stroke => stroke.owner === label.owner);
    if (!own || own.box.bottom - own.box.top < 2 * (own.box.right - own.box.left)) continue;
    const box = label.box;
    const sidewaysBox = swapBox(box);
    let ownGap = Infinity;
    samplePath(own.node, own.transform, (from, to) => {
      ownGap = Math.min(ownGap, segmentGapUnderLabel(swapPoint(from), swapPoint(to), sidewaysBox));
    });
    if (!Number.isFinite(ownGap)) continue;
    verticalElectronicLabelsChecked++;
    const expanded = { left: box.left - gapLimit, right: box.right + gapLimit,
      top: box.top - gapLimit, bottom: box.bottom + gapLimit };
    for (const neighbor of shafts) {
      if (neighbor.owner === label.owner || !overlap(expanded, neighbor.box) ||
          hits.has(JSON.stringify([neighbor.owner, label.id]))) continue;
      const horizontalGap = measureNeighborRun(neighbor, box, false, ownGap);
      const verticalGap = measureNeighborRun(neighbor, box, true, ownGap);
      const gap = Math.min(horizontalGap, verticalGap);
      if (!Number.isFinite(gap)) continue;
      verticalNearbyLineReviews.push({ label: label.id, edge: label.owner, nearbyEdge: neighbor.owner,
        labelText: textOf(graph.model.getCell(label.id)), neighborAxis: horizontalGap <= verticalGap ? '水平' : '竖直',
        gap: Number(gap.toFixed(1)), ownGap: Number(ownGap.toFixed(1)), gapLimit });
    }
  }

  // 检查不同业务连线在非共享端点段上的长段共线重叠（防范无跳线遮挡），仅作目检提示。
  const axisRuns = [];
  function isArrowlessDashed(edge) {
    const style = view.getState(edge)?.style || {};
    const intrinsic = /(?:manual|electronic)_info_flow_edge$/.test(style.shape || '');
    const hasMarker = v => v && v !== 'none' && v !== '0';
    return !intrinsic && Number(style.dashed) === 1 && !hasMarker(style.startArrow) && !hasMarker(style.endArrow);
  }
  function pushMergedRun(list, axis, coord, low, high) {
    const prior = list.at(-1);
    if (prior && prior.axis === axis && Math.abs(prior.coord - coord) <= 0.35 &&
        low <= prior.max + 0.6 && high >= prior.min - 0.6) {
      prior.min = Math.min(prior.min, low);
      prior.max = Math.max(prior.max, high);
    } else {
      list.push({ axis, coord, min: low, max: high });
    }
  }
  for (const shaft of shafts) {
    const edgeCell = graph.model.getCell(shaft.owner);
    if (!edgeCell || isArrowlessDashed(edgeCell)) continue;
    const merged = [];
    samplePath(shaft.node, shaft.transform, (from, to) => {
      if (Math.abs(from.y - to.y) <= 0.25 && Math.abs(from.x - to.x) > 0.25) {
        pushMergedRun(merged, '水平', (from.y + to.y) / 2, Math.min(from.x, to.x), Math.max(from.x, to.x));
      } else if (Math.abs(from.x - to.x) <= 0.25 && Math.abs(from.y - to.y) > 0.25) {
        pushMergedRun(merged, '竖直', (from.x + to.x) / 2, Math.min(from.y, to.y), Math.max(from.y, to.y));
      }
    });
    for (const run of merged) {
      if (run.max - run.min >= 12) {
        axisRuns.push({
          owner: shaft.owner, sourceId: edgeCell.source?.id || null, targetId: edgeCell.target?.id || null,
          ...run,
        });
      }
    }
  }
  function touchesTerminalBox(run, cellId, ovMin, ovMax) {
    if (!cellId) return false;
    const st = view.getState(graph.model.getCell(cellId));
    if (!st) return false;
    const pad = 6;
    if (run.axis === '水平') {
      return run.coord >= st.y - pad && run.coord <= st.y + st.height + pad &&
        ovMin <= st.x + st.width + pad && ovMax >= st.x - pad;
    }
    return run.coord >= st.x - pad && run.coord <= st.x + st.width + pad &&
      ovMin <= st.y + st.height + pad && ovMax >= st.y - pad;
  }
  const collinearMap = new Map();
  for (let i = 0; i < axisRuns.length; i++) {
    const a = axisRuns[i];
    for (let j = i + 1; j < axisRuns.length; j++) {
      const b = axisRuns[j];
      if (a.owner === b.owner || a.axis !== b.axis) continue;
      const perp = Math.abs(a.coord - b.coord);
      if (perp > 2) continue;
      const ovMin = Math.max(a.min, b.min);
      const ovMax = Math.min(a.max, b.max);
      const overlapLength = ovMax - ovMin;
      if (overlapLength < 12) continue;
      // 同一源框引出的分流共干或同一目标框汇入的短桩不报。
      if (a.sourceId && a.sourceId === b.sourceId && touchesTerminalBox(a, a.sourceId, ovMin, ovMax)) continue;
      if (a.targetId && a.targetId === b.targetId && touchesTerminalBox(a, a.targetId, ovMin, ovMax)) continue;
      const [edgeA, edgeB] = a.owner < b.owner ? [a.owner, b.owner] : [b.owner, a.owner];
      const key = `${edgeA}|${edgeB}|${a.axis}`;
      const existing = collinearMap.get(key);
      if (!existing || overlapLength > existing.overlapLength) {
        collinearMap.set(key, {
          edgeA, edgeB, axis: a.axis,
          overlapLength: Number(overlapLength.toFixed(1)),
          gap: Number(perp.toFixed(1)),
        });
      }
    }
  }
  const collinearOverlapReviews = [...collinearMap.values()];

  // 检查 58/59 信息流与其它业务连线的无跳线交叉（draw.io 不为自定义信息流绘制跨线弧），仅作目检提示。
  function segmentsProperlyCross(p1, p2, p3, p4) {
    const orient = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    const o1 = orient(p1, p2, p3), o2 = orient(p1, p2, p4);
    const o3 = orient(p3, p4, p1), o4 = orient(p3, p4, p2);
    if (o1 * o2 >= 0 || o3 * o4 >= 0) return null;
    const denom = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
    if (Math.abs(denom) < 1e-6) return null;
    const t = ((p1.x - p3.x) * (p3.y - p4.y) - (p1.y - p3.y) * (p3.x - p4.x)) / denom;
    return { x: p1.x + t * (p2.x - p1.x), y: p1.y + t * (p2.y - p1.y) };
  }
  const edgePolylines = [];
  for (const shaft of shafts) {
    const edgeCell = graph.model.getCell(shaft.owner);
    if (!edgeCell || isArrowlessDashed(edgeCell)) continue;
    const shapeName = view.getState(edgeCell)?.style?.shape || '';
    const isInfoFlow = /(?:manual|electronic)_info_flow_edge$/.test(shapeName);
    const segs = [];
    samplePath(shaft.node, shaft.transform, (from, to) => segs.push([from, to]));
    if (!segs.length) continue;
    edgePolylines.push({
      owner: shaft.owner,
      isInfoFlow,
      box: shaft.box,
      start: segs[0][0],
      end: segs.at(-1)[1],
      segs,
    });
  }
  const crossingMap = new Map();
  for (let i = 0; i < edgePolylines.length; i++) {
    const a = edgePolylines[i];
    for (let j = i + 1; j < edgePolylines.length; j++) {
      const b = edgePolylines[j];
      if (!a.isInfoFlow && !b.isInfoFlow) continue;
      if (!overlap(a.box, b.box)) continue;
      let hit = null;
      for (const [p1, p2] of a.segs) {
        for (const [p3, p4] of b.segs) {
          const pt = segmentsProperlyCross(p1, p2, p3, p4);
          if (!pt) continue;
          const nearEnd = [a.start, a.end, b.start, b.end].some(e => Math.hypot(pt.x - e.x, pt.y - e.y) <= 8);
          if (!nearEnd) { hit = pt; break; }
        }
        if (hit) break;
      }
      if (hit) {
        const [edgeA, edgeB] = a.owner < b.owner ? [a.owner, b.owner] : [b.owner, a.owner];
        const key = `${edgeA}|${edgeB}`;
        if (!crossingMap.has(key)) {
          crossingMap.set(key, {
            edgeA, edgeB, x: Number(hit.x.toFixed(1)), y: Number(hit.y.toFixed(1)),
          });
        }
      }
    }
  }
  const infoFlowCrossingReviews = [...crossingMap.values()];

  const labelTitleHits = [];
  for (const label of labels) {
    for (const title of titles) {
      const width = Math.min(label.box.right, title.labelBox.right) - Math.max(label.box.left, title.labelBox.left);
      const height = Math.min(label.box.bottom, title.labelBox.bottom) - Math.max(label.box.top, title.labelBox.top);
      if (width <= 1 || height <= 1) continue;
      labelTitleHits.push({ label: label.id, labelOnEdge: label.owner, labelText: label.value,
        title: title.id, kind: title.kind, text: title.value });
    }
  }
  return { edges, labels: labels.length, withoutVisiblePaths, hits: [...hits.values()],
    selfLabelHits: [...selfLabelHits.values()], nodeHits: [...nodeHits.values()], labelNodeHits,
    systemEndpointsMeasured, systemEndpointReviews, collinearOverlapReviews, infoFlowCrossingReviews,
    arrowEndpointsChecked, arrowEndpointHits, arrowEndpointUnverified,
    sourceEndpointsChecked, sourceEndpointHits, sourceEndpointUnverified,
    decisionNodes: decisionOutlines.size, decisionPortsChecked, decisionPortHits, decisionPortUnverified,
    titles: titles.length, titleHits: [...titleHits.values()], labelTitleHits,
    arrowTitleTextChecked, titleTextOverflowHits, titleTextOverflowUnverified,
    fixedRectangularRegions: regions.length, labelRegionBoundaryReviews,
    electronicLabelsChecked, nearbyLineReviews,
    fixedRoundedRegions: roundedRegions.length, labelRoundedRegionBoundaryReviews,
    verticalElectronicLabelsChecked, verticalNearbyLineReviews };
}

async function findEditorFrame(tab) {
  for (let i = 0; i < 140; i++) {
    for (const frame of tab.frames()) {
      if (await frame.locator('.geDiagramContainer svg').count()) return frame;
    }
    await tab.waitForTimeout(200);
  }
  throw Error('编辑器未加载 SVG 画布');
}

async function main() {
  const [source, root, mode, ...extra] = process.argv.slice(2);
  const includeTitles = mode === '--include-titles' || mode === '--含标题';
  if (!source || !root || (mode && !includeTitles) || extra.length || !source.endsWith('.drawio')) {
    throw Error('用法：node audit-layout.cjs 文件.drawio 软件交付根目录 [--include-titles]');
  }
  const software = path.join(path.resolve(root), '软件');
  const launch = path.join(software, '接入AI.cjs');
  if (!existsSync(launch)) throw Error('软件交付根目录下需要有 软件/接入AI.cjs');
  const packagedNode = path.join(software, '运行时/linux-x64/node');
  const executable = process.platform === 'linux' && process.arch === 'x64' && existsSync(packagedNode) ?
    packagedNode : process.execPath;
  await fs.access(path.resolve(source));
  let chromium;
  try {
    const requireFromShell = createRequire(path.join(process.cwd(), 'package.json'));
    ({ chromium } = requireFromShell(process.env.DRAWIO_PLAYWRIGHT_MODULE || 'playwright'));
  } catch {
    throw Error('请在有 Playwright 的目录运行，或用 DRAWIO_PLAYWRIGHT_MODULE 指向已安装模块');
  }
  const sdk = path.join(software, 'node_modules/@modelcontextprotocol/sdk/dist/esm/client');
  const { Client } = await import(pathToFileURL(path.join(sdk, 'index.js')));
  const { StdioClientTransport } = await import(pathToFileURL(path.join(sdk, 'stdio.js')));
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'flowchart-label-audit-'));
  const client = new Client({ name: 'local-flowchart-label-audit', version: '1.0.0' });
  let browser;
  async function call(name, args = {}) {
    const response = await client.callTool({ name, arguments: args });
    const message = response.content.filter(p => p.type === 'text').map(p => p.text).join('\n');
    if (response.isError) throw Error(message);
    return message;
  }
  try {
    await client.connect(new StdioClientTransport({
      command: executable, args: [launch], stderr: 'pipe',
      env: { ...process.env, PORT: '0', BROWSER: 'none', DRAWIO_DATA_DIR: tmp },
    }));
    const session = await call('start_session');
    const url = session.match(/Browser URL: (\S+)/)?.[1];
    if (!url || !['127.0.0.1', 'localhost'].includes(new URL(url).hostname)) throw Error('未获得本机编辑器地址');
    await call('load_diagram', { path: path.resolve(source) });
    const pagesList = await call('list_pages');
    const count = Number(pagesList.match(/Pages \((\d+)\)/)?.[1]);
    if (!count) throw Error('未找到可检查的图页');
    const executablePath = process.env.DRAWIO_CHROMIUM || undefined;
    browser = await chromium.launch({ executablePath });
    const tab = await browser.newPage({ viewport: { width: 1440, height: 960 } });
    const editorOrigin = new URL(url).origin;
    await tab.route('**/*', route => {
      const target = new URL(route.request().url());
      return target.origin === editorOrigin || ['data:', 'blob:'].includes(target.protocol) ?
        route.continue() : route.abort();
    });
    await tab.goto(url);
    const frame = await findEditorFrame(tab);
    await frame.evaluate(() => {
      const getSelectionState = EditorUi.prototype.getSelectionState;
      EditorUi.prototype.getSelectionState = function(...args) {
        window.__flowchartLabelAuditUi = this;
        return getSelectionState.apply(this, args);
      };
    });
    const graph = frame.locator('.geDiagramContainer');
    await graph.click({ button: 'right', position: { x: 20, y: 25 } });
    await tab.keyboard.press('Escape');
    await frame.waitForFunction(() => !!window.__flowchartLabelAuditUi, null, { timeout: 7500 });
    const pages = [];
    for (let i = 0; i < count; i++) {
      const name = await frame.evaluate(index => {
        const ui = window.__flowchartLabelAuditUi;
        if (ui.pages?.length) {
          const target = ui.pages[index];
          if (ui.currentPage !== target) ui.selectPage(target, true);
          return target.getName();
        }
        if (index > 0) throw Error('编辑器未能切换到待核对页');
        return '当前页';
      }, i);
      await frame.evaluate(() => document.fonts.ready);
      pages.push({ page: i + 1, name, ...(await frame.evaluate(inspectRenderedPage, includeTitles)) });
    }
    process.stdout.write(JSON.stringify({ file: path.basename(source), pages }, null, 2) + '\n');
    if (pages.some(p => p.withoutVisiblePaths || p.arrowEndpointUnverified.length ||
      p.sourceEndpointUnverified.length || p.decisionPortUnverified.length)) process.exitCode = 2;
    else if (pages.some(p => p.hits.length || p.selfLabelHits.length || p.nodeHits.length ||
      p.arrowEndpointHits.length || p.sourceEndpointHits.length || p.decisionPortHits.length ||
      p.titleHits.length || p.labelTitleHits.length || p.labelNodeHits.length ||
      p.titleTextOverflowHits.length)) process.exitCode = 1;
  } finally {
    await browser?.close();
    await client.close();
    await fs.rm(tmp, { recursive: true, force: true });
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 2;
});

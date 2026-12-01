"""只读比较同一底稿与保存结果的连线、接点及线标位置。"""

import argparse
import base64
import json
import re
import sys
import xml.etree.ElementTree as ET
import zlib
from pathlib import Path
from urllib.parse import unquote


ROUTE_STYLE = {'edgeStyle', 'elbow', 'orthogonal', 'noEdgeStyle', 'curved', 'rounded'}
LABEL_STYLE = {'align', 'verticalAlign', 'labelPosition', 'verticalLabelPosition',
               'spacing', 'spacingTop', 'spacingBottom', 'spacingLeft', 'spacingRight'}


def graph_pages(path):
    document = ET.parse(path).getroot()
    if document.tag == 'mxGraphModel':
        yield document
        return
    diagrams = document.findall('diagram') if document.tag == 'mxfile' else []
    if not diagrams:
        raise ValueError(f'{path.name} 没有 draw.io 图页')
    for diagram in diagrams:
        model = diagram.find('mxGraphModel')
        if model is None:
            encoded = ''.join((diagram.text or '').split())
            payload = zlib.decompress(base64.b64decode(encoded, validate=True), -15)
            model = ET.fromstring(unquote(payload.decode('utf-8')))
        if model.tag != 'mxGraphModel':
            raise ValueError(f'{path.name} 的图页没有图模型')
        yield model


def styles(cell):
    raw = cell.get('style', '')
    return dict(part.split('=', 1) for part in raw.split(';') if '=' in part)


def geometry_attributes(element):
    if element.tag not in ('mxGeometry', 'mxPoint'):
        return element.attrib
    # mxCodec omits default zero coordinates when saving a graph.
    return {key: value for key, value in element.attrib.items()
            if key not in ('x', 'y') or not re.fullmatch(r'[+-]?0+(?:\.0*)?', value)}


def geometry(element):
    if element is None:
        return None
    return {
        '元素': element.tag,
        '属性': geometry_attributes(element),
        '子项': [geometry(child) for child in element],
    }


def edges(model):
    root = model.find('root')
    if root is None:
        raise ValueError('图页没有单元列表')
    cells = {}
    labels = {}
    for item in root:
        cell = item if item.tag == 'mxCell' else item.find('mxCell')
        if cell is None:
            continue
        cell_id = cell.get('id') or item.get('id')
        if not cell_id or cell_id in cells:
            raise ValueError(f'图页的单元编号缺失或重复 {cell_id}')
        value = cell.get('value', item.get('label', ''))
        cells[cell_id] = (cell, value)
        labels.setdefault(cell.get('parent'), []).append((cell_id, cell, value))

    mapped = {}
    for cell_id, (cell, value) in cells.items():
        if cell.get('edge') != '1':
            continue
        edge_style = styles(cell)
        shape = cell.find('mxGeometry')
        anchors = {key: val for key, val in edge_style.items() if key.startswith(('entry', 'exit'))}
        course = {key: val for key, val in edge_style.items() if key in ROUTE_STYLE}
        points = [] if shape is None else [
            geometry(child) for child in shape if child.get('as') in ('sourcePoint', 'targetPoint', 'points')
        ]
        attributes = geometry_attributes(shape) if shape is not None else {}
        location = {key: attributes[key] for key in ('x', 'y', 'relative') if key in attributes}
        if shape is not None and (offset := shape.find("mxPoint[@as='offset']")) is not None:
            location['偏移'] = geometry_attributes(offset)
        children = {
            child_id: {'文字': label, '位置': geometry(child.find('mxGeometry')),
                       '对齐': {k: v for k, v in styles(child).items() if k in LABEL_STYLE}}
            for child_id, child, label in labels.get(cell_id, []) if label.strip()
        }
        mapped[cell_id] = {
            '源与目标': [cell.get('parent'), cell.get('source'), cell.get('target')],
            '指定接点': anchors,
            '走线样式': course,
            '折点与自由线端': points,
            '线标': {'文字': value, '位置': location if value else {},
                     '对齐': {k: v for k, v in edge_style.items() if k in LABEL_STYLE} if value else {},
                     '子线标': children},
        }
    return mapped


def compare(before, after):
    pages = []
    left_pages = [edges(model) for model in graph_pages(before)]
    right_pages = [edges(model) for model in graph_pages(after)]
    if len(left_pages) != len(right_pages):
        raise ValueError(f'页数从 {len(left_pages)} 变为 {len(right_pages)}')
    for index, (left, right) in enumerate(zip(left_pages, right_pages), 1):
        changes = []
        for edge_id in sorted(left.keys() | right.keys()):
            prior, actual = left.get(edge_id), right.get(edge_id)
            if prior is None or actual is None:
                changes.append({'线': edge_id, '需核实': True, '变化': '新增' if prior is None else '缺失'})
                continue
            changed = {key: {'之前': prior[key], '之后': actual[key]}
                       for key in prior if prior[key] != actual[key]}
            if changed:
                label = prior['线标']
                fixed = bool(prior['指定接点'] or prior['折点与自由线端'] or label['文字'] or label['子线标'])
                moved = fixed or not set(changed) <= {'走线样式', '折点与自由线端'}
                changes.append({'线': edge_id, '需核实': moved, '变化': changed})
        pages.append({'页': index, '底稿连线数': len(left), '保存后连线数': len(right), '变化': changes})
    return pages


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('底稿', type=Path)
    parser.add_argument('保存图', type=Path)
    args = vars(parser.parse_args())
    try:
        pages = compare(args['底稿'], args['保存图'])
    except (OSError, ValueError, ET.ParseError, zlib.error) as error:
        print(f'无法比较接线：{error}', file=sys.stderr)
        return 2
    print(json.dumps({'逐页': pages}, ensure_ascii=False, indent=2))
    return int(any(change['需核实'] for page in pages for change in page['变化']))


if __name__ == '__main__':
    sys.exit(main())

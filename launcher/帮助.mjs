import { readFileSync, realpathSync, statSync, createReadStream } from 'node:fs';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream';
import { Marked } from './运行时/marked/marked.mjs';

const bundle = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const skillRoot = join(bundle, 'Skill', 'flowchart-drawing');
const docs = {'Skill': join(bundle, 'Skill'), '示例': join(bundle, '示例'), '维护档案': join(bundle, '维护档案')};
// Earlier handbook links point directly to individual paragraphs and tables.
// Add those targets when rendering the guide, keeping its Markdown readable.
const ruleBookmarks = [
  ['**动作框内，文字居中', 'rule-action-placement'],
  ['| 外廓 | 内部示意', 'rule-shape-placement'],
  ['**四、文件或数据写在线上', 'rule-file-data-storage'],
  ['### 连接步骤，画清交接与分支', 'rule-分支与交接'],
  ['**一、谁把什么交给谁', 'rule-line-type'],
  ['| 实际发生什么 | 怎样接线', 'rule-hand-off-labels'],
  ['**二、从哪里分路', 'rule-branch-conditions'],
  ['**三、谁可以先走', 'rule-joins-and-rework'],
  ['### 排列节点，给连线和文字留出位置', 'rule-布局与走线'],
  ['主线各阶段用右箭头标题', 'rule-titles-and-spacing'],
  ['**二、哪些框应该对齐', 'rule-alignment'],
  ['| 遇到的情况 | 怎样摆框和接线', 'rule-elbows-and-returns'],
  ['### 按含义设置边框、填充和线色', 'rule-边框-填充与线色'],
  ['**二、哪一步需要用边框提醒读者', 'rule-node-colors'],
  ['**四、连线什么时候需要换色', 'rule-line-colors'],
  ['**涉及图库变更时**', 'rule-library-candidate'],
  ['### 这次经验值得改规则吗？', 'rule-rule-decision'],
  ['### 怎样验证并采纳？', 'rule-rule-trial'],
];
const previousHeadings = new Map([
  ['A｜修正本图', 'A 修正本图，验证规则'],
  ['一、找到原因，修正本图', '修正本图'],
  ['怎样验证并采纳？', '验证与采纳规则'],
  ['图库与画法速查', '图库与练习'],
  ['规则来源与验证依据', '来源与维护'],
]);
function addRuleBookmarks(source) {
  return source.split('\n').map(line => {
    const match = ruleBookmarks.find(([prefix]) => line.startsWith(prefix));
    return match ? `<a id="${match[1]}"></a>\n\n${line}` : line;
  }).join('\n');
}
const escape = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[ch]));
function anchorBlock(text) {
  const lines = text.trim().split(/\r?\n/);
  const ids = lines.map(line => /^<a id="([\p{L}\p{N}_-]+)"><\/a>$/u.exec(line.trim())?.[1]);
  return ids.every(Boolean) ? ids.map(id => `<span id="${escape(id)}"></span>`).join('\n') : '';
}
const md = new Marked({renderer: {
  paragraph(token) {
    return anchorBlock(token.text) || false;
  },
  heading(token) {
    const slug = token.text.trim().toLowerCase().replace(/[^\p{L}\p{N}_]+/gu, '-').replace(/^-|-$/g, '');
    const sectionId = token.text.trim().toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replace(/ /g, '-');
    const sectionTarget = sectionId && sectionId !== token.text ? `<div id="${escape(sectionId)}"></div>` : '';
    const oldTitle = previousHeadings.get(token.text);
    const oldTarget = oldTitle ? `<div id="${escape(oldTitle)}"></div>` : '';
    return `${oldTarget}${sectionTarget}<div id="rule-${escape(slug)}"></div><h${token.depth} id="${escape(token.text)}">${this.parser.parseInline(token.tokens)}</h${token.depth}>`;
  },
  html(token) {
    return anchorBlock(token.text) || escape(token.text);
  },
}});
function page(title, content) {
  return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)}</title><style>html{color:#233f49;background:#fff;font:16px/1.7 system-ui,sans-serif}body{max-width:55rem;margin:auto;padding:1.5rem}nav{border-bottom:1px solid #c9d9dc;padding-bottom:.8rem}h1,h2,h3{line-height:1.35}h2{margin-top:1.8em}a{color:#125e72}table{border-collapse:collapse;display:block;overflow:auto}th,td{border:1px solid #c9d9dc;padding:.45rem;text-align:left}img{max-width:100%}pre{white-space:pre-wrap}code{overflow-wrap:anywhere}</style><nav><a href="/handbook/">流程图绘制帮助</a></nav><main>${content}</main></html>`;
}
function html(req, res, body) {
  res.writeHead(200, {'Content-Type':'text/html; charset=utf-8', 'Cache-Control':'no-store', 'Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'", 'X-Content-Type-Options':'nosniff'});
  res.end(req.method === 'HEAD' ? undefined : body);
}
export function serveHandbook(req,res,url) {
  if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405).end(); return;}
  if (url.pathname === '/handbook/') {
    const index = '<h1>制造企业流程图</h1><p><a href="./Skill/flowchart-drawing/SKILL.md">绘图 Skill · 使用方法与目录</a></p>' +
      '<p><strong>自己试画</strong>　用交付包的「启动流程图」打开空白画布，读<a href="./示例/业务材料.md">首件检验与返工练习材料</a>。画完并回答三道题后，再对照参考图。</p>' +
      '<p><strong>看演示</strong>　用「打开随包示例」查看成图，也可<a href="./示例/首件检验与返工.drawio" download>下载可编辑示例</a>。</p>' +
      '<p>左栏未显示时，点画布左上角的「查看」图标，选择「形状」（Ctrl+Shift+K），再展开「普通流程图」。</p>';
    html(req,res,page('制造企业流程图',index)); return;
  }
  try {
    const path = decodeURIComponent(url.pathname.slice('/handbook/'.length));
    if (path.includes('\\') || path.includes('\0')) throw Error();
    const [area,...parts] = path.split('/');
    if (!Object.hasOwn(docs,area) || !parts.length || parts.some(p=>!p || p.startsWith('.'))) throw Error();
    const legacy = {
      'Skill/flowchart-drawing/流程图绘制skill.md': 'Skill/flowchart-drawing/SKILL.md',
      'Skill/flowchart-drawing/流程图绘制skill编写与评判规范.md': '维护档案/flowchart-drawing/references/authoring.md',
    };
    if (Object.hasOwn(legacy, path)) {
      res.writeHead(302, {Location: encodeURI('/handbook/' + legacy[path])}).end();
      return;
    }
    const root = realpathSync(docs[area]);
    const file = realpathSync(resolve(root,...parts));
    if (!file.startsWith(root + sep) || !statSync(file).isFile()) throw Error();
    const type = extname(file).toLowerCase();
    if (type === '.md') {
      const input = readFileSync(file,'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/,'');
      // Obsidian's internal note links and ordinary Markdown should work in a browser.
      const source = input.replace(/\[\[([^\]|#]+)(?:\|([^\]]+))?\]\]/g,(_,name,label)=>`[${label||name}](<${name}.md>)`);
      const displaySource = file === join(skillRoot,'流程图绘制skill.md') ? addRuleBookmarks(source) : source;
      html(req,res,page(parts.at(-1).replace(/\.md$/,''),md.parse(displaySource))); return;
    }
    if (type === '.html' && ['flowchart-drawing', 'flowchart-drawing-en'].some(name =>
      area === 'Skill' && parts.join('/') === name + '/assets/examples/gallery.html')) {
      html(req, res, readFileSync(file, 'utf8'));
      return;
    }
    const types = {'.py':'text/plain; charset=utf-8','.cjs':'text/plain; charset=utf-8','.drawio':'application/octet-stream','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
    if (!Object.hasOwn(types,type)) throw Error();
    res.setHeader('Content-Type',types[type]);
    res.setHeader('X-Content-Type-Options','nosniff');
    if (type === '.drawio') res.setHeader('Content-Disposition', "attachment; filename*=UTF-8''"+encodeURIComponent(parts.at(-1)));
    if (req.method === 'HEAD') res.end(); else pipeline(createReadStream(file),res,()=>{});
  } catch { res.writeHead(404).end('文件未找到'); }
}
export function packagedIntro() {
  return readFileSync(join(skillRoot,'SKILL.md'),'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/,'').trim();
}
export function installSkillResources(server) {
  const rules = ['plan','shapes','icons','connections','receipt-and-retry','style','check','revise','tool-workflow'];
  const resources = [
    ['start', '绘图入口', [join(skillRoot,'SKILL.md')]],
    ['rules', 'V1.9 绘图规则', rules.map(name => join(skillRoot,'references',name + '.md'))],
    ['review', '编写与评判规范', [join(docs['维护档案'],'flowchart-drawing/references/authoring.md')]],
  ];
  for (const [key, title, files] of resources) {
    server.registerResource('manufacturing-flowchart-'+key, 'skill://flowchart-drawing/'+key,
      {title, mimeType:'text/markdown'}, async uri => ({contents:[{uri:uri.href, mimeType:'text/markdown',
        text:files.map(file => readFileSync(file,'utf8')).join('\n\n') }]}));
  }
}

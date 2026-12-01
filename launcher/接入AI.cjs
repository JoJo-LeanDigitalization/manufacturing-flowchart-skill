const path = require('node:path');
const os = require('node:os');
const { pathToFileURL } = require('node:url');
if (Number(process.versions.node.split('.')[0]) < 24) {
  console.error('请使用随包运行时，或安装 Node.js 24 及以上版本。'); process.exit(1);
}
process.env.DRAWIO_LANG = 'zh';
process.env.DRAWIO_DATA_DIR ||= path.join(os.homedir(), '.manufacturing-flowchart', 'sessions');
// This distribution always serves its own reviewed, same-origin editor.
delete process.env.DRAWIO_BASE_URL;
delete process.env.DRAWIO_PREVIEW_URL;
process.env.DRAWIO_PREVIEW_UI = 'shell';
import(pathToFileURL(path.join(__dirname,'node_modules','@next-ai-drawio','mcp-server','dist','index.js')).href)
  .catch(err=>{ console.error(err.message); process.exitCode=1; });

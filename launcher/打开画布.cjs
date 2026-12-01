const fs = require('node:fs');
const path = require('node:path');
const { Client } = require('@modelcontextprotocol/sdk/client/index.js');
const { StdioClientTransport } = require('@modelcontextprotocol/sdk/client/stdio.js');

async function main() {
  const argv = process.argv.slice(2);
  const env = { ...process.env };
  let file;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--no-browser') env.BROWSER = 'none';
    else if (arg === '--port') {
      const port = argv[++i];
      if (!/^\d+$/.test(port || '') || Number(port) > 65535) throw Error('端口须为 0～65535 的整数。');
      env.PORT = port;
    } else if (arg === '--example' && !file) {
      file = path.resolve(__dirname,'..','示例','首件检验与返工.drawio');
    } else if (arg === '--help') {
      console.log('用法：启动流程图 [--example | 文件.drawio] [--no-browser] [--port 端口]');return;
    } else if (!arg.startsWith('-') && !file) file = path.resolve(arg);
    else throw Error('参数无法识别：' + arg);
  }
  if (file && !fs.statSync(file).isFile()) throw Error('找不到图纸：'+file);
  const client = new Client({name:'manufacturing-flowchart-launcher',version:'1.0.0'});
  const transport = new StdioClientTransport({command:process.execPath,args:[path.join(__dirname,'接入AI.cjs')],env,stderr:'inherit'});
  const close = async()=>{await client.close();};
  process.once('SIGINT',close); process.once('SIGTERM',close);
  try {
    await client.connect(transport);
    async function call(name,args={}) {
      const out = await client.callTool({name,arguments:args});
      const text = out.content.map(item=>item.text||'').join('\n');
      if (out.isError) throw Error(text);
      return text;
    }
    const message = await call('start_session');
    const url = message.match(/https?:\/\/(?:localhost|127\.0\.0\.1):\d+\/[^\s)]*/)?.[0];
    if (!url) throw Error('程序未返回本机画布地址。');
    if (file) await call('load_diagram',{path:file});
    console.log('画布 '+url);
    console.log('帮助 '+new URL('/handbook/',url).href);
    console.log('保持本窗口打开，画完请导出 .drawio。按 Ctrl+C 关闭服务。');
  } catch(err) { await close();throw err; }
}
main().catch(err=>{console.error(err.message);process.exitCode=1;});

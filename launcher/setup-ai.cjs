// Windows / 跨平台三端（Codex / Antigravity / DSH）一键接入脚本（零外部依赖，需 Node.js 24+）
'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const readline = require('node:readline');

const nodeMajor = Number(process.versions.node.split('.')[0]);
if (!Number.isFinite(nodeMajor) || nodeMajor < 24) {
  console.error(`[错误] 当前 Node.js 版本为 ${process.version}，本套件要求 Node.js 24 及以上。`);
  console.error('请前往 https://nodejs.org/ 安装 Node.js 24 LTS，重开终端后再运行本脚本。');
  process.exit(1);
}

const bundleDir = path.resolve(__dirname, '..');
const skillParent = path.join(bundleDir, 'Skill');
const skillSrc = path.join(skillParent, 'flowchart-drawing');
const entryScript = path.join(bundleDir, '软件', '接入AI.cjs');
const mcpServerEntry = path.join(
  bundleDir,
  '软件',
  'node_modules',
  '@next-ai-drawio',
  'mcp-server',
  'dist',
  'index.js'
);
const authoringMd = path.join(
  bundleDir,
  '维护档案',
  'flowchart-drawing',
  'references',
  'authoring.md'
);

function parseArgs(argv) {
  const opts = { targets: null, home: os.homedir(), noPrompt: false, dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--targets' && argv[i + 1]) {
      opts.targets = argv[++i]
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
    } else if (arg === '--home' && argv[i + 1]) {
      opts.home = path.resolve(argv[++i]);
    } else if (arg === '--no-prompt') {
      opts.noPrompt = true;
    } else if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg === '--help' || arg === '-h') {
      console.log(
        '用法：node 软件/setup-ai.cjs [--targets codex,antigravity,dsh|all] [--home 目录] [--no-prompt] [--dry-run]'
      );
      process.exit(0);
    } else {
      throw new Error(`无法识别的参数：${arg}`);
    }
  }
  return opts;
}

function assertBundleIntegrity() {
  const required = [
    [path.join(skillSrc, 'SKILL.md'), '缺少 Skill/flowchart-drawing/SKILL.md'],
    [entryScript, '缺少 软件/接入AI.cjs'],
    [mcpServerEntry, '缺少 软件/node_modules/@next-ai-drawio/mcp-server 依赖'],
    [authoringMd, '缺少 维护档案/flowchart-drawing/references/authoring.md'],
  ];
  for (const [file, msg] of required) {
    if (!fs.existsSync(file)) {
      throw new Error(`${msg}（请确认整个压缩包已完整解压，且未移动子文件夹）。`);
    }
  }
}

function timestamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(
    d.getMinutes()
  )}${pad(d.getSeconds())}`;
}

function backupIfExists(filePath, dryRun) {
  if (!fs.existsSync(filePath)) return null;
  const bakPath = `${filePath}.bak-${timestamp()}`;
  if (!dryRun) {
    fs.copyFileSync(filePath, bakPath);
  }
  return bakPath;
}

function stripBom(text) {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

function syncSkillDir(src, dest, dryRun) {
  if (dryRun) return;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(src, dest, { recursive: true });
}

function tomlString(value) {
  if (!value.includes("'") && !value.includes('\n') && !value.includes('\r')) {
    return `'${value}'`;
  }
  return JSON.stringify(value);
}

function upsertCodexToml(rawText, scriptPath) {
  const eol = rawText.includes('\r\n') || process.platform === 'win32' ? '\r\n' : '\n';
  const lines = stripBom(rawText).split(/\r?\n/);
  const managedHeaders = new Set(['mcp_servers.next-ai-drawio', 'mcp_servers.next-ai-drawio.env']);
  const marker = '# === next-ai-drawio (flowchart-drawing V1.9) ===';

  const kept = [];
  let skipping = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    const headerMatch = trimmed.match(/^\[([^\]]+)\]\s*(?:#.*)?$/);
    if (headerMatch) {
      const sectionName = headerMatch[1].trim();
      if (managedHeaders.has(sectionName)) {
        skipping = true;
        // Remove an immediately preceding managed comment banner if present
        while (kept.length > 0 && kept[kept.length - 1].trim() === '') {
          const prevNonEmpty = kept.length >= 2 ? kept[kept.length - 2].trim() : '';
          if (prevNonEmpty === marker) kept.pop();
          else break;
        }
        if (kept.length > 0 && kept[kept.length - 1].trim() === marker) {
          kept.pop();
        }
        continue;
      }
      skipping = false;
    }
    if (!skipping) kept.push(line);
  }

  while (kept.length > 0 && kept[kept.length - 1].trim() === '') {
    kept.pop();
  }

  const block = [
    marker,
    '[mcp_servers.next-ai-drawio]',
    'command = "node"',
    `args = [${tomlString(scriptPath)}]`,
    '',
    '[mcp_servers.next-ai-drawio.env]',
    'DRAWIO_LANG = "zh"',
  ];

  const outLines = kept.length > 0 ? [...kept, '', ...block, ''] : [...block, ''];
  return outLines.join(eol);
}

function hasEnabledDrawioPluginInToml(rawText) {
  const lines = stripBom(rawText).split(/\r?\n/);
  let inDrawioPlugin = false;
  for (const line of lines) {
    const trimmed = line.trim();
    const headerMatch = trimmed.match(/^\[([^\]]+)\]\s*(?:#.*)?$/);
    if (headerMatch) {
      const sec = headerMatch[1].trim();
      inDrawioPlugin = sec === 'plugins."drawio@drawio"' || sec === "plugins.'drawio@drawio'";
      continue;
    }
    if (inDrawioPlugin && /^enabled\s*=\s*true\b/i.test(trimmed)) {
      return true;
    }
  }
  return false;
}

function setupCodex(homeDir, dryRun) {
  const codexDir = path.join(homeDir, '.codex');
  const skillDest = path.join(codexDir, 'skills', 'flowchart-drawing');
  const configPath = path.join(codexDir, 'config.toml');

  syncSkillDir(skillSrc, skillDest, dryRun);

  const existing = fs.existsSync(configPath) ? fs.readFileSync(configPath, 'utf8') : '';
  const bak = backupIfExists(configPath, dryRun);
  const updated = upsertCodexToml(existing, entryScript);
  if (!dryRun) {
    fs.mkdirSync(codexDir, { recursive: true });
    fs.writeFileSync(configPath, updated, 'utf8');
  }

  const conflictPlugin = hasEnabledDrawioPluginInToml(existing);
  return {
    name: 'Codex',
    skillDest,
    configPath,
    backup: bak,
    warnings: conflictPlugin
      ? ['检测到 config.toml 中 [plugins."drawio@drawio"] 为 enabled = true，建议改为 false 避免工具名冲突。']
      : [],
  };
}

function samePath(a, b) {
  const na = path.resolve(a);
  const nb = path.resolve(b);
  return process.platform === 'win32' ? na.toLowerCase() === nb.toLowerCase() : na === nb;
}

function setupAntigravity(homeDir, dryRun) {
  const agConfigDir = path.join(homeDir, '.gemini', 'config');
  const skillsJsonPath = path.join(agConfigDir, 'skills.json');
  const pluginDir = path.join(agConfigDir, 'plugins', 'next-ai-drawio');
  const pluginJsonPath = path.join(pluginDir, 'plugin.json');
  const mcpConfigPath = path.join(pluginDir, 'mcp_config.json');
  const globalConfigPath = path.join(agConfigDir, 'config.json');

  const backups = [];
  const warnings = [];

  // 1. Merge skills.json without removing existing user entries
  let skillsDoc = { entries: [] };
  if (fs.existsSync(skillsJsonPath)) {
    const raw = stripBom(fs.readFileSync(skillsJsonPath, 'utf8')).trim();
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          skillsDoc = parsed;
          if (!Array.isArray(skillsDoc.entries)) skillsDoc.entries = [];
        }
      } catch (err) {
        throw new Error(`解析 ${skillsJsonPath} 失败（JSON 格式错误）：${err.message}`);
      }
    }
    const bak = backupIfExists(skillsJsonPath, dryRun);
    if (bak) backups.push(bak);
  }

  const alreadyMounted = skillsDoc.entries.some(
    (item) => item && typeof item.path === 'string' && samePath(item.path, skillParent)
  );
  if (!alreadyMounted) {
    skillsDoc.entries.push({ path: skillParent });
  }

  if (!dryRun) {
    fs.mkdirSync(agConfigDir, { recursive: true });
    fs.writeFileSync(skillsJsonPath, JSON.stringify(skillsDoc, null, 2) + '\n', 'utf8');
  }

  // 2. Create standalone local plugin next-ai-drawio (never touches global mcp_config.json)
  const pluginManifest = {
    name: 'next-ai-drawio',
    displayName: 'Next AI Draw.io 流程图',
    version: '1.9.0',
    description:
      '连接本机定制版 Next AI Draw.io MCP 服务，配合 flowchart-drawing V1.9 技能实时绘制、修订与导出业务流程图。',
    suggestedPrompts: [
      '使用 flowchart-drawing 绘制一张业务流程图并打开实时画布',
      '把当前流程图导出为可编辑 .drawio 和 PNG',
    ],
  };

  const mcpConfig = {
    mcpServers: {
      server: {
        command: 'node',
        args: [entryScript],
        env: {
          DRAWIO_LANG: 'zh',
        },
      },
    },
  };

  const mcpBak = backupIfExists(mcpConfigPath, dryRun);
  if (mcpBak) backups.push(mcpBak);

  if (!dryRun) {
    fs.mkdirSync(pluginDir, { recursive: true });
    fs.writeFileSync(pluginJsonPath, JSON.stringify(pluginManifest, null, 2) + '\n', 'utf8');
    fs.writeFileSync(mcpConfigPath, JSON.stringify(mcpConfig, null, 2) + '\n', 'utf8');
  }

  if (fs.existsSync(globalConfigPath)) {
    try {
      const cfg = JSON.parse(stripBom(fs.readFileSync(globalConfigPath, 'utf8')));
      if (cfg?.plugins?.['next-ai-drawio']?.enabled === false) {
        warnings.push(
          '检测到 Antigravity config.json 中 next-ai-drawio 插件当前为停用状态，请在 Settings → Plugins 手动开启。'
        );
      }
    } catch {
      // Ignore non-critical parse issues in user global config.json
    }
  }

  return {
    name: 'Antigravity',
    skillDest: `${skillsJsonPath} -> ${skillParent}`,
    configPath: mcpConfigPath,
    backups,
    warnings,
  };
}

function setupDsh(homeDir, dryRun) {
  const dshSkillDest = path.join(homeDir, '.dsh', 'skills', 'flowchart-drawing');
  syncSkillDir(skillSrc, dshSkillDest, dryRun);

  const guidePath = path.join(bundleDir, '软件', 'DSH-MCP配置参考.txt');
  const guideText = [
    '============================================================',
    'DSH（DeepSeek Harness）接入 Next AI Draw.io MCP 参考',
    '============================================================',
    '',
    '【Skill 状态】已自动复制到：',
    `  ${dshSkillDest}`,
    '  （DSH 原生监听该目录，无需重启即可发现 flowchart-drawing）',
    '',
    '【MCP 接入（推荐在 DSH Web 界面操作，不会覆盖你原有的其他 MCP）】',
    '打开 DSH Web -> Settings（设置）-> MCP -> 新增服务器，逐项填入：',
    '  名称（name）        : next-ai-drawio',
    '  传输方式（transport）: stdio',
    '  命令（command）     : node',
    `  参数（args）        : ${entryScript}`,
    '  环境变量（env）     : DRAWIO_LANG=zh',
    '',
    '保存后点击测试/连接（Probe），看到 start_session 等工具即完成。',
    '',
    '【注意】',
    '1. 不要手工修改 %USERPROFILE%\\.dsh\\AGENTS.md（由工程面板托管）。',
    '2. 若确需手改 cordis.patch.yml，请在已有 mcp-manager 的 servers 下追加，',
    '   切勿整段覆盖 servers，否则会丢失你原来配置的其他 MCP 服务。',
    '',
  ].join(process.platform === 'win32' ? '\r\n' : '\n');

  if (!dryRun) {
    fs.writeFileSync(guidePath, guideText, 'utf8');
  }

  return {
    name: 'DSH',
    skillDest: dshSkillDest,
    guidePath,
  };
}

function askTargets() {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    console.log('请选择要接入的 AI 客户端（输入数字后按回车，直接回车默认 4）：');
    console.log('  1. Codex        （自动配 Skill + MCP）');
    console.log('  2. Antigravity  （自动配 Skill + 独立插件 MCP）');
    console.log('  3. DSH          （自动配 Skill + 生成 MCP 复制清单）');
    console.log('  4. 全部三端      （推荐）');
    rl.question('你的选择 [1/2/3/4]: ', (answer) => {
      rl.close();
      const v = (answer || '4').trim();
      if (v === '1') resolve(['codex']);
      else if (v === '2') resolve(['antigravity']);
      else if (v === '3') resolve(['dsh']);
      else if (v === '4' || v === '') resolve(['codex', 'antigravity', 'dsh']);
      else {
        console.log(`未识别输入 "${v}"，默认配置全部三端。`);
        resolve(['codex', 'antigravity', 'dsh']);
      }
    });
  });
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  assertBundleIntegrity();

  console.log('============================================================');
  console.log('制造业务流程图 Skill V1.9 · 三端一键配置工具');
  console.log('============================================================');
  console.log(`当前 Node.js : ${process.version} (${process.execPath})`);
  console.log(`分享包目录   : ${bundleDir}`);
  console.log(`用户主目录   : ${opts.home}`);
  if (/\s/.test(bundleDir)) {
    console.log('[提示] 解压路径含空格；脚本已自动加引号处理，如个别客户端识别异常建议移至 D:\\flowchart-kit');
  }
  console.log('');

  let targets;
  if (opts.targets) {
    targets = opts.targets.includes('all') ? ['codex', 'antigravity', 'dsh'] : opts.targets;
  } else if (opts.noPrompt) {
    targets = ['codex', 'antigravity', 'dsh'];
  } else {
    targets = await askTargets();
  }

  const valid = new Set(['codex', 'antigravity', 'dsh']);
  for (const t of targets) {
    if (!valid.has(t)) throw new Error(`不支持的目标客户端：${t}（可选 codex / antigravity / dsh / all）`);
  }

  console.log('');
  if (opts.dryRun) console.log('[演练模式] 以下仅预览，不写入磁盘。\n');

  if (targets.includes('codex')) {
    const r = setupCodex(opts.home, opts.dryRun);
    console.log('[✓] Codex 配置完成');
    console.log(`    Skill : ${r.skillDest}`);
    console.log(`    MCP   : ${r.configPath}`);
    if (r.backup) console.log(`    原备份: ${r.backup}`);
    for (const w of r.warnings) console.log(`    [提醒] ${w}`);
    console.log('');
  }

  if (targets.includes('antigravity')) {
    const r = setupAntigravity(opts.home, opts.dryRun);
    console.log('[✓] Antigravity 配置完成');
    console.log(`    Skill : ${r.skillDest}`);
    console.log(`    MCP   : ${r.configPath}`);
    for (const b of r.backups) console.log(`    原备份: ${b}`);
    for (const w of r.warnings) console.log(`    [提醒] ${w}`);
    console.log('');
  }

  if (targets.includes('dsh')) {
    const r = setupDsh(opts.home, opts.dryRun);
    console.log('[✓] DSH Skill 已同步（热生效，无需重启）');
    console.log(`    Skill : ${r.skillDest}`);
    console.log('    [DSH MCP 需在网页设置页粘贴以下 5 项，以防覆盖你原有的其他 MCP]：');
    console.log('      名称      : next-ai-drawio');
    console.log('      传输方式  : stdio');
    console.log('      命令      : node');
    console.log(`      参数      : ${entryScript}`);
    console.log('      环境变量  : DRAWIO_LANG=zh');
    console.log(`    （上述信息已另存到：${r.guidePath}）`);
    console.log('');
  }

  console.log('============================================================');
  console.log('下一步：');
  console.log('  1. 先双击「软件\\打开随包示例.cmd」，确认浏览器弹出流程图画布。');
  console.log('  2. 重启 Codex / Antigravity（DSH 在 Settings → MCP 填完保存即可）。');
  console.log('  3. 新对话发送验收指令（见《朋友5分钟上手指南.md》第 4 步）。');
  console.log('============================================================');
}

main().catch((err) => {
  console.error(`[失败] ${err.message}`);
  process.exit(1);
});

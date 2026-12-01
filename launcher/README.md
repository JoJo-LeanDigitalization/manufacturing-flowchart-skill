# Launcher & Three-Client Setup Scripts

This directory contains the lightweight source scripts used to launch the offline draw.io MCP server, serve the local Markdown handbook, and configure **Codex**, **Antigravity**, and **DSH (DeepSeek Harness)** on Windows/macOS/Linux:

| File | Purpose |
| --- | --- |
| `setup-ai.cjs` / `一键配置三端.cmd` | Zero-dependency Node.js 24+ configurator with automatic `.bak` backups, idempotency, conflict checks (`drawio@drawio`), and DSH Settings guidance. |
| `接入AI.cjs` | Stdio MCP server entrypoint enforcing Node.js 24+ and same-origin preview isolation. |
| `打开画布.cjs` | Standalone local launcher for manual editing (`启动流程图.cmd/.sh`, `打开随包示例.cmd/.sh`). |
| `帮助.mjs` | Local HTTP handbook renderer and MCP resource registrar (`skill://flowchart-drawing/{start,rules,review}`). |

> **Looking for the ready-to-run offline editor bundle (with patched draw.io 32.0.2 & custom manufacturing sidebar library pre-installed)?**
> Download **`manufacturing-flowchart-kit-v1.9-win-zh.zip`** from the [v1.9.0 GitHub Release](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0) — no `npm install` required.

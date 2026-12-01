# 制造业务流程图 Agent Skill（`flowchart-drawing` V1.9）

[English](README.md) | **简体中文**

[![版本](https://img.shields.io/badge/version-v1.9.0-125e72)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0)
[![CI (Windows)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/actions/workflows/ci.yml)
[![协议](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
[![L4 盲测](https://img.shields.io/badge/L4%20pass%5E3-3%2F3%20(100%25)-2e7d32)](evals/README.md)
[![适配客户端](https://img.shields.io/badge/支持-Codex%20%7C%20Antigravity%20%7C%20DSH%20%7C%20Claude%20Code-333)](#快速安装与使用)

一套面向制造业与复杂业务场景的 **工程化 draw.io 流程图 Agent Skill（中英双语 V1.9）** 与 **离线 MCP 绘图套件**。不靠玄学提示词，而是用 **PDCA 业务核对 + 贴边原生业务构件 + Playwright 18 项像素级几何自动审计 + L4 `pass^3 = 100%` 盲测闭环**，让 AI 稳定产出能直接拿去和客户/产线对口径的可编辑 `.drawio` 流程图。

---

## 成图效果预览

所有范图均为可编辑原生 `.drawio` 文件，包含岗位交接、放行凭据、左侧业务示意图标、系统双框（`09`）、跨系统电子信息流（`59`）与语义配色：

<p align="center">
  <img src="examples/first-article-inspection/首件检验与返工.png" alt="首件检验与返工流程图" width="96%" />
</p>
<p align="center"><em>快速上手练习范图：首件检验、不合格返工与复检放行（<a href="examples/first-article-inspection/首件检验与返工.drawio">下载可编辑 .drawio</a> · <a href="examples/first-article-inspection/业务材料.md">查看业务原材料</a>）</em></p>

<details>
<summary><strong>展开更多范图：跨系统回执重试与工程变更</strong></summary>

<p align="center">
  <img src="skills/flowchart-drawing/assets/examples/systems.png" alt="跨系统回执与超时重发流程图" width="95%" />
</p>
<p align="center">
  <img src="skills/flowchart-drawing/assets/examples/engineering-change.png" alt="工程变更与返工指令流程图" width="95%" />
</p>

</details>

---

## 和普通“提示词画图 Skill”有什么本质区别？

| 维度 | 普通提示词画图 Skill | `manufacturing-flowchart-skill` V1.9 |
| --- | --- | --- |
| **业务口径严密性** | 只画主干快乐路径，漏交接方、放行凭据和异常闭环 | 强制 **PDCA（P→D→C→A）**：紧盯单件物料/单据/记录，交代清楚谁交给谁、缺条件去哪、返工回哪重核，信息缺口标为「待客户确认」 |
| **原生构件与可读性** | 纯白方块堆砌，箭头乱穿、文字压框 | 内置贴边原生组合构件（`01` 动作+左侧示意、`09` 系统双框、`03` 等待、`58/59` 人工与电子信息流、`141/142` 零缝起止）+ 语义配色 |
| **确定性自动审图** | 全靠人工肉眼碰运气 | 自带 **双脚本自动验收**：`compare-connections.py` 查接线偏移 + `audit-layout.cjs` 启动无头浏览器做 **18 项渲染后几何审计**（穿线/压框/箭尖/判断尖端/标题越界） |
| **实测质量证据** | 无评测数据 | **10 份中英官方案例**（各 183 条边）0 报错；未见新题 `PB-914` 连续 3 次隔离首绘 **L4 `pass^3 = 3/3`（100%）** 通过匿名盲读与真实编辑重开（[查看完整证据](evals/README.md)） |
| **多端一键接入** | 手改各种 JSON/TOML 容易踩反斜杠坑 | 覆盖 **Codex / Antigravity / DSH / Claude Code / Cursor**，附 Windows 无依赖三端一键配置脚本（自动备份、幂等防重复） |

---

## 快速安装与使用

### 方式一（强烈推荐，完美体验）：下载 Release Windows 三端完整包

包含定制离线 **draw.io 32.0.2 + Next AI Draw.io 0.4.15 MCP + 中文 V1.9 Skill + 一键配置脚本**（免 `npm install`，修复了官方 draw.io 中 `58` 线端缩进、新建图冲掉精排折点等问题，自带左侧「普通流程图」制造业图库）。

1. **前置条件**：安装 **[Node.js 24 LTS+](https://nodejs.org/)**（必须 `>= 24`，终端 `node -v` 核实；使用 `nvm`/`fnm` 的请将默认版本切至 24+）。
2. **下载压缩包**：前往 **[Releases `v1.9.0`](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0)** 下载 **`manufacturing-flowchart-kit-v1.9-win-zh.zip`**（约 36.9 MB），解压到无空格短路径（如 `D:\flowchart-kit\`）。
3. **30 秒冒烟**：双击 `软件\打开随包示例.cmd`，浏览器弹出离线画布且左侧有「普通流程图」图库即就绪。
4. **一键接三端**：双击根目录 **`一键配置三端.cmd`**（免管理员权限，改前自动生成 `.bak` 备份）：
   - **Codex**：自动复制 Skill 到 `%USERPROFILE%\.codex\skills\flowchart-drawing` 并无损写入 `config.toml`（单引号路径防反斜杠转义，自动提示旧版 `drawio@drawio` 插件冲突）；
   - **Antigravity**：合并登记 `%USERPROFILE%\.gemini\config\skills.json`，并在 `plugins\next-ai-drawio\` 建独立插件（不碰全局 `mcp_config.json`）；
   - **DSH**：自动同步 Skill 到 `%USERPROFILE%\.dsh\skills\flowchart-drawing`（热生效），屏幕打印 5 项参数供你粘贴到 DSH Web 的 **`Settings → MCP`**（不覆盖原有 MCP，不碰托管的 `AGENTS.md`）。
5. **重启并验收**：重启 Codex / Antigravity，新对话发送：
   > 请使用 `flowchart-drawing` 技能，按 `D:\flowchart-kit\示例\业务材料.md` 绘制首件检验与返工流程图，调用 `start_session` 打开实时画布，并导出可编辑 `.drawio` 和 PNG。

---

### 方式二（轻量版）：仅装纯 Skill（macOS / Linux / Windows 通用）

如果你只打算用官方 draw.io 桌面版/网页版看图，或已经自己配好了 `next-ai-drawio` MCP：

```bash
# 一行命令安装（支持 Codex / Claude Code / Cursor 等主流 Agent 客户端）
npx skills add JoJo-LeanDigitalization/manufacturing-flowchart-skill

# 或直接克隆仓库
git clone https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill.git
```

或直接在 [Releases `v1.9.0`](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0) 下载纯 Skill 压缩包（`flowchart-drawing-v1.9-zh.zip` / `flowchart-drawing-v1.9-en.zip`），把 `flowchart-drawing` 目录放到对应客户端位置即可：
- **Codex**：`~/.codex/skills/flowchart-drawing`
- **Antigravity**：在 `~/.gemini/config/skills.json` 指向 `skills/` 目录（或复制到 `~/.gemini/config/skills/`）
- **DSH**：`~/.dsh/skills/flowchart-drawing`（或 `~/.agents/skills/`）
- **Claude Code / Cursor**：`~/.claude/skills/` 或项目 `.cursor/skills/`

> 提示：纯 Skill 模式下内联 `stencil(...)` 小图标在官方 draw.io 也能正常显示；但实时画布预览、左栏定制图库、`58` 人工信息流线端贴合补丁及 `audit-layout.cjs` 自动图面审计依赖方式一的配套软件。

---

## 进阶：运行自动图面审计脚本（可选）

日常画图只需浏览器实时预览 + 导出，不需要装 Playwright。如需做像素级穿线/压框/箭尖自动验收：

```bash
# 1. 接线与折点对照（需 Python 3）
python3 skills/flowchart-drawing/scripts/compare-connections.py "首绘底稿.xml" "首图.drawio"

# 2. 18 项渲染后几何审计（需 Node 24 + Playwright + 本机 Chrome/Edge）
node skills/flowchart-drawing/scripts/audit-layout.cjs "首图.drawio" "/路径/套件根目录" --include-titles
```

详细指标定义与 L4 评测结果见 [evals/README.md](evals/README.md)。

---

## 许可与致谢

- 本仓库原创 Skill、校验脚本、启动配置脚本与评测文档采用 **Apache-2.0** 协议（见 [LICENSE](LICENSE)）。
- Release 完整包所包含的上游开源组件（Next AI Draw.io `0.4.15`、draw.io `32.0.2`、Marked `17.0.5`）版权声明、定制改动清单及 draw.io 图形资产限制条款详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

---

## 关于作者与联系合作

由 **jojo**（[@JoJo-LeanDigitalization](https://github.com/JoJo-LeanDigitalization)）维护 —— 精益数字化工程师，专注 **制造业 MES 前线驻场交付（FDE）** 与可验证的工程化 AI Agent 工作流。

- **技术交流、使用答疑与案例分享**：[GitHub Discussions](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/discussions)
- **问题反馈与改进建议**：[GitHub Issues](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/issues)
- **MES 流程梳理 / FDE 驻场合作 / 商务联系**：[782876500@qq.com](mailto:782876500@qq.com)

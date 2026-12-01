# Manufacturing Flowchart Skill (`flowchart-drawing` V1.9)

**English** | [简体中文](README.zh-CN.md)

[![Version](https://img.shields.io/badge/version-v1.9.0-125e72)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0)
[![CI (Windows)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
[![L4 Eval](https://img.shields.io/badge/L4%20pass%5E3-3%2F3%20(100%25)-2e7d32)](evals/README.md)
[![Clients](https://img.shields.io/badge/works%20with-Codex%20%7C%20Antigravity%20%7C%20DSH%20%7C%20Claude%20Code-333)](#quick-start)

An **engineering-grade Agent Skill (Bilingual ZH + EN)** and **offline draw.io MCP kit** for drawing, reviewing, and revising unambiguous **manufacturing & business process flowcharts** (`.drawio`) — built with PDCA discipline, flush-edge native business stencils, deterministic Playwright geometry audits, and verified **L4 `pass^3 = 100%`** blind-reading evidence.

---

## Visual Showcase

Generated directly as editable `.drawio` files with role handoffs, semantic color coding, left-aligned action icons, dual-frame system windows (`09`), electronic information flows (`59`), and zero overlapping labels:

<p align="center">
  <img src="skills/flowchart-drawing-en/assets/examples/systems.png" alt="Cross-system acknowledgment and timeout retry flowchart (English V1.9)" width="96%" />
</p>
<p align="center"><em>Worked example: Cross-system receipt confirmation, timeout retry, and duplicate-arrival handling (<a href="skills/flowchart-drawing-en/assets/examples/systems.drawio">editable .drawio</a>)</em></p>

<details>
<summary><strong>More worked examples (Engineering Change &amp; First-Article Inspection)</strong></summary>

<p align="center">
  <img src="skills/flowchart-drawing-en/assets/examples/engineering-change.png" alt="Engineering change & rework release flowchart" width="94%" />
</p>
<p align="center">
  <img src="examples/first-article-inspection/首件检验与返工.png" alt="First-article inspection and rework (Chinese)" width="94%" />
</p>

</details>

---

## Why This Skill Instead of Generic Flowchart Prompts?

| Dimension | Typical Prompt-Only Flowchart Skills | `manufacturing-flowchart-skill` V1.9 |
| --- | --- | --- |
| **Business Rigor** | Draws happy-path boxes; drops role handoffs, approval evidence, and rework loops | Enforces **PDCA (`P → D → C → A`)**: traces one physical item/order/record, explicit release criteria, missing-info client questions, and rework re-check targets |
| **Visual Grammar** | Plain rectangles + chaotic routing | Native grouped stencils (`01` Action + icon, `09` System window, `03` Wait, `58`/`59` manual & electronic flows, `141`/`142` flush Start/End) + semantic border/fill/line colors |
| **Verification** | "Looks good to me" | **Dual automated scripts**: `compare-connections.py` (XML anchor/waypoint diff) + `audit-layout.cjs` (headless Chromium + draw.io **18-metric geometric audit**) |
| **Reliability Proof** | Unmeasured | **10/10 official examples** (183 edges × 2 langs) pass with 0 errors; **L4 `pass^3 = 3/3` (100%)** isolated first-shot + anonymous blind PNG reading ([full evidence](evals/README.md)) |
| **Multi-Agent Ready** | Single IDE prompt | Works across **Codex**, **Antigravity**, **DSH (DeepSeek Harness)**, **Claude Code**, and **Cursor**, with bilingual ZH (`flowchart-drawing`) & EN (`flowchart-drawing-en`) skills |

---

## Quick Start

Choose the track that fits your setup:

### Track A (Recommended): Complete Offline Kit — Windows + Codex / Antigravity / DSH

Gives you the **full experience**: live offline draw.io 32.0.2 canvas via MCP (`start_session` auto-opens your browser), custom manufacturing sidebar palette (`普通流程图`), patched `58` endpoint alignment, preserved waypoints, and a **one-click 3-client configurator** (zero `npm install`).

1. Install **Node.js 24 LTS+** from [nodejs.org](https://nodejs.org/) (`node -v` must be `>= 24`).
2. Download **[`manufacturing-flowchart-kit-v1.9-win-zh.zip`](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0)** (~36.9 MB) from **Releases** and extract to a short path without spaces (e.g. `D:\flowchart-kit\`).
3. Double-click `软件\打开随包示例.cmd` — confirm your browser opens the offline editor with the sample flowchart.
4. Double-click **`一键配置三端.cmd`** at the package root:
   - **Codex**: copies Skill to `%USERPROFILE%\.codex\skills\flowchart-drawing` & safely merges `[mcp_servers.next-ai-drawio]` into `config.toml` (auto-backed up).
   - **Antigravity**: registers `Skill` in `%USERPROFILE%\.gemini\config\skills.json` & creates standalone plugin `plugins\next-ai-drawio\` (never overwrites your global `mcp_config.json`).
   - **DSH**: copies Skill to `%USERPROFILE%\.dsh\skills\flowchart-drawing` (hot-reloaded) & prints the exact 5 fields to paste in DSH Web `Settings → MCP`.
5. Restart Codex / Antigravity and test with the prompt below.

### Track B: Pure Skill Only (macOS / Linux / Windows — Bring Your Own draw.io)

If you already use desktop/web draw.io or your own `next-ai-drawio` MCP server and just want the **V1.9 Skill** (Chinese and/or English):

```bash
# One-line install via the Agent Skills CLI (works for Codex / Claude Code / Cursor / etc.)
npx skills add JoJo-LeanDigitalization/manufacturing-flowchart-skill

# Or clone directly
git clone https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill.git
```

Or download standalone ZIPs from [Releases `v1.9.0`](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0):
- Chinese Skill: `flowchart-drawing-v1.9-zh.zip`
- English Skill: `flowchart-drawing-v1.9-en.zip`

Then place `skills/flowchart-drawing` (and/or `skills/flowchart-drawing-en`) into your client's Skills directory:
- **Codex**: `~/.codex/skills/`
- **Antigravity**: add path to `~/.gemini/config/skills.json` (or copy into `~/.gemini/config/skills/`)
- **DSH**: `~/.dsh/skills/` (or `~/.agents/skills/`)
- **Claude Code**: `~/.claude/skills/` (or `<project>/.claude/skills/`)
- **Cursor**: `<project>/.cursor/skills/`

> Note: Pure Skill mode renders all inline `stencil(...)` icons cleanly in standard draw.io, but live MCP canvas preview, the sidebar custom library, patched `58` manual-flow endpoints, and `audit-layout.cjs` require the companion kit from Track A.

---

## Smoke-Test Prompt

After installation, start a fresh session in your AI client and send:

- **English (`flowchart-drawing-en`)**:
  > Use the `flowchart-drawing-en` skill to draw an editable manufacturing flowchart for a tool-return inspection process with paper-form check, quarantine sign-off, and ERP receipt confirmation. Open the canvas via `start_session` and export both `.drawio` and PNG.
- **Chinese (`flowchart-drawing`)**:
  > 请使用 `flowchart-drawing` 技能，按 `D:\flowchart-kit\示例\业务材料.md` 绘制首件检验与返工流程图，调用 `start_session` 打开实时画布，并导出可编辑 `.drawio` 和 PNG。

---

## Automated Geometry & Wiring Audit (Optional)

For CI-level visual assurance (checking edge-over-label, edge-through-node, arrow tip alignment, decision tip binding, and title overflow):

```bash
# 1. Compare first-draft XML vs saved .drawio anchors & waypoints (Python 3)
python3 skills/flowchart-drawing-en/scripts/compare-connections.py "draft.xml" "output.drawio"

# 2. Run 18-metric rendered SVG geometry audit (Node 24 + Playwright + local Chromium/Edge)
node skills/flowchart-drawing-en/scripts/audit-layout.cjs "output.drawio" "/path/to/kit-root" --include-titles
```

See [evals/README.md](evals/README.md) for the full 18-metric table and L4 `pass^3` benchmark report.

---

## Repository Layout

```text
manufacturing-flowchart-skill/
├── README.md / README.zh-CN.md        # Bilingual documentation
├── LICENSE                            # Apache License 2.0
├── THIRD_PARTY_NOTICES.md             # Upstream licenses & draw.io graphic notice
├── skills/
│   ├── flowchart-drawing/             # V1.9 Chinese Skill (rules, stencils, 5 examples, scripts)
│   └── flowchart-drawing-en/          # V1.9 English Skill (fully aligned)
├── launcher/                          # MCP bridge, handbook server & 3-client setup script
├── examples/first-article-inspection/ # Quickstart practice brief + editable .drawio + PNG
└── evals/                             # L4 pass^3 blind-reading methodology & verification proof
```

---

## License & Attribution

- Original skills, verification scripts, launcher helpers, and docs: **Apache-2.0** ([LICENSE](LICENSE)).
- Release bundles redistribute patched builds of **Next AI Draw.io (`0.4.15`)**, **draw.io (`32.0.2`)**, and **Marked (`17.0.5`)** under their respective licenses — see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) (including draw.io's Atlassian-ecosystem graphic restriction).

---

## Author & Contact

Built by **jojo** ([@JoJo-LeanDigitalization](https://github.com/JoJo-LeanDigitalization)) — Lean Digitalization Engineer focused on **Manufacturing MES Forward Deployed Engineering (FDE)** and deterministic AI Agent workflows.

- **Questions, showcase & workflow discussion**: [GitHub Discussions](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/discussions)
- **Bug reports & feature requests**: [GitHub Issues](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/issues)
- **MES consulting / FDE delivery / direct contact**: [782876500@qq.com](mailto:782876500@qq.com)

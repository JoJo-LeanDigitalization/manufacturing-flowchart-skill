<div align="center">

# Manufacturing Flowchart Skill (`flowchart-drawing` V1.9)

**Editable draw.io Agent Skill (Bilingual ZH + EN) & Offline MCP Kit for Manufacturing & Business Processes**

**English** · [简体中文](README.zh-CN.md) · [Releases `v1.9.0`](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0) · [Evaluation Proof](evals/README.md) · [Discussions](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/discussions)

[![Version](https://img.shields.io/badge/version-v1.9.0-125e72)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0)
[![CI (Windows)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
[![L4 Eval](https://img.shields.io/badge/L4%20pass%5E3-3%2F3%20(100%25)-2e7d32)](evals/README.md)
[![Clients](https://img.shields.io/badge/works%20with-Codex%20%7C%20Antigravity%20%7C%20DSH%20%7C%20Claude%20Code-333)](#quick-start)

</div>

> Turn messy operational briefs into **executive-ready, editable `.drawio` flowcharts** — built with PDCA discipline, flush-edge native business stencils, **18-metric Playwright SVG geometry audits**, and verified **L4 `pass^3 = 100%`** blind-reading evidence.

---

## Showcase Gallery (Click Any Diagram to Inspect Full Resolution)

All diagrams below are **native editable `.drawio` files** verified with `0` blocking layout errors across 18 automated geometric checks:

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="skills/flowchart-drawing-en/assets/examples/systems.png">
        <img src="skills/flowchart-drawing-en/assets/examples/systems.png" alt="Cross-system receipt, timeout retry, and duplicate arrival" width="100%" />
      </a>
      <br />
      <strong>1. Cross-System Receipt &amp; Timeout Retry</strong><br />
      SRM / WMS / QMS / ERP 5-stage handoff, <code>59</code> electronic flows, 30s retry timer &amp; duplicate-arrival routing ·
      <a href="skills/flowchart-drawing-en/assets/examples/systems.drawio">editable .drawio</a>
    </td>
    <td width="50%" valign="top">
      <a href="skills/flowchart-drawing-en/assets/examples/engineering-change.png">
        <img src="skills/flowchart-drawing-en/assets/examples/engineering-change.png" alt="Engineering change and shop-floor rework release" width="100%" />
      </a>
      <br />
      <strong>2. Engineering Change &amp; Shop-Floor Rework</strong><br />
      Clear visual separation between online <code>09</code> QMS system actions and offline shop-floor milling ·
      <a href="skills/flowchart-drawing-en/assets/examples/engineering-change.drawio">editable .drawio</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="skills/flowchart-drawing-en/assets/examples/equipment.png">
        <img src="skills/flowchart-drawing-en/assets/examples/equipment.png" alt="Equipment maintenance and spare-part kitting synchronization" width="100%" />
      </a>
      <br />
      <strong>3. Equipment Repair &amp; Spare-Part Kitting</strong><br />
      Synchronized merge bar (approval + full kitting required) and shortage wait-and-return loop ·
      <a href="skills/flowchart-drawing-en/assets/examples/equipment.drawio">editable .drawio</a>
    </td>
    <td width="50%" valign="top">
      <a href="skills/flowchart-drawing-en/assets/examples/order.png">
        <img src="skills/flowchart-drawing-en/assets/examples/order.png" alt="Multi-item order fulfillment and per-invoice processing" width="100%" />
      </a>
      <br />
      <strong>4. Multi-Item Order &amp; Parallel Invoicing</strong><br />
      Synchronized 3-component kit release contrasted with per-invoice independent processing ·
      <a href="skills/flowchart-drawing-en/assets/examples/order.drawio">editable .drawio</a>
    </td>
  </tr>
</table>

### 1:1 Detail Closeups (Rendered Directly by Companion draw.io)

<table>
  <tr>
    <td width="33.3%" valign="top">
      <a href="docs/images/detail-system-window-en.png">
        <img src="docs/images/detail-system-window-en.png" alt="09 System dual-frame with left action icons" width="100%" />
      </a>
      <br />
      <strong>Flush <code>09</code> System Dual-Frame &amp; Action Icons</strong><br />
      Left action icon + right deliverable icon + zero-gap bound endpoints.
    </td>
    <td width="33.3%" valign="top">
      <a href="docs/images/detail-electronic-flow-en.png">
        <img src="docs/images/detail-electronic-flow-en.png" alt="59 Electronic information flow and 30s wait timer" width="100%" />
      </a>
      <br />
      <strong><code>59</code> Electronic Flow &amp; Timeout Retry Loop</strong><br />
      Clean lightning arrows, unobstructed labels, and explicit yellow <code>03</code> wait timer.
    </td>
    <td width="33.3%" valign="top">
      <a href="docs/images/detail-semantic-callout-en.png">
        <img src="docs/images/detail-semantic-callout-en.png" alt="Semantic state fill and client verification callout" width="100%" />
      </a>
      <br />
      <strong>Semantic States &amp; Client Questions</strong><br />
      Ice-blue restricted hold state paired with explicit <code>? Verify with client</code> callouts.
    </td>
  </tr>
</table>

---

## How Is This Different from Asking AI to Draw a Flowchart?

| Area | Plain AI Prompts | `manufacturing-flowchart-skill` V1.9 |
| --- | --- | --- |
| **Process Rigor** | Only draws the happy path; drops handoffs, approvals, and rework loops | **Covers real shop-floor logic**: clarifies who hands off what, where missing prerequisites go, where rework re-enters, and marks gaps as `? Verify with client` |
| **Visual Clarity** | Plain boxes with crossing lines and overlapping text | **Standard manufacturing symbols & semantic color**: action icons inside steps, distinct frames for manual vs. system work, waiting states, and clean flush connectors |
| **Auto QA** | Relies purely on eyeballing screenshots | **Built-in automated inspection**: renders the real diagram and checks 18 layout defects (crossed labels, line-through-box, arrow tip gaps, overflowing titles) |
| **Proven Quality** | Unverified one-off demos | **Blind-tested on unseen complex briefs**: 10/10 examples pass with 0 errors; 3/3 consecutive first-shot blind reads passed, including real edit-and-reopen checks ([eval report](evals/README.md)) |
| **Easy Setup** | Manual JSON/TOML tweaking that breaks easily on Windows paths | **One-click Windows setup** with automatic config backups; works cleanly across **Codex, Antigravity, DSH, Claude Code, and Cursor** |

---

## Live Offline Editor Experience (Included in Release Kit)

Instead of editing raw XML blind, the Release bundle includes a customized offline **Next AI Draw.io 0.4.15 + draw.io 32.0.2** editor connected directly to your AI client via MCP, complete with the custom **`普通流程图` manufacturing stencil sidebar**, live version history, and instant drag-and-edit support:

<p align="center">
  <a href="docs/images/editor-offline-preview.png">
    <img src="docs/images/editor-offline-preview.png" alt="Live offline draw.io editor connected via MCP with custom manufacturing stencil palette" width="96%" />
  </a>
</p>

---

## Quick Start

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
├── docs/images/                       # 1:1 detail closeups, editor preview & social card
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

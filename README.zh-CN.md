<div align="center">

# 制造业务流程图 Agent Skill（`flowchart-drawing` V1.9）

**面向制造业与复杂业务场景的工程化 draw.io 流程图 Skill（中英双语）与离线 MCP 绘图套件**

[English](README.md) · **简体中文** · [下载 Release `v1.9.0`](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0) · [L4 评测证据](evals/README.md) · [技术交流区](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/discussions)

[![版本](https://img.shields.io/badge/version-v1.9.0-125e72)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0)
[![CI (Windows)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/actions/workflows/ci.yml)
[![协议](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
[![L4 盲测](https://img.shields.io/badge/L4%20pass%5E3-3%2F3%20(100%25)-2e7d32)](evals/README.md)
[![适配客户端](https://img.shields.io/badge/支持-Codex%20%7C%20Antigravity%20%7C%20DSH%20%7C%20Claude%20Code-333)](#快速安装与使用)

</div>

> 不靠玄学提示词，而是用 **PDCA 业务核对 + 贴边原生业务构件 + Playwright 18 项像素级几何自动审计 + L4 `pass^3 = 100%` 盲测闭环**，让 AI 稳定产出能直接拿去和产线/客户对口径的可编辑 `.drawio` 流程图。

---

## 精选制造场景成图画廊（点击任意图片放大查看原图）

以下 4 张均为 **AI 依据本 Skill 产出的可编辑 `.drawio` 原图**，全部通过 18 项自动几何审图（`0` 穿线、`0` 压框、`0` 箭尖偏移）：

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="skills/flowchart-drawing/assets/examples/systems.png">
        <img src="skills/flowchart-drawing/assets/examples/systems.png" alt="跨系统回执、超时重发与重复到达流程图" width="100%" />
      </a>
      <br />
      <strong>1. 跨系统回执、超时重发与重复到达</strong><br />
      SRM / WMS / QMS / ERP 五阶段跨网交互，<code>59</code> 蓝色电子信息流 + 30 秒重试与重复到达分流 ·
      <a href="skills/flowchart-drawing/assets/examples/systems.drawio">下载 .drawio</a>
    </td>
    <td width="50%" valign="top">
      <a href="skills/flowchart-drawing/assets/examples/engineering-change.png">
        <img src="skills/flowchart-drawing/assets/examples/engineering-change.png" alt="工程变更与返工指令流程图" width="100%" />
      </a>
      <br />
      <strong>2. 工程变更与现场返工指令</strong><br />
      <code>09</code> QMS 系统双框（线上签发）与线下现场补铣清晰并列区分 ·
      <a href="skills/flowchart-drawing/assets/examples/engineering-change.drawio">下载 .drawio</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="skills/flowchart-drawing/assets/examples/equipment.png">
        <img src="skills/flowchart-drawing/assets/examples/equipment.png" alt="设备故障维修与备件齐套领用流程图" width="100%" />
      </a>
      <br />
      <strong>3. 设备维修与备件齐套领用</strong><br />
      审批与备件齐套双路同步汇合横杆 + 缺件等待回线，杜绝“未齐套先制单” ·
      <a href="skills/flowchart-drawing/assets/examples/equipment.drawio">下载 .drawio</a>
    </td>
    <td width="50%" valign="top">
      <a href="skills/flowchart-drawing/assets/examples/order.png">
        <img src="skills/flowchart-drawing/assets/examples/order.png" alt="多件订单齐套放行与分批开票流程图" width="100%" />
      </a>
      <br />
      <strong>4. 多件订单齐套放行与分批开票</strong><br />
      三种组件齐套汇合放行 vs 发票逐张并行流转，清晰拆解多件与整单口径 ·
      <a href="skills/flowchart-drawing/assets/examples/order.drawio">下载 .drawio</a>
    </td>
  </tr>
</table>

### 1:1 像素级细节特写（随包 draw.io 真实渲染）

<table>
  <tr>
    <td width="33.3%" valign="top">
      <a href="docs/images/detail-system-window-zh.png">
        <img src="docs/images/detail-system-window-zh.png" alt="09 系统双框与左侧业务动作小图标特写" width="100%" />
      </a>
      <br />
      <strong>贴边 <code>09</code> 系统双框 + 左右双图标</strong><br />
      左侧标动作、右侧标交付物，四向线端零缝贴合不留白。
    </td>
    <td width="33.3%" valign="top">
      <a href="docs/images/detail-electronic-flow-zh.png">
        <img src="docs/images/detail-electronic-flow-zh.png" alt="59 蓝色电子信息流闪电线与 30 秒超时等待特写" width="100%" />
      </a>
      <br />
      <strong><code>59</code> 蓝色闪电信息流 + 超时续等</strong><br />
      接口字段线标清晰避让，黄色 <code>03</code> 等待框与回线去向一目了然。
    </td>
    <td width="33.3%" valign="top">
      <a href="docs/images/detail-semantic-callout-zh.png">
        <img src="docs/images/detail-semantic-callout-zh.png" alt="冰蓝限制状态与待客户确认现场批注特写" width="100%" />
      </a>
      <br />
      <strong>语义底色提醒 +「待客户确认」批注</strong><br />
      冰蓝标出限制状态，业务缺口直接挂成客户能回答的现场问题。
    </td>
  </tr>
</table>

> 另附极简入门练习图：[首件检验与返工（预览 PNG）](examples/first-article-inspection/首件检验与返工.png) · [可编辑 .drawio](examples/first-article-inspection/首件检验与返工.drawio) · [一页业务材料](examples/first-article-inspection/业务材料.md)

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

## 定制离线编辑器实景（随 Release 完整包开箱即用）

不是冷冰冰的一堆 XML——Release 完整包自带定制离线 **Next AI Draw.io 0.4.15 + draw.io 32.0.2**，通过 MCP 与 AI 实时联动，左栏内置 **「普通流程图」制造业专属图库**，右侧自带版本回退，AI 画完可以直接在浏览器里拖拽微调并导出：

<p align="center">
  <a href="docs/images/editor-offline-preview.png">
    <img src="docs/images/editor-offline-preview.png" alt="离线 Next AI Draw.io 编辑器实景：已连接 MCP 服务器并展开左侧普通流程图制造业图库" width="96%" />
  </a>
</p>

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

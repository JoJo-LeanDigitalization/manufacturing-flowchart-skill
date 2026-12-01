<div align="center">

# 制造业务流程图 AI 绘图工具与规范（V1.9）

**让 AI 稳定画出能直接拿去和产线、客户对口径的可编辑 `.drawio` 流程图（中英双语）**

[English](README.md) · **简体中文** · [下载安装包 `v1.9.0`](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0) · [实测质量报告](evals/README.md) · [交流答疑](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/discussions)

[![版本](https://img.shields.io/badge/版本-v1.9.0-125e72)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0)
[![Windows 自动测试](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/actions/workflows/ci.yml)
[![开源协议](https://img.shields.io/badge/协议-Apache--2.0-blue)](LICENSE)
[![盲测通过率](https://img.shields.io/badge/复杂流程盲测-3%2F3%20一次通过-2e7d32)](evals/README.md)
[![适用工具](https://img.shields.io/badge/支持-Codex%20%7C%20Antigravity%20%7C%20DSH%20%7C%20Claude%20Code-333)](#快速上手5-分钟装好)

</div>

> 平时直接让 AI 画流程图，经常出现“只画顺利情况、漏掉返工处理、箭头乱穿文字、画完还得推倒重画”的问题。
> 这套开源工具把**业务梳理规范、制造业专属图标、离线画布和自动排错**打包在了一起——你只要给 AI 一段业务文字，它就能画出清晰、专业、且可以随时拖着改的 `.drawio` 流程图。
>
> **只需要通用版 draw.io 布局审计器（直接适配标准 draw.io，无需定制客户端）？** 请看独立拆分的配套工具仓库：[drawio-ai-lint](https://github.com/JoJo-LeanDigitalization/drawio-ai-lint)。

---

## 先看实际画出来的效果（点击图片可放大）

下面 4 张全都是按这套规范生成的**可编辑 `.drawio` 原图**，涵盖了制造业和企业日常最常见的复杂场景：

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="skills/flowchart-drawing/assets/examples/systems.png">
        <img src="skills/flowchart-drawing/assets/examples/systems.png" alt="跨系统接口与超时重试流程图" width="100%" />
      </a>
      <br />
      <strong>1. 跨系统接口与超时重试</strong><br />
      把 SRM / WMS / QMS / ERP 多系统对接画明白：传什么数据、30 秒没回执怎么重发、重复收到怎么防重，一目了然 ·
      <a href="skills/flowchart-drawing/assets/examples/systems.drawio">下载源图 (.drawio)</a>
    </td>
    <td width="50%" valign="top">
      <a href="skills/flowchart-drawing/assets/examples/engineering-change.png">
        <img src="skills/flowchart-drawing/assets/examples/engineering-change.png" alt="工程变更与现场返工流程图" width="100%" />
      </a>
      <br />
      <strong>2. 工程变更与现场返工</strong><br />
      一眼分清哪一步是在 QMS 系统里线上签发、哪一步是工人到现场线下补加工，交接清清楚楚 ·
      <a href="skills/flowchart-drawing/assets/examples/engineering-change.drawio">下载源图 (.drawio)</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="skills/flowchart-drawing/assets/examples/equipment.png">
        <img src="skills/flowchart-drawing/assets/examples/equipment.png" alt="设备维修与备件齐套领用流程图" width="100%" />
      </a>
      <br />
      <strong>3. 设备维修与备件齐套</strong><br />
      审批通过和备件全部齐套两个条件必须同时满足才开单出库，缺件时沿回线等待补齐，不遗漏边界 ·
      <a href="skills/flowchart-drawing/assets/examples/equipment.drawio">下载源图 (.drawio)</a>
    </td>
    <td width="50%" valign="top">
      <a href="skills/flowchart-drawing/assets/examples/order.png">
        <img src="skills/flowchart-drawing/assets/examples/order.png" alt="多件订单齐套放行与分批开票流程图" width="100%" />
      </a>
      <br />
      <strong>4. 多件订单与分批开票</strong><br />
      同一笔订单里，三种组件必须齐套才放行，发票却可以逐张先办理——不同节奏在一张图里讲透 ·
      <a href="skills/flowchart-drawing/assets/examples/order.drawio">下载源图 (.drawio)</a>
    </td>
  </tr>
</table>

### 放大看看局部细节

<table>
  <tr>
    <td width="33.3%" valign="top">
      <a href="docs/images/detail-system-window-zh.png">
        <img src="docs/images/detail-system-window-zh.png" alt="系统双框与操作小图标细节" width="100%" />
      </a>
      <br />
      <strong>系统操作与线下手工一眼分清</strong><br />
      系统双框配左侧操作图标、右侧单据图标，连线严丝合缝贴边。
    </td>
    <td width="33.3%" valign="top">
      <a href="docs/images/detail-electronic-flow-zh.png">
        <img src="docs/images/detail-electronic-flow-zh.png" alt="蓝色闪电电子信息流与等待超时细节" width="100%" />
      </a>
      <br />
      <strong>跨系统传数据与超时等待</strong><br />
      蓝色闪电线标出系统接口，字段文字不压线，黄色等待框写清超时去向。
    </td>
    <td width="33.3%" valign="top">
      <a href="docs/images/detail-semantic-callout-zh.png">
        <img src="docs/images/detail-semantic-callout-zh.png" alt="异常隔离提醒与待客户确认批注细节" width="100%" />
      </a>
      <br />
      <strong>异常提醒与「待客户确认」批注</strong><br />
      冰蓝高亮隔离受限状态，资料没写清的地方直接挂成现场可追问的问题。
    </td>
  </tr>
</table>

> 想先看一张更简单的入门图？点这里：[首件检验与返工（预览图）](examples/first-article-inspection/首件检验与返工.png) · [可编辑源图 (.drawio)](examples/first-article-inspection/首件检验与返工.drawio) · [练习文字材料](examples/first-article-inspection/业务材料.md)

---

## 和平时直接让 AI 画流程图有什么区别？

| 关注点 | 普通 AI 提示词画图 | 本项目（`flowchart-drawing` V1.9） |
| --- | --- | --- |
| **业务闭环** | 只画顺利情况，常漏掉交接人、放行依据、返工和异常处理 | **把真实流程画透**：讲清谁交给谁、缺条件走哪条路、返工回哪重检；原资料没说清的地方直接标出「待客户确认」，绝不瞎编 |
| **专业美观** | 清一色白方块，线乱穿、字压框，拿不出手 | **自带制造业标准图元与语义配色**：操作框左侧配业务小图标，一眼分清线下手工、系统操作、等待和跨系统传输，线条对齐不压字 |
| **自动审图** | 画完靠自己瞪眼找错，漏了也不知道 | **出图后自动体检**：自带脚本模拟真实打开画布，自动检查 18 项常见排版毛病（线穿字、线压框、箭尖歪斜、标题超框等），发现问题立刻定位 |
| **真题实测** | 效果全凭感觉，换个复杂流程就翻车 | **拿陌生复杂业务做过盲测**：10 份中英范图全过；陌生跨系统复杂题连续 3 次独立出图全部一次通过，改字移框重开也不会乱（[查看测试报告](evals/README.md)） |
| **安装省心** | 要自己手动改各种配置文件，容易写错路径报错 | **Windows 双击一键配齐**：自动备份原有配置，反复运行也不会写乱；全面支持 **Codex / Antigravity / DSH / Claude Code / Cursor** |

---

## 自带离线画布：AI 画完，你随时可以直接拖着改

下载完整包后，不需要联网、也不用自己装 draw.io：AI 一边画图、浏览器一边实时显示；左侧直接备好了制造业常用的专属图形库（动作框、系统双框、等待、批注等），右侧随时可以退回历史版本，画完点一下就能保存成标准 `.drawio` 或高清图片。

<p align="center">
  <a href="docs/images/editor-offline-preview.png">
    <img src="docs/images/editor-offline-preview.png" alt="离线画布界面预览：实时联动 AI 并展开左侧制造业普通流程图图库" width="96%" />
  </a>
</p>

---

## 快速上手（5 分钟装好）

怎么选最适合你的安装方式？
- **Windows 用户（强烈推荐）**：用下面的 **方式一（完整一键包）**，自带离线画布、专属图标库和一键配置脚本，体验最完整。
- **macOS / Linux 用户，或只想轻量试用**：用 **方式二（纯规则包）**，一行命令即可装进你的 AI 客户端。

### 方式一：Windows 完整一键包（推荐，体验最完整）

1. **安装 Node.js 24+**
   - 去 [Node.js 官网](https://nodejs.org/) 下载安装 **24 或更高版本**（装好后打开终端输入 `node -v`，看到 `v24` 开头即可；如果你用 `nvm` / `fnm` 管理多版本，记得把默认版本切到 24+）。
2. **下载并解压**
   - 打开 **[v1.9.0 下载页](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0)**，下载 **`manufacturing-flowchart-kit-v1.9-win-zh.zip`**（约 36.9 MB）。
   - 解压到一个简短、没有空格的文件夹（比如 `D:\flowchart-kit\`）。
3. **先双击看看示例画布**
   - 打开解压后的文件夹，双击 **`软件\打开随包示例.cmd`**。
   - 浏览器自动弹出「首件检验与返工」流程图，且左侧能看到「普通流程图」图形库，就说明画布已经准备好了（看完按 `Ctrl+C` 关掉黑框即可）。
4. **一键接入你的 AI 工具**
   - 双击根目录的 **`一键配置三端.cmd`**，按屏幕提示回车即可（修改任何已有配置前都会自动留一份 `.bak` 备份，不用担心弄坏原环境）：
     - **Codex / Antigravity**：全自动帮你装好画图规范并接通实时画布，重启软件就能直接用；
     - **DSH**：画图规范会自动同步生效；实时画布服务按屏幕打印的 5 行参数，复制到 DSH 网页的 **`Settings（设置）→ MCP`** 保存即可。
5. **发一句测试指令，马上出图**
   - 重启 Codex / Antigravity 后，新开对话把下面这句话直接发给 AI：
     > 请使用 `flowchart-drawing` 技能，按 `D:\flowchart-kit\示例\业务材料.md` 绘制首件检验与返工流程图，打开实时画布，并导出可编辑 `.drawio` 和 PNG。

---

### 方式二：轻量版（只装画图规范，全平台通用）

如果你用 macOS / Linux，或者已经有自己的 draw.io 软件，只需一行命令安装画图规范（中英文都在里面）：

```bash
# 一行命令安装（支持 Codex / Claude Code / Cursor 等）
npx skills add JoJo-LeanDigitalization/manufacturing-flowchart-skill

# 或者直接下载仓库代码
git clone https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill.git
```

也可以在 [v1.9.0 下载页](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/releases/tag/v1.9.0) 直接下载纯规范压缩包（中文 `flowchart-drawing-v1.9-zh.zip` / 英文 `flowchart-drawing-v1.9-en.zip`），解压放进对应客户端的 Skills 目录：
- **Codex**：`~/.codex/skills/`
- **Antigravity**：在 `~/.gemini/config/skills.json` 指向 `skills/` 目录（或放进 `~/.gemini/config/skills/`）
- **DSH**：`~/.dsh/skills/`（或 `~/.agents/skills/`）
- **Claude Code / Cursor**：`~/.claude/skills/` 或项目 `.cursor/skills/`

> 小提示：只装纯规范包也能正常画出带业务小图标的标准 `.drawio` 文件，并用官方 draw.io 打开；如果想体验「AI 边画边实时预览 + 左侧专属制造业图库 + 自动排版检查」，推荐使用方式一的完整包。

---

<details>
<summary><strong>进阶可选：运行自动排错脚本（日常画图不需要装，展开查看命令）</strong></summary>

日常画图只需在浏览器里实时看图并导出，不需要额外装任何东西。如果你想对重要图纸跑一遍全自动排版体检（检查线穿字、线压框、箭尖歪斜、标题超框）：

```bash
# 1. 对照初稿与保存图，检查连线有没有跑偏（需 Python 3）
python3 skills/flowchart-drawing/scripts/compare-connections.py "首绘底稿.xml" "首图.drawio"

# 2. 启动真实画布跑 18 项排版体检（需 Node 24 + Playwright + 本机 Chrome/Edge）
node skills/flowchart-drawing/scripts/audit-layout.cjs "首图.drawio" "/路径/套件根目录" --include-titles
```

完整的 18 项检查指标和盲测结果记录在 [实测质量报告](evals/README.md)。

</details>

---

## 开源协议与第三方说明

- 本项目原创的绘图规范、自动检查脚本与一键配置工具均采用 **Apache-2.0** 协议免费开源（见 [LICENSE](LICENSE)）。
- 完整安装包中附带的开源编辑器组件（Next AI Draw.io `0.4.15`、draw.io `32.0.2`、Marked `17.0.5`）版权声明、定制改动及 draw.io 图形条款见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

---

## 关于作者与联系合作

由 **jojo**（[@JoJo-LeanDigitalization](https://github.com/JoJo-LeanDigitalization)）开源维护 —— 精益数字化工程师，长期做 **制造业 MES 需求梳理、现场驻场交付（FDE）** 与可落地的 AI 工作流。

- **使用提问、效果晒图与交流**：[GitHub Discussions（交流区）](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/discussions)
- **报错反馈与功能建议**：[GitHub Issues（问题反馈）](https://github.com/JoJo-LeanDigitalization/manufacturing-flowchart-skill/issues)
- **MES 流程梳理 / 驻场交付 / 合作交流**：[782876500@qq.com](mailto:782876500@qq.com)

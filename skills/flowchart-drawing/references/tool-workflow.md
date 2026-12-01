# 配套工具、首图封存与检查

## 从规则落到可编辑图

1. 在支持 stdio MCP 的宿主中，用 Node.js 24 或以上启动配套软件的 `软件/接入AI.cjs`。路径填绝对路径。用 `start_session` 取得本次画布，按需用 `get_drawing_guide` 查随包帮助。
2. `get_shape_library` 按库名返回通用 draw.io 样式说明，例如 `flowchart` 列出 34 种基础图形。配套编辑器的「普通流程图」是另一套自定义图库。先从[原生构件单页](../assets/components/native-groups.drawio)整组复制 141/142 起止、01 动作与对象示意、09 系统双框或「待客户确认」注解，保留父子关系并替换文字。其他业务示意按[五例索引](examples.md)选一张原生源图复制。其他构件有[固定分区底色](../assets/components/fixed-region.drawio)、[阶段标题](../assets/components/phase-title.drawio)、[朝左等待](../assets/components/wait-left.drawio)、[任选一路合并](../assets/components/alternative-merge.drawio)。
3. 新图用 `create_new_diagram` 提交底稿，已有源图用 `load_diagram` 打开副本，用 `edit_diagram` 修订。原样封存首次提交的底稿，再用 `export_diagram` 分别保存首个完整 .drawio 和首张 PNG。指定绝对输出路径。多页图保存完整源文件，再逐页导出 PNG。
4. 用同一版软件核对首图与源文件，按[首图复核顺序](check.md#first-export-review)查回线、线标、标题。修订另存，用原题复核。

## 图元属性

自定义标题或说明在单元格样式写 `flowchartTitle=stage`、`flowchartTitle=branch` 或 `flowchartTitle=note`。标题文字越界自动检查限于支持的朝右箭形标题。保留 58、59 的原生线型、实际连接对象及端口。显式端点留距会影响端点检查覆盖范围，按报告回到预览核对。

<a id="scripts"></a>

## 从 Skill 根目录运行

配套软件是完整解包的「流程图软件交付」目录，含 `软件/接入AI.cjs`。实际审图使用同版软件。需要 Python 3、Node.js 24 或以上、Playwright 和可启动的 Chromium。Linux x64 配套软件自带 Node.js。

可通过 `DRAWIO_PLAYWRIGHT_MODULE` 指向 Playwright 模块，通过 `DRAWIO_CHROMIUM` 指向 Chromium 可执行文件。

```bash
python3 scripts/compare-connections.py "首绘底稿.xml" "首图.drawio"
node scripts/audit-layout.cjs "首图.drawio" "/路径/流程图软件交付" --include-titles
```

图面检查退出码 `0` 表示未触发自动失败，报告仍可能有待目检项。`1` 表示触发了自动问题判定，`2` 表示检查未完成。接线对照的 `0` 表示没有须核实的接线差异，`1` 表示有接线差异待核实，`2` 表示对照未完成。按页和图元编号打开实际导出图复核，修订另存后再检查。首图、底稿和首个保存图原样封存。

| 报告字段 | 含义 |
| --- | --- |
| `hits`、`selfLabelHits` | 分别为其它线穿线标、所属线穿自身线标。 |
| `nodeHits`、`labelNodeHits` | 连线穿可见业务框内部或线标范围压框。分区和泳道底色不计。 |
| `arrowEndpointsChecked`、`arrowEndpointHits`、`arrowEndpointUnverified` | 检查已绑定目标的实际箭尖。普通箭头容差 7 个画布单位，58、59 自绘箭尖容差 3。显式留距、自由端和无箭头注线跳过。 |
| `sourceEndpointsChecked`、`sourceEndpointHits`、`sourceEndpointUnverified` | 检查 59 的已绑定发送端。报告线尾、发送框和间隙，容差 3 个画布单位。显式发送端留距和自由端跳过。 |
| `decisionPortsChecked`、`decisionPortHits`、`decisionPortUnverified` | 检查判断框实际四尖端，容差 1 个画布单位。`off-tip` 表示接点偏离，`unbound` 表示贴框但未绑定。 |
| `titleHits`、`labelTitleHits` | 加 `--include-titles` 后检查支持的阶段标题、说明和注记。布局特殊时用 `flowchartTitle=stage`、`flowchartTitle=branch` 或 `flowchartTitle=note` 明示。 |
| `titleTextOverflowHits`、`titleTextOverflowUnverified` | 支持的右箭头标题文字越界触发自动失败，无法测量的标题在导出图上核实。 |
| `labelRegionBoundaryReviews`、`labelRoundedRegionBoundaryReviews` | 固定矩形或圆角分区的直边被线标跨过时给出目检提示，报告线标、分区和跨界方位。弧段看导出图。 |
| `nearbyLineReviews`、`verticalNearbyLineReviews` | 电子信息流线标（后一个字段覆盖主体竖向线）与相邻直线过近时给出目检提示，报告线标、近邻线、方向和距离。 |
| `systemEndpointsMeasured`、`systemEndpointReviews` | 测量普通有箭头连线接向 09 系统窗口或 142 结束标记的发送端/接收端可见间隙，超过 2.5 个画布单位时给出目检提示。 |
| `collinearOverlapReviews`、`infoFlowCrossingReviews` | 分别提示不同业务连线的非共享段共线重叠（间距 ≤ 2、重合 ≥ 12 个画布单位），以及 58/59 信息流与其它业务连线的无跳线交叉坐标。 |

矩形与圆角跨区、近邻线、系统/结束线端、共线重叠及信息流交叉提示均供目检，不改变退出码。

接线对照的封存底稿须为完整的 `<mxfile>` 或 `<mxGraphModel>`。若编辑器指南给的是单元片段，先补成完整图模型再提交并封存。线标几何和坐标点的默认零值 `x`、`y` 可省略。接线对照读取同一轮底稿和保存图，报告连接对象、指定接点、折点、走线样式、线标归属和位置。仅允许编辑器正常整理且与已指定要素无关的变化留待查阅。对照实际导出图确认线端是否贴可见外廓，结合 `nodeHits` 查看线身是否进入业务框。业务判断、恢复去向、双框留白和精确阶段说明仍需沿图核实。

从其他工作区调用时，以本包 SKILL.md 的父目录定位 [接线对照](../scripts/compare-connections.py)和[图面检查](../scripts/audit-layout.cjs)，传入底稿、首图和软件根目录的绝对路径。

若环境或可见路径缺失，记录无法检查的页和对象，回到同版导出图逐项复核。等待恢复去向、权限及放行凭据按原材料走读。

# Icons and library lookup

<a id="library-icons"></a>

## Choose icons for the box

**Search by the library name and caption the icon for the work.** Related actions can share a library entry. Choose a short caption that matches what happens in this step and the verb in its body text. Put it on one line below the icon. For example, 157 Data entry / registration uses one icon. Caption it “Enter” when filling in form fields and “Register” when recording something in a register for reference. The register can be paper or electronic.

Choose the left icon for the action actually performed. Choose the right icon for the object this step directly handles or hands over. Search first for the action and its synonyms, then for the object category and similar library icons. Objects of the same kind can share an icon, with a one-line name or ID to tell them apart. If the captions are the only way to tell two actions apart, cover them and compare the closest icons to see whether a reader can recognize each action. If the library has no recognizable icon for the action, note the missing meaning and the affected step.

**Name the right-hand icon in a Document box for the actual medium.** When using 13 Electronic file, if the system that provides the valid file has been verified, use the system abbreviation followed by “file” on one line, such as “PLM file,” “MES file,” or “QMS file.”

Put the document name and any necessary ID in the body. Reflect the actual handoff by specifying the system form, system attachment, or applicable scope. Label a standalone file with its verified format, such as Excel or PDF. If the system still needs verification, state the medium you can verify and put the question at the relevant location.

Center the caption beneath the icon and keep it to one line. Prefer a short, accurate name. Leave enough width for any required proper name or ID. Keep the icon and caption together with the box when moving it.

**01 Action**

- **Icons inside** — 1–2. One is required on the left. Use up to one on the right when needed.
- **Contents and routing** — Name the role and action. Put the action icon on the left and the direct object on the right when needed.

**02 Predefined process (subprocess)**

- **Icons inside** — Usually none.
- **Contents and routing** — When calling a defined process, center its name in the box, for example “Incoming inspection.” Include its formal ID if it has one. If distinguishing the system being called matters, put one icon on the right inside the double lines.

**03 Wait**

- **Icons inside** — Usually none.
- **Contents and routing** — If a wait spans roles and responsibility could be unclear, center the text naming who is waiting and what the other party must complete. State the location if readers need it for delivery or review. For a system acknowledgment or deadline, name the request or timing condition.
- Point the curved end toward the next step. Label the resumption connector with what has occurred. Name the role or system that takes over and what it does in the next box. If the waiting object needs to be recognizable, add one icon and leave clearance from the curved edge.

**04 Decision**

- **Icons inside** — None.
- **Contents and routing** — When enough information is available to choose a route, center the question at the widest part of the diamond, for example “Did the incoming items pass inspection?” Label the exits “Pass” and “Fail” and run them to their respective next steps.

**06 Off-page connector**

- **Icons inside** — None.
- **Contents and routing** — Use the same number in both shapes. Name the destination page at the exit and the source page at the entry.

**07 Data (input/output)**

- **Icons inside** — None.
- **Contents and routing** — Center the data name. Include its version or unit when it affects use.

**08 Document**

- **Icons inside** — Usually none.
- **Contents and routing** — Center the document name and any necessary ID. When the medium affects the handoff, state what the materials verify, such as a paper form, standalone file format, or system name and form or attachment. Add one icon on the right if needed.

**09 System**

- **Icons inside** — Nest one Action box for human work. Use a standalone window for automatic work or an interface endpoint.
- **Contents and routing** — Center the system name in the title bar. For human work, put the role, action, and deliverable in the inner box. Put automatic actions in the window body. For an interface endpoint, label the connector with the transfer method and what it carries.

**10 Database**

- **Icons inside** — Usually none, with a maximum of one.
- **Contents and routing** — Center the database name in the cylinder. If distinguishing the type matters, put 06 Structured database or 06B Unstructured database on the right. If the reader only needs the database software, name it below the database name or use the verified icon from the library.
- If both matter, put the type icon on the right and the software name below the database name.

**11 On-page connector**

- **Icons inside** — None.
- **Contents and routing** — Use the same number in both circles. Place each circle beside its connector end.

**12 Horizontal swimlane, 13 Vertical swimlane**

- **Icons inside** — None in the swimlane title.
- **Contents and routing** — Give each party an editable swimlane. Name the responsible party in the row or column title, place each node in its own lane, and follow that node type's icon rules.

**14 Event**

- **Icons inside** — None.
- **Contents and routing** — Center the text stating what has happened. Connect the event to the response it triggers.

**15 Business state**

- **Icons inside** — None.
- **Contents and routing** — Use a square with right-angle corners. Put the object and its current state on the first line and any allowed or prohibited operation on the second. Attach connectors to the border and label the condition that makes the transition take effect.

<a id="start-end-events"></a>

### 1. Where does the process start and end?

Use one 141 Start for the main process and write what triggers the transaction below the icon. The process can have multiple 142 End icons. Write the outcome of each path below its End icon. When work proceeds in batches, state which batch or how many items have finished. Connect the remaining items to their waits, corrections, or reinspections. Keep the embedded text in the Start, End, and Preparation icons and put the specific business description below the icon.

<a id="wait-decision-state"></a>

### 2. Can the next step decide immediately or does it have to wait?

Use 02 Predefined process to call a defined process. At the end of the subprocess, check whether the evidence needed for the next decision is already available. For example, where incoming inspection requires an issued report to determine whether items passed, use the route that applies.

| When inspection finishes | How to connect it |
|---|---|
| The report has been issued. | 02 “Incoming inspection” → 04 “Did the incoming items pass inspection?” |
| The report still has to be issued before a decision. | 02 “Incoming inspection” → 03 “Wait for the inspection report to be issued” → 04 “Did the incoming items pass inspection?” |

<a id="events-and-states"></a>

### 3. What does a suspension mean in the diagram?

| What readers need to see | How to draw it |
|---|---|
| Who suspended the order | Use 01 Action with “The dispatcher suspends work order A.” |
| What response starts when the suspension takes effect | Use 14 Event with “Suspension of work order A takes effect.” Connect a single response directly, use 25 Parallel bar if several responses must start at the same time, or use 04 Decision to choose a route based on conditions. |
| Which operations are restricted during the suspension | Use 15 Business state with “Work order A suspended / Production reporting blocked.” Label the transition connector “Resumption takes effect” when work resumes. |
| Where the current transaction should go | Use 04 Decision with “Is work order A suspended?” Connect each exit to its next step. If the flow only passes the work order state to another system, put the state on the connector. |

Show shop-floor problems and waste where they occur. For 50 Problem, state the observation below the icon. For 67 Waste, put the specific type of waste below the icon. Use 03 Wait only where work really stops pending a condition, and state what is pending.

<a id="documents-and-data"></a>

### 4. Do documents and data belong on a connector or in their own shape?

| What readers need to see | How to draw it |
|---|---|
| What the next step receives | If a document or dataset has one destination, label the connector with its name. |
| How the same document moves through the process | Use 08 Document and put the document name inside. Connect it to the steps that actually handle it. Add the relevant icon if handoff depends on whether it is paper, electronic, or part of a set. |
| What uses the same data serves | Connect the step that produces the data to 07 Data, then connect the Data shape to each party that uses it. State the batch, version, or purpose when it affects use. Follow the business conditions to decide which parties can work at the same time and whether downstream work must wait for all of them. |
| Where the data is stored and who does what to it | Use 10 Database for the storage location and name it inside the shape. Choose the icon for the actual operation, such as read, write, temporary storage, or archive. For automatic work, use 09 System, put the system name in the title, and describe the action and dataset in the body. |

**How do you show a question the customer still needs to answer?** Place the library annotation beside the step, document, or branch connector in question. On the first line, place a small circled question mark immediately to the left of the bold title “Customer confirmation needed.” On the next line, write a question the customer can answer directly. Left-align the title and question.

If a leader is needed, connect the annotation to the relevant box or connector with a dashed brown line (`#8A6743`) with no arrowheads. Use dark gray-blue (`#2B5362`) for the open square bracket. Use 03 Wait in the workflow only if the process must wait for the customer's answer before it can continue.

## Find the right shape in the library

Open Standard Flowchart (普通流程图) in the left sidebar of the companion editor. Start with what the diagram needs to show, then find the shape in its group. Read each number with its group. For example, 09 in Outlines (外廓) means System. In Data and storage (数据与存储), 09 means a database read operation.

| What the diagram needs to show | Where to look | How to draw it |
|---|---|---|
| A person enters data in a system, or the system creates a document automatically | For manual entry, nest an 01 inside an 09. For automatic creation, use 09 by itself. | [Choose the outline by how the work is done](shapes.md#by-execution-mode) |
| A process starts or ends, or an exception triggers a response | In Basic flow (基本流程), use 141 Start or 142 End. In Outlines (外廓), use 14 Event. For a shop-floor problem, look for 50 Problem in Workplace observation and improvement (现场观察与改善). | [Start and end](icons.md#start-end-events) · [Events and shop-floor problems](icons.md#events-and-states) |
| A report is pending, a result determines the route, or production reporting is blocked while an order is suspended | In Outlines (外廓), use 03 Wait, 04 Decision, or 15 Business state. | [Waits and decisions](icons.md#wait-decision-state) · [Restrictions in effect](icons.md#events-and-states) |
| All routes must finish before work can continue, or any one of several routes is enough | Use 25 Parallel bar in Basic flow (基本流程) when all routes must finish. For alternatives, connect each to the downstream step, or use 19 Merge when the routing needs a separate merge point. | [Check the release unit and merge condition](connections.md#merge-and-join) |
| Departments exchange goods, paper forms, or system messages | Use an ordinary arrow for physical delivery. Find 58 Manual information flow and 59 Electronic information flow in Systems and information flow (系统与信息流). For lanes by responsibility, find 12 and 13 in Outlines (外廓). Find department icons in Organization and swimlanes (组织与泳道). | [Choose the connector and label the item and direction](connections.md#connections) |
| The same data serves several uses, or a document must be traced | In Outlines (外廓), use 07 Data, 08 Document, or 10 Database. Find media in Documents and identification (文件与标识). Find read, write, and archive operations in Data and storage (数据与存储). | [Choose a connector label or a separate shape](icons.md#documents-and-data) |
| Identify a person, machine, tooling, storage location, or data collection terminal | Find staff and equipment in Personnel, equipment, materials, methods, environment, and measurement (人机料法环测), tooling in Process and shop-floor work (工艺与现场作业), and storage locations in Material flow and inventory (物料流转与库存). Find controllers in Automation (自动化), PDAs in Terminals and displays (终端与显示设备), and network equipment in Server rooms and networks (机房与网络). | [Choose icons for the box](icons.md#library-icons) · [Connect multiple material flows to the same location](connections.md#shared-destination) |
| Distinguish main paths, branches, and returns, or make a state visible at a glance | Adjust nodes, connectors, and area backgrounds on the canvas. For local notes, see Logic, connections, and annotations (逻辑、连接与注解). | [Node alignment and routing](connections.md#layout) · [Outlines, fills, and connector colors](style.md#semantic-style) |

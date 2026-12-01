# Choose outlines and describe actions

- **Height · See the whole diagram** — Draw the main path from the triggering event to the business outcome. Add branches where they begin so the reader can see the whole process at a glance.
- **Depth · Examine one step** — When placing an 01 Action, choose the role, verb, left icon, and one-line icon caption together. Decide whether the next role needs to recognize an object on the right. For a wait, locate the first step after resumption before orienting the curved end and placing the outgoing connector. Lay out the label with its actual business text before setting the distance between the boxes.

  Label the resumption connector with its trigger. Name the role and next action in the destination box. For a connector that crosses phases, choose the side for its label before positioning the two boxes and the area boundary. Keep the entire label and its background within one area beside a straight segment, with clearance from the arrowhead, curved edge, and bends. Move the nodes apart or expand the canvas when space is tight. [Actions and objects](icons.md#library-icons) · [Branches and returns](connections.md#connections)
- **Breadth · Check the handoffs** — Show who hands what to whom. Label the condition on each branch and show when work can continue at a merge. Return rework to the step that must be repeated.

Use the examples for layout, outlines, connectors, and annotations. Take roles, documents, decision conditions, values, and questions from the current business materials. See the [engineering change example](../assets/examples/engineering-change.drawio) for handoffs, system-based issuance, and rework loops. See the [acceptance phase in the incoming materials example](../assets/examples/systems.drawio) for per-item release, restricted states, and interview questions.

Mark open questions with the library annotation and write the question that needs answering for this process. When needed, use a dashed leader with no arrowheads to point to the item in question. See the [spare-parts approval and availability phase in the equipment example](../assets/examples/equipment.drawio) for automatic document creation that requires both approval and all parts in stock. The [five official examples](examples.md) show layouts and native components. If an example differs from the text, follow the confirmed text and companion library.

Apply area colors to backgrounds. Keep ordinary actions and decisions white. When using an area color on a cross-area connector, use the color of its source area.

## Describe each step and decide when to use separate boxes

**What goes in an Action box?** Use one sentence to say who does what to which object. Include the tool, quantity, destination, or direction when it helps the reader understand the work. “The assembler uses a press to seat the bearing in the shaft sleeve” identifies the actor, tool, part, and destination in one box.

**When does the work need separate boxes?** Check whether a handoff, wait, or branch occurs between the actions and whether the second action can be completed separately. Combine consecutive actions by the same actor when they produce a single result. Split the steps where someone else must take over or the completed first action may be followed by a wait.

For example, if the inspector records the shaft diameter immediately after measuring it, write “The inspector measures the shaft diameter and records the reading” in one box. If a network outage means saving the reading now and entering it later, draw the exception path as “Save the reading → Wait for the network to return → Enter the saved reading.” This shows **where work resumes**.

**Who acts when a system is involved?** Name the actual actor. For manual entry, write “The inspector enters the reading in the system.” For automatic capture, write “The system automatically records the instrument reading.” If the materials only say that the reading is in the system, mark who enters or captures it as pending verification.

<a id="shapes"></a>

## Choose an outline and place the icons

**Read the business sentence before choosing an outline.** Determine whether the step performs work, waits for a condition, or chooses a route based on a result. For a work step, use the table below to distinguish the actor and place of work.

<a id="by-execution-mode"></a>

### Choose the outline by how the work is done

Begin by asking who performs the step and what counts as completion. If the materials only say “release” or “receives an electronic document,” check whether someone must work in a system and identify which system.

| How the work is done | Outline and contents | Example |
|---|---|---|
| A person works on site | Use a standalone 01 Action. State the role and on-site action. Choose an icon for the work and place it on the left. | The machine operator re-mills S205 once on the machine tool following the rework instruction. The operation takes place on the machine tool even if QMS issued the instruction. |
| A person works in a system | Nest an 01 Action in an 09 System window. Put the system name in the title bar, the specific action icon on the left of the inner box, and the role and action in the body. The outer window, inner box, and deliverable move together. | In the QMS window, write “The quality engineer issues one rework instruction.” Use an electronic file icon labeled “Rework instruction” on the right. |
| Software performs the work automatically | Use a standalone 09 System. Put the system name in the title bar and write what the software does automatically and to which object in the body. | If the materials say QMS creates an inspection task automatically after an inspection request is submitted, write “Automatically generates an inspection task” in the QMS window. |

**Choose an action icon for work in a system too.** Prefer an icon from the library that identifies the specific operation. Use 17 System interaction only where the interaction method, such as clicking or using a touchscreen, has business significance. Add the deliverable on the right when needed. An electronic document icon identifies the medium. [Close-up of the two steps in the second example](../assets/examples/qms-vs-milling.png) · [Comparison with captions masked](../assets/examples/qms-vs-milling-masked.png)

<a id="nested-clearance"></a>

**Leave room around the nested Action box.** Keep the left, right, and bottom clearances balanced. Leave a visible gap between the top of the inner box and the system title divider. Start with 16 canvas units at the left, right, and bottom and about 10 units between the inner box and the divider. Adjust for the type size, icons, and content. If space is tight, enlarge the system window before positioning neighboring nodes and connectors. Keep the body text and icons at a normal reading size.

**Use the result to decide whether on-site and system work need separate steps.** If the operator only needs to read an electronic instruction before starting, name the instruction as the basis for the on-site action. If a confirmation in MES after re-milling triggers reinspection, draw “Machine operator re-mills the part” and “Machine operator confirms completion in MES” as separate actions. Combine automatic saving with the manual submission when the system saves the data as part of that submission. Give automatic processing its own 09 System when it produces an independent business result.

| What the step needs to show | How to draw it |
|---|---|
| Work can continue once the inspection report is issued | Use 03 Wait with “Wait for the inspection report to be issued.” |
| The inspection result determines release or rework | Use 04 Decision with “Does the shaft diameter meet specification?” Label the outgoing connectors “Pass” and “Fail” and connect each to its actual next step. |

**Write a complete business sentence in the Action box.** Every 01 Action needs one icon on the left that expresses the step's action. This applies to manual work on site, machine operations, and Action boxes in a system window or swimlane. Add an object icon on the right when it helps the next role immediately identify what the step directly handles, produces, or hands over. Use at most two icons per box and one line for each caption. Center the body text in its allocated space.

Measure the width T of the longest line using the actual font, size, and weight in the same editor version. Start with T plus the space occupied inside the box on both sides, including icons, padding, and renderer insets, plus a safety margin. For a nested 01 Action, size the inner box first, then expand the system window to allow for its title and outer clearances.

The following starting sizes apply only to the default components at size 17 in Noto Sans CJK SC. Start at T+112 canvas units for an 01 with one icon and T+178 for one with two icons. The default double bars of 02 each occupy about 14% of the frame width. Add the actual left and right padding and the safety margin to T, then divide by 0.72 to estimate the frame width. Measure again if the type size, font, component, or language changes. In the PNG exported from the same editor version, check line breaks in proper names, identifiers, and English phrases. If a word splits or a single character is left on its own line, adjust the width, break at a natural point, or move the icons.

**Choose the right-hand icon based on the object's role in this step.** Consider “Production staff create an inspection request from the task order.” The task order is the basis for the action and can appear in the body text. The inspection request is the document this step produces and the next step receives.

If the next role needs the document to act, put an existing object icon with the document name on the right of the issuing box. Name the same document in the receiving box. The icon shows what is handed over and the text explains what the recipient relies on.

**Which left-hand icon fits on-site work or machining?** Match the icon to the actual work.

| Action in the box | Left-hand icon |
|---|---|
| The machine operator clamps the shaft in the machine tool. | 18 Production operation |
| The machine tool automatically mills a keyway in the shaft using its program. | 137 Machine processing step |

If a technician replaces a machine-tool bearing, the machine tool is the object being repaired and can appear on the right. If a machine tool cuts a shaft, the shaft is the workpiece and can appear there. Add at most one object icon, when it helps the reader recognize the object quickly. Describe other object relationships and tools in the body. Name the recipient or destination in the body or on the handoff connector.

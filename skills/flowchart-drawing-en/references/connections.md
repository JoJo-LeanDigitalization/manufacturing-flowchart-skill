# Handoffs, branches, and layout

<a id="connections"></a>

## Connect steps and show handoffs and branches

### 1. Who hands what to whom?

Connect the sending step to the step where the recipient actually takes over. For a simple sequence, use an ordinary arrow and omit anything already clear at both ends. For a handoff, label the connector with what the recipient gets. Include the quantity, version, or approval status when it affects the next step.

**How should departments hand off within a phase?** Read the steps at both ends first. If readers only need to know who hands what to whom and both steps already name their roles, put the Action boxes next to each other and label the direct connector with the item handed over. See [spare-parts delivery and receipt](examples/equipment.md).

Give each responsible party an editable swimlane within the phase background if readers need to locate department boundaries repeatedly, trace a document back and forth, or verify departmental responsibilities as the task requires. Name the department in the lane title. Put its nodes inside the lane and connect the actual handoff and takeover steps. Continue with the ordinary flow outside that phase.

Base the choice of swimlanes on what readers need to verify about responsibility. A swimlane can be appropriate even if each party has just one step. See [how paper forms move during incoming acceptance](examples/systems.md).

**Physical delivery**

- Run an ordinary arrow to the actual point of receipt. Use one connector if the same person signs for the goods and accompanying paperwork together at the same place. Show separate sign-offs on separate connectors.

**Information handoff between roles**

- Prefer placing the two handoff steps side by side. Use 58 Manual information flow for spoken, phone, or paper transmission and 59 Electronic information flow for system transmission.
- For example, connect “Production operator submits inspection request” to “Inspector accepts request” with the label “Approved inspection request.” Connect the later release approval to the step where someone actually approves it.

**Data exchange between systems**

- Use 59 for a direct interface. For a return with multiple bends, see [electronic information flow endpoints and rerouting](#electronic-flow-endpoints). Show the actual sending and receiving systems, direction, integration method, and fields, as in “ERP → MES ｜ API ｜ Work order no., quantity.” Include the interface ID when needed. For a long label, put the ID and direction on the first line and the data on the second.
- If an acknowledgment comes back, draw a separate return to the actual receiving point and label what it carries.

<a id="shared-destination"></a>

**One object goes to multiple parties**

- Branch from the point of handoff to each actual recipient. If the same data serves several purposes, [use 07 Data to connect to each party that uses it](icons.md#documents-and-data). Several connectors can share one 09 endpoint for the same system or connect directly to an equipment icon.
- For multiple material flows into or out of the same location, use one 40 Inventory icon with the location name below it.

Use the integration method specified in the materials, such as API, MQ, file exchange, database exchange via a staging table, or RPA. Within one system, you can omit its repeated name and keep the result the next step needs on the connector.

If the parties and handoff item are known and the transfer method needs confirmation, keep the connector and ask beside it, “How does this document reach the receiving role?” Show data entry from a paper form or printing a system document for shop-floor delivery at the step where it happens.

**System acknowledgments, timers during correction, and retries.** When the process involves asynchronous acknowledgments, separating missing from mismatched receipts, preserving the original timer during correction, or timeout retries, follow [cross-system acknowledgments and retries](receipt-and-retry.md#drawing-receipts).

### 2. Where do branches start and what condition selects each route?

Branch from **the step where the condition can already be determined** and label each exit. If an exit also hands something over, put the condition before the item. Start exception handling at the step that discovers the exception. If it can happen at any time during a phase, start the branch at the phase entry and state when it applies.

Put a decision on the route that needs it. For example, ask “Is there enough inventory?” only on the route for work orders that need additional material. For optional work, connect “Required” and “Skip” to their actual next steps. Check each incoming route. If a condition was already determined and still holds, follow the known result directly to the next step. If rework changes the item or the materials require another check, return to the corresponding check.

<a id="merge-and-join"></a>

### 3. Who can proceed and who must wait for all results?

First establish whether the release unit is **one item, one sub-batch, or the entire batch**. For example, 70 of 100 items pass and 30 need rework. If item-level release is allowed, route the 70 to release and the 30 to rework and reinspection. If the rule requires batch-level release, the 70 must wait until the entire batch meets the release condition. **Draw the exits based on the applicable release rule, even when inspection results are the same.**

**Group items in a batch by result**

- Identify who sorts the items. For physical sorting by a person, use 01 Action with 143 Sort on the left. For automatic grouping, use 09 System. Name the system in the title and state which items it groups and by what criteria in the body.
- Connect each group to its actual destination. Label the category and any necessary quantities on the exit.

**Any one of several alternative routes is enough to proceed**

- Connect the alternatives to the same downstream step. If a distinct merge point is needed, copy [19 Merge and its three connectors](../assets/components/alternative-merge.drawio). [Compare either route reaching the cabinet with both conditions being met for one request](examples/equipment.md#any-route-or-all-ready)

**All tasks must finish before the next step**

- Connect each actual completion point to the same 25 Parallel bar. State which results must all arrive, then connect the bar to the next step. If the tasks must also start at the same time, use another 25 to split the routes at the start.

**Continue work on the current item and take the next one.** When handling a batch one item at a time, use the materials to determine when the next item can be taken. If the two routes can proceed independently, start each at its actual trigger. Connect the current item directly to its next step and route the return for the next item around the outside to the selection decision. Label each connector with the item and where it goes.

If using a split bar, separate its two exit points and put “Routes proceed independently” beside it. When no more items remain to take, identify item selection as the step that has ended in the state box.

**Use one entry point to start the current item's process when several items follow the same route.** Put the item IDs in an entry note, list, or status summary, and state that each item follows its own record independently. Connect Start directly to the first actual step and use “current item” for the object in subsequent steps. Use 14 Event for a fact that has occurred and triggers further action.

If the materials show different actual triggers, steps, or destinations, branch where the differences occur. Send each item's state to the order-level summary as specified in the materials, then apply the order-level conditions to determine whether the order can be completed.

When reconciling group counts, if each item belongs to exactly one group and the whole batch has been sorted, the group counts must add up to the batch total. If one item has several tags, track them by purpose. Use 04 Decision if each item in a group still needs an individual decision.

Walk each incoming connector once after drawing it. At an Action box, identify what authorizes the work to start. At a Decision, identify the evidence needed to answer it. If a signature or record is missing, connect to the step that obtains it. If the materials are unclear about whether a wait is required, put the question at that step.

**Connect completion evidence at the point where it becomes available.** Run a connector from the action or result that actually generates or issues the evidence to the per-item rollup. If the materials allow follow-up to continue independently, run a separate connector from that result to the follow-up. Use the prerequisites in the original materials to determine whether the order can close.

<a id="wait-and-return"></a>

### 4. Where does work resume after a wait, return, or repeat?

- **Orient the Wait box** in the direction work resumes. Point the curved end of 03 Wait toward the next step and start the resumption connector at that end. Point the curve left, right, up, or down to match the direction of the next step. Prefer entry at the flat end. A connector turning a corner may also enter from the side.

  Keep the text horizontal and upright when changing the outline's orientation. Label the connector with the resumption condition. When resuming to the left, prefer copying the [left-facing Wait with its incoming and outgoing connectors](../assets/components/wait-left.drawio) as a unit. Attach the free end of the right incoming connector to the previous step and the free end of the left resumption connector to the next step. Fill in what is pending and the resumption condition.
- **For a reply or a deadline**, use 03 Wait and say what is pending. Connect “Reply received by deadline” and “Deadline passed with no reply” to their respective actions. If the process still waits after a reminder, identify the reply that is still due.
- **For rework**, return to the first task that actually needs repeating, then go to the required recheck. If intermediate steps can be skipped, connect directly to the point where work resumes.
- **For repeated work on individual items**, use 04 Decision and a return connector to show how to continue or exit. Remeasuring the same item returns to measurement. Taking the next item returns to item selection. Put one-time batch preparation before the loop and the batch summary after it.
- **For long or cross-page connectors**, try rearranging the layout on the same page first. If tracing is still difficult, use matching numbered 11 On-page connectors. Right-click to find “Highlight matching connectors” (闪亮同号连接符). Across pages, use matching numbered 06 Off-page connectors and give the page name. Across files, give the diagram name too. Use 02 Predefined process to call another defined process.

**Wait for issuance after segregation.** If the materials require segregation before issuing a disposition, connect “Segregate → Await disposition → Issue disposition → Carry out disposition.” Name the item and the pending issuance in the Wait. Run the resumption connector to the actual issuing step. Send the issued disposition record from that step to the party that carries it out. If labeling, moving the item to another area, or a status change taking effect is still required, complete those steps before connecting to the corresponding terminal state.

### Recheck after the wait ends

If the materials require another check after evidence, authorization, or an acknowledgment arrives, show who checks which detail of which item as an actual step. Put the pass condition in the following 04 Decision. First entry and resumption both go to the same verification step. When all prerequisites arrive, label the resumption connector with its trigger and return to verification. Go to the Decision when verification is complete.

Proceed downstream only on a pass. If the materials say the end of the wait is enough to proceed, connect directly to the actual next step.

Keep the verification, Decision, and Wait close together within the phase. Prefer one continuous return with a straight segment for its label. Reserve matching numbered connectors for long or cross-page routes that remain hard to trace using a continuous line after layout adjustments. Give first entry and resumption separate ports on the verification box so readers can see where each route comes from and when it returns.

**Align the Wait with the nearby step that rechecks it.** If work resumes at an earlier verification or summary step, align the Wait with the side port of that step where possible. In a side-by-side layout, route the decision branch around the outside to the Wait's flat end. Prefer a direct resumption connector from the curved end facing the recheck box. If a bend is needed, use open space within the same area. Put the entry and resumption conditions on their own straight segments. Leave room between the connectors and their labels.

<a id="layout"></a>

## Arrange nodes and leave room for connectors and text

### 1. How can readers spot the main path and branches?

**Prefer one canvas for the main end-to-end process.** Follow one transaction from its triggering event to the outcome of each route on the main canvas. Keep the main path on the page as it crosses roles, departments, and systems. For a horizontal main path, branch downward from each triggering step. For a vertical main path, branch sideways. Keep the main path continuous and use a slightly heavier stroke when needed.

**Size the canvas to fit the process.** Place nodes based on the main flow direction and the number of branches in each phase before setting the canvas width and height. Spread out steps horizontally where a phase has dense branches or handoffs, or divide the layout into areas by phase. At normal reading size, leave room for body text, action icons, connector labels, and returns. Expand the canvas in the direction that needs more space. Fit the preview as needed for an overview so readers can pan, scroll, or zoom for detail.

**What needs to stay on the main canvas?** Use the questions from P to check what a reader can tell from this page alone. Can they locate the current step, identify what authorizes release, see what must arrive before work resumes, and tell when the transaction ends? Keep the conditions, quantities, states, and summaries of evidence needed to answer these questions on this page. Show the internal steps of independent subprocesses or full details for investigation on separate pages when useful.

For a called subprocess, show its entry point, the result it returns, and where work resumes on the main canvas.

Use a dark teal right-pointing arrow with white text for each main-phase title. Copy the [main-phase title component](../assets/components/phase-title.drawio) and label the titles “01 Phase name,” “02 Phase name,” and so on. Give adjacent titles the same height and color and align their top edges.

Use flat-ended headings for independent branches, such as “Return or replace (incoming inspection failed).” Keep the branch name and parenthetical note in one text block on the same line, with slightly smaller type for the note. Typically leave at least one line of heading height before the first box. Keep notes on the same row entirely clear of connectors. Where routes would cross this space, route in from the side or through open space.

Follow the incoming connector to the first box, then go from the last box to the last line of the outcome. Keep the title, nodes, and notes entirely within the branch background. Move nodes or expand the area if space is tight.

### 2. Which boxes should line up?

**Prefer direct connections.** For two directly connected steps, move the nodes to align the actual ports and use one horizontal or vertical connector where possible. Align the Decision's actual exit tip with the receiving box. For vertical flow, start by aligning vertical centerlines. For horizontal flow, align side ports. Use right-angle bends where a turn is needed to bypass an obstacle, return, or cross an area boundary. Leave a full straight segment for the label.

For example, “Manual review needed?” leads to “Production staff review the material feed order” on the right. Align the review box's left midpoint with the diamond's right tip so the “Yes” connector can run straight across. Put main-path and branch steps on the same row when readers need to compare them. Place peer Decisions side by side and align their left and right tips.

If one side can lead to the other, label the horizontal arrow with the condition. For a cross-lane handoff, keep each box in the lane of the party that actually handles it, then align the two boxes as closely as possible.

### 3. How should connectors route splits, merges, and returns?

When items are grouped, handled separately, and then sent to the same step, put sorting first, place the group-specific steps side by side, and put the shared step downstream. Connect each group at the nearest suitable point. Reserve a separate route for a cross-role handoff. The table assumes a downward main path.

**Every incoming and outgoing connector on 04 Decision must attach to one of the diamond's four tips at the top, bottom, left, or right.** The rule applies to first entry, returns for recheck, cross-area connectors, and every decision branch. Select a tip based on the direction of each connector. If a route interferes with another element, move the nodes or add a bend outside the box while keeping the connector on its tip. Where several connectors merge, follow the actual business conditions and leave a clear route for every Decision exit.

| Situation | Box placement and routing |
|---|---|
| The main path goes down and a separate route handles an exception | Put the normal next step directly below the Decision and connect it from the bottom tip. Put the exception step to the side and use the nearer side tip. |
| Two peer options go to the lower left and lower right | Run horizontally from the left and right diamond tips to the vertical centerline of each target box. Then turn down and enter through the top. |
| Several tasks start together or must all finish | Put the tasks side by side. Extend the 25 Parallel bar across their centerlines so each connector can split or join vertically. |
| Several alternatives return to the same step | Put the shared next step between the routes. Enter along the top for the middle route and along the corresponding side for the left and right routes. Give each connector its own visible arrowhead. |
| First entry and a return for recheck go to the same step | For 04 Decisions, use the four tips. For other boxes, prefer different sides for first entry and return. If both use the same side, separate their ports and incoming routes so each can be traced. Route long returns around the outside to the step that actually needs to be repeated or rechecked. |

**When several routes enter one step, plan the ports before placing boxes and labels.** Check whether any route can start the downstream step or all required results for the same item must arrive. Plan where each connector enters and where the completed work exits. Prefer different sides for nearby incoming and outgoing connectors. If they use the same side, stagger ports, straight segments, and labels so the arrowheads stay visible.

Label what each connector delivers or takes away. Keep the main route direct and run long returns through nearby open space. Expand the area if needed, then recheck the tips of neighboring Decision boxes.

Attach the arrow to the visible edge of the shape. Leave a clear straight segment before the tip so readers can see which side it comes from. After moving, scaling, or flipping an irregular icon such as Start, identify the visible tip and exit direction in the export from the same editor version. Rebind to the right port. Verify that the connector leaves directly from the visible tip and that the icon and embedded text are fully readable.

For a parallelogram or other sloped outline, prefer the default perimeter or leave perimeter projection enabled when specifying a port. If you must disable projection and enter coordinates by hand, locate the port against the actual visible sloped edge in the same editor version. Check the incoming arrowhead and the starting point of the outgoing connector separately. Recheck after changing the outline, slant, or connection height.

### 4. How can readers tell which connector a label belongs to?

**Attach the condition or handoff item to its connector and place it beside a sufficiently long straight segment.** Put decision conditions close to the branch point. Put handoff names between the sending and receiving boxes.

Lay out a handoff label between boxes using the full label and background rendered by the same editor version. A horizontal straight segment should have at least the measured label width plus 30–40 canvas units of usable horizontal clearance, with about one character's width at each end. For a vertical straight segment, keep the label horizontal and measure the same clearance on the side where it sits. Leave a straight stretch clear of arrowheads and bends. If clearance is insufficient, first move the boxes apart or use a separate outer straight segment in the same area. After export, recheck the space at both ends and verify which connector each nearby label belongs to.

- **Horizontal connector** — Put the text above the straight segment with a visible gap along the whole line. Keep short conditions on one line and leave about one CJK character's width at each end.
- **Vertical connector** — Keep the text horizontal on one side. For two parallel connectors, put each label on the outside. If they are still easy to confuse, give each its own horizontal segment for its label.
- **Electronic information flow** — Put the label outside reversals, sloped segments, and arrowheads. Keep the sending and receiving direction and fields together beside the connector. If the route spans too much space across areas, bring the sending and receiving ends closer or move the label, then recheck the actual ports and nearby titles.
- **Text does not fit** — First move the boxes apart or lengthen the straight segment, then break a longer interface description at phrase boundaries. If a short condition wraps one character per line, disable wrapping for that label and leave enough width for the full line. Keep clearance around bends, arrows, outlines, icons, and titles. Keep filled labels clear of other connectors.

When an explanation is needed, put each annotation close to the box or connector and have it answer one question. For “Mismatch,” specify the two values that differ. For “Intervention possible,” specify who can do what and when.

<a id="dense-layout-preview"></a>

### Test crowded areas before the first submission

When labels are long, several returns enter the same side, or sloped outlines or system windows are adjacent, use a temporary canvas in the same editor version. Include the actual boxes, titles, areas, full connector labels, and neighboring connectors that may interfere. Check the actual connector path and the visible outline at each end. An ordinary arrowhead should touch the receiving outline. A side-facing Wait should accept entry at its flat end and return to the required recheck from its curved end. For 59, inspect the actual zigzag, sending tail, and receiving arrowhead, then put the full field label in the clear space outside the connector. Check the entire label background against nearby connectors, bends, and Wait boxes. Verify that system titles clear their dividers and that branch titles and backgrounds stay clear of workflow boxes in other areas. If space is tight, move the boxes or expand the canvas, then recheck the nearby paths.

Put the tested layout back into the full diagram and recheck neighboring boxes, connectors, and area boundaries.

<a id="full-drawing-preview"></a>

### Review the whole drawing before the first complete submission

Open the complete working drawing as rendered in the same editor version. Zoom out to check what belongs in each area and follow cross-area returns. At normal reading size, check system titles against their dividers, each full connector label against neighboring boxes, and ordinary arrowheads against visible edges. Pay particular attention to correction, segregation, and rollup areas outside the local layout test. Run the layout script once to locate connectors crossing boxes, overlaps, and labels crossing area boundaries. Then zoom in on the actual drawing and inspect each ordinary arrowhead and tail attached to a System window. Check the visible outline for gaps or connectors entering the box. Correct any issues and recheck the affected and adjacent routes.

Zoom in on the curved edges of Wait boxes and sloped edges of Decision boxes. Check that all characters on the first and last lines are fully visible and clear of the outlines. If they do not fit, first shorten or rewrap the text and widen the box as needed. Recheck the incoming and outgoing endpoints and nearby routes.

For any diagram with a rollup or order closure, follow the directed connectors from the box that actually produces completion evidence to the rollup decision. Assume the other items are complete and the current item has its evidence but its downstream physical handling is unfinished. If the materials allow rollup at this point, send the evidence directly to the rollup and put the follow-up on a separate connector from the step that produces the evidence. If the diagram combines the two tasks in one step, split them and trace the route again.

Before finalizing the first submission, inspect the matching complete PNG closely: start with any `systemEndpointReviews`, `collinearOverlapReviews`, and `infoFlowCrossingReviews` reported by the layout script, and zoom in on 59 endpoints, ordinary arrowheads and tails attached to 09 System windows and 142 End markers, small icon captions inside nested System frames, and filled labels close to Decision boxes. For repeated acknowledgments, verify all [three duplicate-acknowledgment cases](receipt-and-retry.md#three-duplicate-cases) along actual exits. Fix any defects in the working drawing and recheck adjacent routes before exporting and sealing the first complete `.drawio` and PNG.

<a id="electronic-flow-endpoints"></a>

### Calibrate both ends of electronic information flow

After drawing 59 Electronic information flow, follow it from sender to receiver in the preview from the same editor version. The sending tail touches the sender's visible outline. The receiving arrowhead touches the recipient's visible outline. If either end stops short, adjust its port and inspect both ends again. After moving or resizing a box or changing the connector's length or direction, recheck the visible endpoints and field label. Verify source bindings and actual line ends in the preview separately.

The native `electronic_info_flow_edge` draws between its first and last points and works for direct connectors without bends. The renderer insets each end by 5% of the straight port-to-port length. For opposing horizontal or vertical flat edges, measure the gap g between the two facing geometry bounds. Start each port about g/18 inside its box when using this package's flush-edge native System window component or an ordinary rectangle. If a legacy diagram or older library System window still insets its visible border by about 4 canvas units, start at g/18 + 4.5. A greater inset can take the connector inside the box.

Divide the inset by the width of its box, or by its height for a vertical line, to convert it to `exitX/entryX` or `exitY/entryY`. Use `exitPerimeter=0` or `entryPerimeter=0` for the corresponding end. Check both endpoint gaps and crossings into boxes in the actual preview. Use an ordinary orthogonal connector for retries or interface returns that need several bends. Label the sending and receiving direction, protocol, and acknowledgment contents.

Follow each Decision branch to its outcome or reentry point. Where there is open space, try moving related steps closer. Use the position if it shortens the route, makes the next step easier to find, and leaves enough clearance for arrows, labels, and area boundaries. For a wait, walk from the step before it to the first action after it ends before choosing the entry side.

After laying out the diagram, **zoom out and check that readers can follow the main process from Start to its outcome. At normal reading size, check which connector each condition belongs to and which box each arrow enters.**

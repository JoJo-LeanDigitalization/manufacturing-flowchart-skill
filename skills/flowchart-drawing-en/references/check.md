# Review the process, first drawing, and editability

<a id="check"></a>

- **Whole diagram.** Using the finished diagram alone, can readers find the main path at a glance, trace the trigger to the business outcome, and answer the question set before drawing?
- **Individual step.** Check each step against the materials. Who did what to which object, what was the result, and what permits the next step? Verify applicable quantities and time limits as well.
- **Connections.** Follow every branch to its reentry point or end. Who hands what to whom? At a merge, who can proceed and who must wait? After a return, where does rework begin? Record the box or connector wherever readers must guess or backtrack.

<a id="business-review"></a>

## Business review

### 1. Does the outcome of a transaction traced on the diagram match the materials?

Use the material item, document, or record selected in P. Start with the diagram alone. Follow the arrows from trigger to outcome and identify who takes over, what they do, and what permits the next step. Then check the roles, handoff items, release conditions, and outcomes against the materials. Verify the values and units of any quantities or time limits that change the route.

**Work from the materials back to the drawing.** Find every rule that changes responsibility, a release condition, or the final destination. Point to the box or connector that represents it. If you cannot find one, check whether the rule was omitted. Pay particular attention to exceptions in source notes, tables, or branches in the original drawing.

<a id="consistent-conditions"></a>

### Check every statement of the same condition

Choose a condition that controls release, exit, or closure. Identify the affected object, its scope, and when the condition takes effect. Locate each statement of the condition in decision boxes, branch labels, status boxes, annotations, footer notes, and summary tables wherever it appears.

**When there is a summary, compare it with the main drawing entry by entry.** In the review record, include the object and when its state was recorded, the source location, the decision box and branch in the main drawing, the actual state or outcome, and the exact summary wording. Match the applicable order number, batch, or item. Check that required conditions, acceptable alternatives, and supporting evidence agree.

A status summary states when the status was recorded and which conditions have already been met. A condition summary retains every restriction that changes the route. Cross-check with a transaction missing just one condition. If a condition was omitted, AND and OR were switched, or the summary shows completion while the main drawing still shows pending work, correct both places and check the remaining references.

Use the same transaction at every location, first with the conditions satisfied and then with just one result-changing prerequisite removed. Every statement should give compatible answers about who can proceed now, who must wait, and whether the transaction can close. Distinguish eligibility to proceed from completed work and the current state from the result once future conditions are met.

If the outcomes conflict, record both locations and the source wording and treat it as a business discrepancy. Correct it, retrace the original two transactions, and recheck the other statements of the condition.

### 2. Does the transaction still follow the right path if one condition changes?

Prioritize steps where an item might be released early, confused with another item, or sent back to the wrong step. Change just one condition at a time, keep all others the same, and trace the diagram again.

For example, suppose the materials require a completed receiving count and a passing quality inspection before putaway. First trace incoming goods that meet both conditions. They should reach putaway. Then trace goods that have been counted and are still waiting for a quality result. They should stop at the wait for the result. If both reach putaway, locate the route where the inspection condition is missing.

**Decisions and exceptions**

- Trace the exits for both the satisfied and unmet condition. Route an exception from the step that actually discovers it. When the exception does not occur, verify the other release requirements on the normal path.

**Handoffs between roles or systems**

- Trace from the sender to the receiver. Verify that both handle the same lot, document, or record. Trace physical goods and documents separately when they move separately. When a signed receipt or acknowledgment is required, check when the downstream step may begin.

<a id="receipt-in-flight"></a>

**System acknowledgments and repeated requests**

- When the process involves asynchronous acknowledgments, duplicate/conflicting request IDs, original-timer preservation during correction, or timeout retries, run every walkthrough check in [cross-system acknowledgments and retries](receipt-and-retry.md#review-receipts), including the [three mandatory duplicate-acknowledgment cases](receipt-and-retry.md#three-duplicate-cases).

**Merges**

- Make one path arrive late. If all inputs are required, the downstream step must wait for the last one. If any single path is enough, the downstream step must be able to start even when the other path is not taken. When the required inputs are ready, check how many times the downstream step should start per item, batch, or order.

**Partial release**

- Choose a batch where only some items qualify. Use the materials to calculate how many can proceed and how many remain. Follow both groups to their respective destinations and verify what lets the remaining items continue.

**Returns and loops**

- Follow returned work from the first step that actually needs repeating to the recheck. For per-item loops, trace the first, next, and last items. Verify which item is handled each time, when the loop exits, and how many times batch preparation or aggregation actually runs.

**Waits, holds, and exclusions**

- Hide the colors and read only the text and arrows. Identify what is pending, what is allowed now, and which objects have been excluded. If approval is required to lift a restriction, test a transaction where its cause has been resolved and the approval has yet to take effect. Check for premature release.

**Two routes can continue independently within a per-item loop.** Start at the split with the current item still in progress and an item still available on the list. Point to the current item's next step, where the next item is taken, and any required order between the paths. Then change only the list to “No items left to take.” Identify which path stops and which connector the already selected item follows.

Ask an independent reader to answer from the finished drawing and these two scenarios alone. If they think one path must finish before the other can start or read the end of item selection as closure of the entire transaction, record the first box or connector they misread. Revise and retest with the original questions.

**Review per-item processing and order-level aggregation.** Follow Start to the first actual processing step and check each split, merge, and event against the materials. Put identifiers that only describe the applicable objects in the entry text. Put one item on hold at its wait and make another eligible to continue. Ask a reader who did not participate in drawing to point to the second item's next step, the first item's waiting location, and the conditions for closing the order. Record the first hesitation or backtrack.

**Review segregation pending authorization and final disposition.** Trace the same object in two states. When it has been segregated and is awaiting a signature, it stays at the signature wait. When the authorization has been signed and disposition is still incomplete, it enters execution using the issued authorization. Check each actual condition for terminal outcomes and aggregation.

**Review entry and exit directions at a merge.** At normal reading size, trace each source to its actual receiving point. Then trace from the shared step to the next step. Ask an independent reader to identify the evidence on each route, when downstream work begins, and which connectors enter and leave. If there is a wait and resumption, change just one arrival condition and verify where the flow waits and where it returns for recheck. Record the first mix-up or backtrack and retest the original questions after revision.

### 3. Where do you record a mismatch between the diagram and the materials?

Find the **first box or connector where the route goes wrong**. Record what the diagram leads to, what the materials require, and where the evidence comes from. If information is missing or conflicting, write an answerable question for site staff. For example, can the warehouse put away goods on receiving the inspection report, or must it wait for a passing result? This identifies the connector to change or the condition to verify in A.

<a id="independent-reading"></a>

## Independent reading

For routine revisions, the drafter traces the diagram as a self-check. When using a new drawing technique or testing whether a handoff or branch is clear, ask a model that did not participate in drawing to read it independently.

### 1. Which question should you use?

Start with a business question from P. Give a concrete scenario and ask the model to decide who takes over, what happens next, or whether release is permitted now. Before the trial, record the expected answer and its source. If the materials omit a condition that determines the route, record which condition is missing.

For example, ask “The warehouse has counted the incoming goods. The quality result is still pending. Can this batch go into stock now? Where can you tell from the diagram?” If the materials require a completed receiving count and a passing inspection before putaway, the expected answer is “The batch still has to pass inspection.” Keep that answer for the comparison after the trial.

If a nearby example already gives away the answer, choose another scenario supported by the materials whose outcome is absent from the caption. For example, one prerequisite has just been met or the receiving party has yet to receive the handoff item. Ask the reader to point to the step they can reach now and the step they would reach after the condition changes.

**When one processing instance is complete, where is the overall transaction?** If the drawing shows outcomes such as a single submission or partial reconciliation as well as closure of the overall transaction, specify which instance the question is about and which event has already happened. Ask which object is complete, what state the overall transaction is in, and who takes over next. If closure depends on the next role or system receiving evidence, change only whether it has arrived. Ask the reader to point to the waiting location and the outcome of the overall transaction in the respective cases.

### 2. How do you get an answer from the diagram alone?

Give the model the finished diagram and the question. Ask it to identify where the main path starts and what outcomes it reaches, then answer the question and point to the supporting boxes, arrows, or connector conditions. Hold the source materials, expected answer, and drafter's explanation for the review. If the model cannot determine where the flow goes, ask where it first becomes unclear and what information is missing.

### 3. How do you tell whether this part is clear?

Compare the first response with the expected answer. **A correct answer supported by the correct boxes and connectors** passes this reading check. If the answer is correct and the reader cites the wrong connector or needs a hint to find the next step, record the first misread, backtrack, or hint. When the materials omit a condition, the reader also passes by locating the relevant point in the diagram and saying what needs verification.

In the drawing notes, record the reading question, expected answer and source, the model's first response and cited boxes or connectors, and the first point of difficulty. Attribute the drafter's self-check, independent model reading, and site staff feedback separately so you can retest the same question after revision.

<a id="layout-and-editability"></a>

## Layout and editability

### 1. At a glance, can you distinguish the main path from the branches?

**Trace two transactions on the main canvas alone.** First trace a normal transaction that can complete. Then trace one missing a single critical condition. Follow the boxes and connectors on this page to point to their respective destinations and the quantities, states, or evidence that support the decisions. If a page change is required to determine whether work can be released, must wait, or can close, add the missing evidence summary to the main canvas and retest the original two transactions.

**Review how the canvas is laid out.** Zoom out and follow the main path from Start to the outcome. Check that stages, branches, and return paths join in the direction of the arrows. At normal reading size, check that nodes, icons, edge labels, and return paths have enough room. Where text is small, crowded, or obscured, first spread the chart horizontally or rearrange areas. Expand the same canvas as needed.

If connectors crossing areas use area colors, check that both the line and arrowhead match the area of origin. The arrows should still lead readers to the next step in grayscale.

**Review connectors with bends.** Check whether each turn is needed to bypass something, return to an earlier step, or cross an area. Where moving nodes and aligning ports allows a straight route while keeping other incoming and outgoing connectors clear, use one horizontal or vertical line. Retrace neighboring paths and recheck arrowheads, edge labels, and spacing in the areas.

### 2. At reading size, can you match boxes, connectors, and text?

**Flipped or rotated Start**

- Check the outgoing port in the saved source. In the export, trace from the visible tip to the first step. The connector leaves in the direction of the icon and clears the embedded text and icon background.

<a id="interface-labels"></a>

**Interface labels and ports**

- In the matching export, trace from the sending box to the receiving box. Check that the tail and arrowhead of 59 Electronic information flow touch the visible outlines at their respective ends. Then inspect every reversal, sloped segment, and arrowhead.
- Keep the direction, fields, and full label background clear of the connector and nearby headings. Readers should be able to identify the one arrow the label belongs to.

<a id="field-breaks"></a>

**Wrapping key fields**

- Read box text and edge labels at normal reading size. Keep field names, document IDs, revisions, and quantities with their units intact. Break lines where the meaning changes. If space is tight, widen the box or move the icon first. For nested frames, also inspect the clearance between the inner and outer frames. Export again and recheck wrapping and ports.

**Titles and first boxes**

- The branch name and its parenthetical note can be read together. Leave room between the title and the first box. Keep the entire outcome note below the last box inside its area.
- Open the matching export at normal reading size. Trace each cross-stage connector and each return path near a branch title from origin to arrowhead. Check the line, arrowhead, and edge label for overlap with stage or branch title text, the full title background, and arrow-shaped title tips.
- If any of them touch, move the title or node, then export again and recheck.

**Departmental swimlanes**

- From the two lane headings, the handoff connector, and the nodes at both ends, readers can identify which department hands over what, which department takes over, and what happens next.

**Annotations requiring customer confirmation**

- Readers can scan for the circled question mark and identify what the customer needs to answer. If there is a leader line, check in the source that its actual color is `#8A6743`, that it is dashed, and that it has no arrowheads. Then follow the brown dashed line in the preview to the box or connector the question refers to.
- Trace the business arrows and stop only at actual waiting steps.

**Connectors and arrowheads**

- In the actual export, trace from the decision tip or sending box to the next receiving box. When a direct route is possible, align the actual ports and enter the next box horizontally or vertically. When routing around nodes, titles, or other paths, place bends where the available space allows.
- Attach the initial incoming connector and the recheck return to distinct, clearly identifiable ports. For 58 Manual information flow and 59 Electronic information flow, follow the visible line and arrowhead to the actual outline at each end. Move the boxes in a copy to test the attachments.
- Check both the bindings in the source and the visible endpoints in the preview.

**04 Decision**

- Inspect every incoming and outgoing connector, including recheck returns and cross-area connectors. Compare the source bindings with the actual export. Each connector must attach at the top, bottom, left, or right tip of the decision box. If it attaches to a sloped side, move it to a tip and retrace the neighboring routes.

**Labels on return connectors**

- Locate the straight segment the edge label belongs to. In the actual export, check that the entire text and background fall between the two ends of that segment, with a visible gap at each end. Check the bends, adjacent segments of the same connector, and other connectors together.
- If the label does not fit, extend the straight segment, move the label, or expand the canvas. Then recheck the arrowhead and bends. Keep the whole label for a cross-area connector on one side of the boundary.

**Manual handling of exceptions**

- Trace the exception exit to the role that actually handles it. Verify that the action box itself has a bold orange outline. The branch background, heading, and any orange arrow are separate from this outline requirement.

**01 Action**

- Inspect every standalone 01 and each 01 inside a system window or swimlane. Each must have a left icon that matches the verb in the body text. The icon should convey the action with its caption hidden. Restore the caption and verify that it names the action at this step.
- Use a right icon only when readers need to identify the direct object. Record any box with a missing or mismatched icon, then correct and recheck it.

**03 Wait**

- Locate each Wait in the full export. Trace the resumption connector to see whether it returns for a recheck at the original step or proceeds directly to the next step. If it returns for recheck, trace the same object with a prerequisite missing and then with all prerequisites met.
- For a sideways Wait, check that the incoming connector attaches to the flat end, the curved end faces the recheck box, and a decision follows the recheck. Verify label ownership and clearance from adjacent connectors. Keep the text horizontal and upright after flipping or rotating the Wait.

**08 Document**

- Check which document the downstream step relies on. Verify its name, ID, medium, and scope against the materials. When the right icon represents an electronic document in a verified system, check that its centered, single-line caption uses the form “System abbreviation + file.”

**09 System**

- Hide the text and compare a single frame for physical work, a human Action inside a system window, and a single-layer window for automated work. Restore the text and verify the system name in the title bar, the actual executor, and the completion outcome. For an interface endpoint, also check the information carried by the connector.

**Clearance in nested frames for manual work in a system**

- At normal reading size, check for balanced side and bottom clearance between the inner and outer frames. The top of the inner frame should be clearly separated from the title divider. Both borders should remain distinguishable in the full view. After enlarging the window, recheck adjacent nodes, edge labels, and ports on the outer frame.
- Move the outer frame in a copy and verify that the inner frame, body text, and icons move with it and that the connectors stay on their intended ports.

**Check both the source diagram and the export.** In the source, select each Action and its left icon, then inspect the endpoint bindings and edge label associations. Open the matching export and trace the visible connectors to the next boxes at normal reading size. Check alignment at every arm of a merge symbol, and trace from each Wait's curved end to its resumption point.

Place the full resumption condition and its background next to a straight segment outside the box, clear of the curve, arrowhead, and bends. Then check whether any edge label obscures a decision exit or system title. Zoom out and trace from Start to every outcome. If you find a discrepancy, recheck all objects that serve the same function, such as all Waits or merge symbols.

Record the specific boxes and connectors and anything still to verify.

<a id="first-export-review"></a>

**After the first export, review return paths, edge labels, and titles in that order.** When laying out the diagram, leave room to route connectors around titles, notes, and edge labels. Archive the first drawing, then open its matching export at normal reading size. For cross-stage connectors, returns, or parallel labeled connectors, run the [edge label, node overlap, and title checks](tool-workflow.md#scripts) if the environment supports them. Use the page name and object ID in the report to locate each finding, then inspect the drawing visually.

1. **Trace return paths.** Follow each Wait or exception exit to the action the return actually reenters. Identify the arrowheads for the initial entry and for resumption separately. At a merge, check the return and neighboring labels together. Verify that the return does not cross another connector's label.
2. **Check edge labels.** Identify the connector that belongs to each label and verify its two endpoints. Check the full extent of the text and background against that connector, neighboring connectors, and nearby boxes. The whole label should clear the boxes and lines.
   - **Crossing rounded area boundaries.** Follow the boundary and keep the label text and background together on one side. The script can flag crossings of the straight sides of a fixed rounded area. Inspect the rounded corners in the export.
   - **Nearby lines on vertical returns.** When a vertical return runs beside a dashed annotation leader or another connector, trace from the label along its connector to the arrowhead. If readers could follow the wrong line, move the label into open space beside its own connector and recheck both endpoints.

   Recheck [wrapping key fields](#field-breaks) and [interface labels and ports](#interface-labels). Also check whether a Wait and an adjacent document might look connected.
3. **Check titles and frames.** Follow each cross-area connector to its receiving arrowhead and identify the area that contains the entire label. Check whether connectors and labels touch nearby arrow-shaped stage titles, branch names and parenthetical notes, or stage notes. Even if the script exits 0, check the PNG exported from the saved drawing for overlap between independent process boxes and for windows covering title text, title backgrounds, or arrow-shaped title tips. If the default new-diagram entry logs automatic text movement, compare the original draft and the saved diagram. Verify that moved titles are still inside their respective areas. To resolve interference, move the connector, label, or box into open space, or expand the canvas when needed. Save a separate revision, retrace the original route, and check neighboring routes.

After widening or shortening a system window, recheck the gap between the system name and the horizontal title divider. Keep the longest line in a decision box clear of the sloped sides.

**If connectors line up in the draft but shift in the first drawing.** Keep the first editable draft submitted and the first export. In the same software version, open the draft directly and export it. Then submit the same draft through the usual new-diagram entry and export it again. Reopen the first saved source diagram. Compare the same arrowheads, symbol arms, and full edge labels to identify the first step where a shift appears.

If the shift is already visible after opening the draft directly, adjust its layout or ports. If it appears only after using the new-diagram entry, extract a case with the nodes, connectors, and relevant background needed to reproduce it. Record the software version and entry point. To prepare the delivery diagram, revise from the draft that preserves the original ports. Save a separate copy, then move a box, save, and reopen it to verify the result.

To verify whether the default new-diagram, save, or conversion process changed designated ports, bends, or edge labels, use the [connection comparison tool](tool-workflow.md#scripts) to locate changes from the same draft. Then verify the arrowhead positions in the matching preview.

### 3. When editability needs testing, do text edits and node moves preserve connections?

In a copy, edit one sentence of process text and move one connected node. Check that the text still fits, the icon and caption move with the box, the arrowhead stays attached to the original node, and the edge label follows its original connector. If there is a swimlane, move it and check that its nodes move with it. If a branch title needs editing, verify that the branch name and parenthetical note can be edited together as one text block.

When checking a save or format conversion, reopen the actual delivery file and recheck the edited locations. Record any issue against a specific box or connector, such as “The return arrow stayed in place when the review box moved.”

**Test navigation in a multipage diagram.** If the overview links to subprocesses, open each link from the saved file and return to the main diagram. Check the destination page name, entry step, evidence or outcome returned, and the step where the main diagram resumes. The conditions for release, waiting, and closure in the main process should still be readable on the page.

## Review completion criteria

**Match the source materials to the diagram item by item. Then record the business review, drawing review, and editability results.** When evaluating a first drawing, record separately whether the business paths work and whether the first drawing is readable.

For the business review, trace a normal path and a path with an unmet condition on the main canvas. For readability, use the first exported PNG to identify the box or connector where the reader first paused, what they saw, and what they used to find the next step. Save the revision separately. For each item, record “Pass,” “Discrepancy found,” or “Unverified” and the location of the evidence, such as the page and box name, the boxes at both ends of a connector, or an area.

First go through the source wording with the checklist from P to find omissions. Then locate each item in the drawing. Record “Missing” when an item has no counterpart. For a simple diagram, you can record the findings together in the drawing notes. At delivery, identify discrepancies that affect use.

1. **Business and reading.** Trace from trigger to outcome, then change one condition that affects the route. For release that requires several conditions together, trace a transaction where only one is missing. For work in separate batches, identify which item can proceed and when the whole order ends. Check the executor, handoff evidence, and any authorization the materials do not specify. When testing reader understanding, ask an independent reader to answer the question from P using only the diagram and record the first point of misreading.
2. **Drawing and preview.** Identify the applicable native components using the drawing requirements, then inspect the delivery source and the preview exported from the same version. Locate the expected areas and titles, standard Actions and Decisions, waits or restricted states, customer confirmation annotations, and cross-area connectors.

   Check the actual fills, borders, line styles, endpoints, and connected objects, then use the preview to confirm what readers see. Look especially for duplicate styles overriding one another after components are copied, edge labels covering text, and misdirected arrows. Verify the drawing itself even if the reader answered the business question correctly. See [reviewing and revising the inbound acceptance example](examples/systems.md).
3. **Editability.** In a copy of the delivered native diagram, edit one piece of process text and move a connected node. Save and reopen it in the editor. Check that the text, connector endpoints, and edge labels still follow their intended objects. Record the location tested and the result. If only an image is available or there is no editor, record “Unverified.”
4. **Return to A.** Record the page, box, connector, or missing area for each discrepancy. After fixing it, retrace the original failing case and check similar locations. When testing a first drawing, preserve the first renderable source and its preview as they are. Save a separate revision for the retest and record both results.

Before delivering an editable diagram, run the [layout audit](tool-workflow.md#scripts) with the same software version. Exit code 1 indicates an automated finding, such as `labelNodeHits` or `arrowEndpointHits`. Save a separate revision in A and verify it. Deliver once the audit reruns with exit code 0 and the visual review notes in the report have been inspected. For evaluations, archive the original first draft as it is and revise a copy.

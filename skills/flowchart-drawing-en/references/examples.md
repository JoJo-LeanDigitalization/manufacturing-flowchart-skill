# Walk through five examples

Choose one of the five formal examples (business scenarios and topology carried forward from the approved V1.6 set) by what you want to track. The first four each use one complete canvas. The fifth shows the same purchase in horizontal and vertical swimlanes, with a complete path on each page. The [offline gallery](../assets/examples/gallery.html) contains all six diagram pages. Business data and approval settings are fictional training material.

For copyable native icons, the [equipment drawing](../assets/examples/equipment.drawio) contains a handoff (`request-part-act`) and record entry (`record-act`). The [order drawing](../assets/examples/order.drawio) contains a magnifying glass for checking (`plan-act`) and a rack for an inventory location (`batch-act`). The rack marks a location. Write the operation in the Action box.

## Choose an example

| What to track | What the example shows | Previews and source |
|---|---|---|
| 1. [Staged fulfillment and order settlement](examples/order.md) | Follow one order through a credit hold, proof of delivery for each batch, invoicing, and cash application until the whole order can close. | [Full diagram](../assets/examples/order.png) · [Source](../assets/examples/order.drawio) |
| 2. [Engineering changeover and WIP disposition](examples/engineering-change.md) | Follow each unit on a work order to see whether it continues on the old revision, switches to the new revision, goes to rework, or waits for first-article release. | [Full diagram](../assets/examples/engineering-change.png) · [Source](../assets/examples/engineering-change.drawio) |
| 3. [Equipment downtime, repair, and restart](examples/equipment.md) | Distinguish spare-part issue, trial run and authorization, production restart, and maintenance work order closure during one shutdown. | [Full diagram](../assets/examples/equipment.png) · [Source](../assets/examples/equipment.drawio) |
| 4. [Inbound acceptance and cross-system posting](examples/systems.md) | Follow one goods receipt through two paper handoffs, the networks and fields involved, gateway acceptance, and a valid ERP acknowledgment. | [Full diagram](../assets/examples/systems.png) · [Source](../assets/examples/systems.drawio) |
| 5. [Cross-functional approvals from purchase to payment](examples/purchasing.md) | Follow the same functions and approvals in both swimlane orientations. Check who can authorize each step against the documents passed between functions. | [Horizontal swimlanes](../assets/examples/purchasing.png) · [Vertical swimlanes](../assets/examples/purchasing-vertical.png) · [Source](../assets/examples/purchasing.drawio) |

## From business materials to a deliverable diagram

| Decision in the workflow | Where to practice it |
|---|---|
| P — Track one transaction and define its scope | Follow the customer's purchase order into the seller's sales order. Use quantities received and payments applied to distinguish a single batch from the whole order. In the engineering change diagram, identify the product model, revision, work order, and individual unit. |
| D — Choose shapes and show conditions and handoffs | In the engineering change diagram, 01 Action, 04 Decision, 07 Data, 08 Document for the release, 09 System, and 10 Database together show when production can start. In the equipment diagram, compare 14 Event for the stop, 15 Business state for restrictions, 19 Alternative merge for either route, and 25 Parallel bar for approval and stock verification. |
| D — Choose responsibility boundaries and interfaces | For a simple physical handoff, see the two adjacent Action boxes in the equipment example. In the inbound example, the receiving stage uses local swimlanes. 58 Manual information flow carries the original paper receipt, 59 Electronic information flow carries the request and reply, and 03 Wait pauses for the reference for the original request. When responsibilities organize the full transaction, see 12 Horizontal swimlane and 13 Vertical swimlane in the purchasing example. |
| D — Use color and text where readers could misread the process | Give the main stages consistent pale backgrounds and standard Action boxes a white fill. Label restrictions in Business state boxes and state the condition that ends each wait. Connect solid lines to the objects they refer to. When disposition authority is unknown, attach an open-bracket annotation, a circled question mark, and an arrowless dashed leader to the state in question. |
| C — Read independently and check editability | Cover the answer key and trace one normal case and one exception. Check conditions and quantities against the materials. In an editable copy, change text, move boxes and swimlanes, switch page tabs, save, and reopen. Check that handoff items and connector endpoints still belong to the same steps. |
| A — Locate the issue and retest | Change one batch's payment amount in the order, change the effective serial number in the engineering change, distinguish repair, restart, and closure in equipment maintenance, simulate a lost acknowledgment in cross-system posting, or change the invoice quantity in purchasing. Edit the affected places and retrace the affected and adjacent paths. If a problem recurs across cases, propose a rule, try it on unfamiliar material, and let the user decide whether to adopt it. |

## Evaluate scope, coverage, depth, and presentation

| Criterion | What to do | What to verify |
|---|---|---|
| Overall scope | Read the first page, close the walkthrough, and state the tracked object and endpoint in one sentence. | Readers can distinguish full-order settlement from one batch payment, first-article release from dispatch of the remaining units, and production restart from maintenance work order closure. |
| Coverage | Name the people accountable for the outcome, the systems that handle the work, and the records they exchange. | In purchasing, for example, follow the purchase requisition, budget authorization, receiving inspection, accounts payable review, cashier payment, and bank acknowledgment. |
| Depth | Trace the evidence backward from the point most vulnerable to premature release. | Readers can state the consequence of an outstanding payment, an effective serial number, a restart permit, a lost acknowledgment, or an invoice discrepancy. |
| Fidelity | Match the identifiers, authorities, and states in the diagram to the source materials. | Readers can recalculate quantities and amounts. Each identifier means the same thing wherever it appears. Where authority is unknown, the diagram asks a specific question. |
| Clarity | Ask someone who did not draw the diagram to answer one question using only the preview and point to the evidence. | Readers can follow the connector to find the condition, responsible party, and destination. Record the first box or connector where they get stuck. |
| Visual presentation | View the stages and main path at full-diagram scale, then inspect return paths, connector labels, and spacing at original size. | Both endpoints are clear. Boxes, connectors, and headings have room. Text carries important meanings. The same transaction remains traceable when its reading direction changes. |

## Invoke the skill and edit a diagram

For new materials, ask “Draw this process as an editable draw.io flowchart. Identify what to track and when the process ends, then choose one of the five examples as a reference.” For an external diagram, return to P to review the materials and identify gaps. For an existing drawing, begin the review at C and use A to revise the first place where the diagram was misread. In the companion editor, open **Help → 制造流程图绘制帮助** (Manufacturing Flowchart Drawing Help) and find the five editable examples. Preview each PNG or open an editable copy, switch pages using the tabs at the bottom, and export your own `.drawio` file.

## Public sources

Plattform Industrie 4.0 application scenarios distinguish activities related to orders, products, and production systems. NIST describes three smart manufacturing lifecycle dimensions covering business, products, and production systems. These exercises use customer orders, engineering changes and work in process, equipment maintenance, and other business cases. Issuing roles and specific conditions come from the fictional materials for each case. [Plattform Industrie 4.0 application scenarios](https://www.plattform-i40.de/IP/Redaktion/DE/Downloads/Publikation/fortschreibung-anwendungsszenarien.pdf?__blob=publicationFile&v=1) · [NISTIR 8107, Figure 1](https://nvlpubs.nist.gov/nistpubs/ir/2016/nist.ir.8107.pdf)

The integration example draws on ISA-95 for enterprise and manufacturing information exchange and OPC Foundation's distinction between communication and information models. The example defines its own LAN, interfaces, fields, and acknowledgments. The purchasing example follows the Microsoft Visio approach to cross-functional swimlanes. Each activity sits in the lane of its responsible function, and both pages show the same approval process. Three-way matching uses the purchase order, the goods receipt, and the invoice. [ISA-95](https://opcfoundation.org/markets-collaboration/isa-95/) · [OPC UA concepts](https://reference.opcfoundation.org/specs/OPC-10000-1/full) · [Microsoft Visio cross-functional flowcharts](https://support.microsoft.com/en-us/visio/create-a-cross-functional-flowchart) · [Three-way matching](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching)

## First drawing exercise

All five editable examples include business materials, diagramming guidance, reading questions, and editing exercises. Start with this first-article case.

1. **Read the materials.** Open the [engineering change and first-article materials](examples/engineering-change.md). Follow S205, the V2 first article on WO-47, from submission for inspection to the point when the remaining V2 units meet the release conditions.
2. **Draw the paths.** On a blank canvas, draw the initial pass path and the out-of-tolerance route through rework. Connect rework back to reinspection.
3. **Answer three questions using only your drawing.** Who issues which document before work can begin? When the first article is out of tolerance, who hands over the part and which document goes with it? What comes back after rework, where does work resume, and where does the part go if reinspection fails? Record the first point where you have to guess or backtrack.
4. **Compare with the reference.** Check your answers against the materials, then open the [editable engineering change diagram](../assets/examples/engineering-change.drawio) or the [full preview showing first-article inspection and rework](../assets/examples/engineering-change.png). Compare how both diagrams show the same handoff and return path. If revision is needed, start at the first place you misread. Use the single-page WO-47 drawing for reading and editing. See the [engineering change walkthrough](examples/engineering-change.md) for the archive note on the earlier three-page P17 exercise. [Revise the diagram](revise.md#revise)

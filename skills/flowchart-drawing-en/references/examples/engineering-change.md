# Product lifecycle

**Official V1.6 example, “Engineering Changeover and WIP Disposition.”** Use the single-page diagram below for this exercise. Work order WO-47 covers eight K32 locating sleeves. The engineering lead issues EC12 in PLM, making V2 effective from S205. S201–S204 stay on V1. S205 is the V2 first article. The planner dispatches S206–S208 individually against FA-47 issued for this work order.

[Single-page editable source](../../assets/examples/engineering-change.drawio) · [Full single-page preview](../../assets/examples/engineering-change.png)

## Business materials and why this case was chosen

The setup operator prepares the P2 program and gauges for S205 once the process engineer confirms that both ERP and MES acknowledgments match EC12 and V2. After machining, the inspector measures groove depth under QI-17. The acceptable range is 0.95–1.05 mm, inclusive. QMS retains every raw reading by work order, serial number, and revision.

When the first reading is below 0.95 mm and the part has no prior rework, the quality engineer issues one electronic rework instruction in QMS. The machine operator remills the part and returns it for remeasurement under QI-17. If the groove exceeds the upper limit or remains out of tolerance after rework, the inspector isolates S205 and hands it over for review. The planner holds dispatch of the remaining V2 units. Once the first article passes measurement, the quality lead issues FA-47 in QMS. It applies only to WO-47 and V2. Using the same signed release, the planner issues a remilling instruction for S206 and starts S207 and S208 at the first V2 operation.

The roles, materials, and quantities are fictional training assumptions. The earlier three-page P17 exercise and its source drawings are in the project archive. See the product lifecycle background in [NISTIR 8107, sections 2–3](https://nvlpubs.nist.gov/nistpubs/ir/2016/nist.ir.8107.pdf).

## Find where the engineering change process issues an instruction

On the single-page diagram, find where the quality engineer issues the rework instruction. The System window places the work in QMS. The inner box names the role and action, and the right side identifies the electronic instruction the operator receives. The adjacent shop-floor remilling step uses an offline Action box. At full-diagram scale, check that readers can tell how each action is performed. [Clearance for nested System and Action boxes](../shapes.md#nested-clearance)

## Practice in four steps

| Step | What to do on the single-page WO-47 diagram |
| --- | --- |
| P — Read the process | Identify which step depends on EC12's effective revision, the ERP and MES acknowledgment conditions, a first-article pass, and issuance of FA-47. |
| D — Find the branches | Starting at “Serial S205 or later?”, trace S204, S205, and S206. Find the line from the acknowledgment wait back to the process engineer's check. |
| C — Cover the answers and trace each case | Trace a missing MES acknowledgment, a below-limit result eligible for rework, and a part still out of tolerance after rework. Identify the document that lets the planner resume dispatch for the remaining V2 units and name the work order it covers. |
| A — Edit a copy and retest | Change the reinspection reading from 0.99 mm to 0.94 mm, retrace the decision, and record the status of the remaining units. Move the QI-17 measurement box in the copy, save, and reopen. Verify that the inspection handoff, the return from remilling, and the raw-reading line still connect to the same nodes. |

| Answer using only the official diagram | What to verify on the diagram |
| --- | --- |
| At 08:35 only the ERP acknowledgment has arrived. How far can S204 and S205 proceed? | S204 continues on V1. S205 waits for both valid acknowledgments. When the MES acknowledgment arrives, the route returns to the process engineer. First-article setup starts once both acknowledgments match EC12 and V2. |
| S205 measures 0.92 mm on its first inspection and has no prior rework. What happens if it measures 0.99 mm after remilling? | The quality engineer issues one rework instruction in QMS. The part returns to QI-17 for remeasurement. A reading of 0.99 mm falls within tolerance and goes to the quality lead for release. |
| The first measurement is above the upper limit, or the part still measures 0.94 mm after remilling. Can the remaining units proceed? | Isolate S205 and hold dispatch of the remaining V2 units. S201–S204 continue on V1. |
| S205 passed measurement. What allows the planner to dispatch S206–S208? | The signed FA-47 applies only to WO-47 and V2. The planner issues a remilling instruction for S206 and starts S207 and S208 at the first V2 operation. |

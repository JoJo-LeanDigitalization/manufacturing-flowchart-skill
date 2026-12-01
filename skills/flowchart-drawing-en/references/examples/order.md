# Order lifecycle

This diagram follows one customer order. The process, records for two batches, and three cash applications share one canvas. Use it to determine which batch can be invoiced and when the whole order can close. The V1.6 redraw is approved and uses the approved library icons for signing for a delivery and following up. [Approved single-page preview](../../assets/examples/order.png) · [Editable source](../../assets/examples/order.drawio)

## Fictional business materials

The company, records, and data are fictional. The customer uses purchase order PO-86 to buy 100 gearbox cover plates at CNY 200 each for a total of CNY 20,000. Sales accepts PO-86 and creates internal sales order SO-2608. All dates fall in September of the same year. All amounts use the unit price set for this exercise.

ERP supports order creation and confirmation, credit approval, invoicing, cash application, and order closure. CR-08 is an electronic authorization in ERP. R-01 and R-02 are paper proofs of delivery (PODs). Warehouse hands the goods and dispatch note to the customer. The proof of delivery goes to the accounts receivable (AR) accountant.

1. **Create and review the order.** The planner reviews availability and the requested delivery dates. The customer agrees that Warehouse will ship the 60 in-stock units in batch A on September 8 and the 40 units in batch B on September 15. Batch B can ship once production finishes. If both dates can be committed, Sales confirms the order. If the dates cannot be committed, Sales tells the customer it is declining the order and closes it. SO-2608 follows the confirmation path.
2. **Check credit and release for shipment.** Finance finds that the customer is over the credit limit and blocks shipment for this order. The credit manager can approve an exception. Finance lifts the hold after receiving the signed CR-08, and Warehouse can then ship by batch. The shipment hold remains in effect until that authorization even when Sales has already confirmed delivery dates.
3. **Obtain proof of delivery and invoice.** Warehouse ships against the dispatch note. When the AR accountant receives the customer's proof of delivery for a batch, they invoice the quantity received and post that batch's receivable. If the proof is missing, wait for that batch's document, then return to invoicing. Another batch with its proof of delivery can proceed.
4. **Apply payments and close the order.** The AR accountant matches each incoming bank payment to the corresponding batch on SO-2608 and applies it. For a confirmed order, Sales closes the whole order against the fulfillment and AR records once total signed deliveries reach 100 units and total cash applied reaches CNY 20,000. The order stays open while quantities or payments remain outstanding.

### Documents and amounts

| Batch | Availability and warehouse shipment | Customer proof of delivery | Invoiced receivable | Payments received and applied |
|---|---|---|---|---|
| A | 60 in stock. Shipped September 8 under DN-01. | R-01 confirms receipt of 60 units on September 9. | INV-01 posts 60 × 200 = CNY 12,000 on September 9. | Bank receipt RC-01 applies CNY 12,000 on September 12 and settles batch A. |
| B | 40 available after production. Shipped September 15 under DN-02. | R-02 confirms receipt of 40 units on September 16. | INV-02 posts 40 × 200 = CNY 8,000 on September 16. | RC-02 applies CNY 5,000 on September 22, leaving CNY 3,000. RC-03 applies CNY 3,000 on September 25 and settles batch B. |

## Why this example was chosen

One order can reach several milestones at different times. Finance can put shipment on hold after Sales commits to the delivery dates. After Warehouse ships, Finance may still be waiting for proof of delivery. Batch A's receivable can be settled while batch B still has an outstanding delivery. Track the commitments, proof of delivery, and cash application separately. Use SO-2608 and the batch IDs to match the records and determine when the whole order can close.

## Practice with P · D · C · A

| Stage | Exercise |
|---|---|
| P — Define the scope | Start when the customer places PO-86. Record both endpoints, closure after refusal and closure after fulfillment and settlement. On the successful path, state the conditions for releasing a batch and closing the whole order. |
| D — Connect roles and evidence | On one page, connect credit approval and release of the hold, batch shipments, customer proof of delivery, invoicing against that proof, and cash application. Trace each record by batch ID at the bottom. |
| C — Trace the process using only the diagram | Follow batch B from shipment on September 15 to settlement on September 25, then follow batch A. For missing proof of delivery, partial payment, and both conditions met, identify how far work can proceed and what evidence moves it forward. |
| A — Retrace after revision | Trace both credit scenarios through preparation for shipment, one within the limit and one over it. When new evidence arrives, follow the return path to Sales to recheck both totals before deciding whether to close the order. |

## Reading questions and answers to verify

| Question | Expected answer and evidence |
|---|---|
| The customer has placed the order, but the planner cannot commit to both delivery dates. What does Warehouse do next? | Sales declines and closes the order. Warehouse has no shipment to process. Follow the downward exit from the review decision in the first stage. |
| Both dates are confirmed, and the customer is still over the credit limit. Can Sales ask Warehouse to ship batch A? | Shipment remains blocked. Warehouse can ship batch A after the credit manager signs CR-08 and Finance lifts the hold. |
| Batch B shipped on September 15. Can the AR accountant invoice CNY 8,000 against DN-02? | The AR accountant still needs proof of delivery for batch B. R-02 confirms receipt of 40 units on September 16 and provides the basis for INV-02. |
| Batch A's CNY 12,000 is fully paid on September 12. What is still outstanding for the whole order? | The customer has signed for 60 units, and 40 units in batch B remain undelivered. Batch A's AR balance is zero that day, and the whole order stays open. |
| Both batches have proof of delivery by September 22. How much cash has been applied and which batch has a balance? | CNY 12,000 for A plus CNY 5,000 for B gives CNY 17,000 applied. Batch B has a CNY 3,000 balance, so the whole order stays open. |
| Which bank receipt first meets the closure conditions on the successful path? | RC-03 on September 25 applies the remaining CNY 3,000. Sales closes SO-2608 against both records after signed deliveries total 100 units and applied cash totals CNY 20,000. |

## Check and retrace the open-order loop

Sales follows up on undelivered quantities and unapplied payments. A new proof of delivery or cash application record sends the flow back to Sales to recheck the cumulative quantity and amount before making the whole-order decision. The “Follow up” icon on the left depicts the handler asking for a status update. The customer receipt box shows “Sign” on the left and a generic document icon on the right labeled “Paper POD,” the proof of delivery needed to invoice.

- **September 12, 40 units undelivered.** The whole order stays open after batch A is paid. When R-02 adds proof of delivery for batch B's 40 units, signed deliveries total 100. Only CNY 12,000 has been applied at this point. Follow “Either short” to continue collecting payment.
- **September 22, CNY 3,000 outstanding.** RC-02 brings total cash applied to CNY 17,000. The order stays open after the recheck. On September 25 the AR accountant applies CNY 3,000 from RC-03. The new record returns to Sales to check the cumulative quantity and amount. Both conditions are now met, so Sales can close SO-2608.

## Public source

The order example draws on Plattform Industrie 4.0's order dimension in its application scenarios for manufacturers. See the case materials above for the credit approval and cash application rules. [Plattform Industrie 4.0, Figures 2–3](https://www.plattform-i40.de/IP/Redaktion/DE/Downloads/Publikation/fortschreibung-anwendungsszenarien.pdf?__blob=publicationFile&v=1)

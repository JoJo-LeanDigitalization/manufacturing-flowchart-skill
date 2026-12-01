# Cross-functional approvals from purchase to payment

**Official V1.6 example.** Both pages follow the same PR-16 and PO-16. The first gives each function a row and the second gives each a column. Use the link in the top right to switch pages. On each page, verify returns for correction and rejection, the quantities and unit price in three-way matching, payment approval, and the successful payment acknowledgment. [Editable two-page diagram](../../assets/examples/purchasing.drawio) · [Horizontal swimlanes](../../assets/examples/purchasing.png) · [Vertical swimlanes](../../assets/examples/purchasing-vertical.png)

## Fictional business materials

In this exercise, a discrete manufacturer buys 10 spare parts at CNY 100 each. Role permissions, document identifiers, the return scenario, and amounts are fictional training assumptions. The exercise uses ERP and corporate online banking.

| Responsible function | What it does | Handoffs and evidence |
|---|---|---|
| Requesting department | The requester submits the purchase requisition. If information is missing, the requester supplies it and resubmits the same requisition. | PR-16 for 10 units × CNY 100. |
| Authorized manager | On approval, send the requisition to Purchasing to place the order. When returning it for correction, specify the missing information. Rejection ends the requisition with no order placed. | Approved PR-16. This request is approved. |
| Purchasing | The buyer issues PO-16 against the approved requisition. After receiving and inspection, Purchasing and the supplier agree in writing to cancel the remaining 2 units based on the inspection and return, then update the order. | The original PO-16 orders 10 units at CNY 100 each. C-16 records the agreement to cancel 2 units. |
| Warehouse and Quality | Receive 10 units, accept 8, quarantine 2, and return those 2 to the supplier. Pass the result to Purchasing and Finance. | GR-16 shows 8 accepted and 2 returned. The open delivery quantity is 0 after cancellation. |
| Finance | The AP accountant checks the order unit price, accepted quantity, and invoice. The original invoice bills 10 against 8 accepted. Purchasing obtains a corrected invoice. | INV-16 version 1 is CNY 1,000. The supplier issues version 2 for 8 × CNY 100 = CNY 800. |
| Finance | The AP accountant repeats the three-way match with the corrected invoice. Once it matches, the finance head approves the payment order for CNY 800 and the cashier pays through the bank. The AP accountant clears the payable after the bank confirms payment succeeded. | AP-16 is the approved payment order. BK-16 is the bank's success acknowledgment. The payable balance for this order is 0 after clearing. |

**Check the scope of each approval.** The authorized manager's approval of PR-16 lets Purchasing place the order. The finance head's signature on AP-16 lets the cashier pay. GR-16 establishes the quantity eligible for settlement.

**Follow the two A circles on the same page.** From the buyer's step to obtain the corrected invoice, follow the line to circle A, then continue from the A in Finance to the AP accountant's three-way match. Each page has its own pair.

## Drawing references and why this example was chosen

A cross-functional flowchart places each step in the swimlane of its responsible department or role. This example uses five functions and names the AP accountant, finance head, and cashier in the Finance Action boxes. The lanes show cross-department handoffs and the Action boxes distinguish review, authorization, and execution within Finance. [Microsoft Visio cross-functional flowcharts](https://support.microsoft.com/en-us/visio/create-a-cross-functional-flowchart)

Three-way matching checks the invoice unit price against the purchase order and the invoice quantity against the accepted quantity. In this case, correct any quantity discrepancy before an authorized person decides whether to pay. Compare the two invoice versions with the 10 ordered and 8 accepted units to find which step blocks the CNY 200 difference. [Microsoft Learn on accounts payable invoice matching](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching)

## Practice with P · D · C · A

| Stage | Exercise |
|---|---|
| P — Define the scope | Follow PR-16 until the purchase is stopped or payment is made and cleared. Identify the roles and evidence for purchase approval, acceptance of 8 units, cancellation of the remainder, invoice correction, and payment approval. |
| D — Draw the handoffs | Draw five swimlanes and place each action in the responsible department's lane. Connect the approval path first, then add correction, rejection, and invoice return. Use paired A circles to send the corrected invoice back to the AP accountant. Arrange the same actions and document identifiers in vertical swimlanes. |
| C — Trace the process twice | Use the horizontal page to find handoffs by function. Follow the same evidence from top to bottom on the vertical page. Compare each node, responsible party, start and end, and branch condition. |
| A — Fix a reading obstacle | In the first export, the invoice mismatch label sat close to a turn on the horizontal page, and the bank acknowledgment label was cramped between two Action boxes. The revision moved the mismatch label beside the long vertical segment, shortened the acknowledgment label, shown as “Bank confirms BK-16” on the English horizontal page, and aligned the requisition start and rejection endpoint. Both pages were exported again and reread. |

## Answer using only the diagram

| Reading question | What to verify |
|---|---|
| Where does the authorized manager send a request for correction, and where does a rejection go? | A request for correction goes back to the requester to complete and resubmit the same PR-16. Rejection stops this purchase. |
| Why does PO-16 settle for 8 units when it originally ordered 10? | Warehouse and Quality accept 8 units, quarantine 2, and return those 2. Purchasing and the supplier cancel the 2 units in writing under C-16. |
| The invoice still lists 10 units, and the receipt shows 8 accepted. Can the company pay? | Three-way matching still shows a quantity discrepancy. Purchasing must obtain INV-16 version 2 and follow the A circles on that page back to the match. |
| Purchasing and Warehouse both confirm 8 units. What authorizes the cashier to pay? | The AP accountant completes the three-way match and the finance head approves AP-16 for CNY 800. The cashier then pays through the bank against the approved instruction. |
| When can the payable be cleared, and who clears it? | After the bank returns success acknowledgment BK-16, the AP accountant clears CNY 800 and the payable balance reaches zero. |

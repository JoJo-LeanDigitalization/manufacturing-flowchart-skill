# Cross-system integration

**Official single-page V1.6 example, “Inbound Acceptance and Cross-System Posting.”** Use the single-page diagram below. Goods receipt SH-027 links the round trip of the original paper receipt between Warehouse and Quality to the electronic round trip from WMS through the gateway to ERP and back with a posting reference.

[Full single-page preview](../../assets/examples/systems.png) · [Single-page editable source](../../assets/examples/systems.drawio)

Follow the same identifier through the signed paper receipt and its return, first-time posting, retry with unchanged counts, and reconciliation when counts differ. The earlier three-page version and its walkthrough are in the project archive.

## Fictional business materials

The buyer posts arrival notice YG-027 for 10 units of material M-15 in the supplier collaboration platform (SRM). The notice passes through the API gateway into the plant's business network. The warehouse management system (WMS) links the notice and creates goods receipt SH-027. Warehouse uses a barcode terminal to count 10 units. The terminal reports the receipt number, material barcode, and actual count over the plant LAN. Warehouse signs the paper receipt with the same number and hands it to Quality. The quality management system (QMS) records the issued result, 8 accepted and 2 quarantined. Quality notes the result on the original receipt and returns it to Warehouse, which classifies the units accordingly. WMS records 8 units in stock and 2 in quarantine, blocked from issue. The materials leave approval authority for disposition of the quarantined units open.

WMS sends the full goods receipt number and the accepted and quarantined counts through the API gateway to ERP on the Finance network. The first time ERP receives SH-027, it posts both counts and generates a posting reference. It returns the receipt number, counts, and reference through the gateway. If the same number and counts arrive again, ERP reuses the original reference and creates 0 new postings. For the same number with different counts, ERP keeps the original posting and returns the discrepancy. Gateway acceptance leaves synchronization pending. WMS marks synchronization complete when the ERP posting reference matches the receipt.

The exercise uses an HTTPS API and a 30-second window starting at each send. If a matching reference has yet to arrive after 30 seconds, WMS can retry automatically once with the original receipt number and original counts of 8 and 2. A reply for the same number with different counts, or a timeout after retry, goes to Warehouse and Finance for reconciliation against the original paper receipt, issued report, and ERP posting. If they verify the original posting matches, ERP returns the original reference. Synchronization remains incomplete while a discrepancy is unresolved.

## P — Identify what to track and when it is complete

Follow goods receipt SH-027. YG-027 identifies the arrival notice, and WMS links the two at receipt creation. Before drawing, ask whether synchronization can finish when the gateway has accepted the request and WMS is still waiting for the ERP posting reference. Check who creates the data, which network it crosses, and who confirms the posting. In this inbound inventory case, the ERP posting reference establishes completion.

## D — Distinguish paper handoffs from electronic acknowledgments on one page

- **Follow the original paper receipt through acceptance.** Warehouse signs SH-027 and hands it to Quality. Quality uses the issued result to mark 8 accepted and 2 quarantined on the original, signs it, and returns it. Warehouse classifies the goods using the original, with the quarantined units still blocked from issue. The diagram marks disposition authority as “Customer confirmation needed.”
- **Follow the original receipt number through electronic posting.** WMS starts the 30-second timer at the actual send and sends SH-027, 8 accepted, and 2 quarantined through the gateway to ERP. Gateway acceptance leaves synchronization pending. ERP generates a reference for the first posting, reuses the original reference for matching numbers and counts, and returns a discrepancy while retaining the original posting if the same number has different counts.
- **Follow the reply through verification and timeout.** A matching reference permits synchronization to complete. If the reference does not match, keep waiting on the original timer. After the first timeout, automatically resend the original number and counts once. If the retry also times out, or if a reply has the same number and different counts, Warehouse and Finance reconcile the records. If they confirm a match, ERP returns the original reference through the same verification step. Synchronization remains incomplete while discrepancies are pending.

## C — Reading questions and answers

| Question | What to verify on the single-page diagram |
| --- | --- |
| Who confirms the actual count of 10? Who returns the accepted and quarantined counts to Warehouse? | Warehouse counts with the barcode terminal, signs SH-027, and hands it to Quality. Quality uses the issued result to write 8 and 2 on the original paper receipt, signs it, and returns it. Warehouse classifies the goods using that receipt. |
| The gateway has accepted the request, and WMS still lacks an ERP reference. Can WMS mark synchronization complete? | Synchronization is pending. Continue the 30-second wait that began at the send. If the reference does not match, keep waiting on that same timer. |
| ERP posted 8 and 2, and the first acknowledgment was lost. How many new postings does a repeat request with the original counts create? | At the first timeout, WMS automatically retries once with the same number and counts. ERP reuses the original reference and creates 0 new postings. WMS completes synchronization after it verifies the receipt number, both counts, and the reference. |
| What happens if the same receipt number arrives with 9 and 1, or a matching reference is still missing after one automatic retry? | For the same number with different counts, keep the original posting and stop automatic retries. In both cases, Warehouse and Finance check the original paper receipt, issued result, and original ERP posting. They obtain the original ERP reference after verifying a match. Synchronization stays pending while discrepancies remain. |

## A — Revise and verify

In a copy of the single-page diagram, connect “Record gateway acceptance” directly to “SH-027 sync complete.” Trace a scenario where the gateway accepts the request and ERP has yet to post it. Identify the premature completion, restore the original route, and trace the same number with matching counts and with different counts. Check the number of new ERP postings, the reference WMS holds, and the final state of SH-027.

Then move the Wait box or the reference verification box, save, and reopen. Confirm that the 30-second timer starts at the send, a mismatched reference returns to the same timer, and an unresolved discrepancy still exits with synchronization incomplete.

## Further reading

ISA-95's enterprise and manufacturing operations information models can inform discussions of system responsibilities. The OPC UA overview distinguishes information models from communication mechanisms. System responsibilities, the HTTPS interface, the 30-second window, idempotency by original receipt number, and the reconciliation policy are fictional exercise assumptions. [OPC Foundation's ISA-95 overview](https://opcfoundation.org/markets-collaboration/isa-95/) · [OPC UA overview](https://reference.opcfoundation.org/specs/OPC-10000-1/full)

## Find the return path from the Wait box

In the single-page SH-027 diagram, trace the “WMS awaits ERP reference” box to the reference check. Follow the “No match; keep original timer” return line to the original wait. A matching reference within 30 seconds and a timeout have separate exits. To reuse the Wait layout, see [waits and resumption paths](../connections.md#wait-and-return).

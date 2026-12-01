# Cross-system acknowledgments, retries, and duplicates

Read this guide only when the process involves **cross-system asynchronous acknowledgments, timeout retries, original-timer preservation during correction, or duplicate/conflicting arrivals**. It is the single source of truth across P (planning states), D (drawing), and C (review).

<a id="planning-receipts"></a>

## 1. Split states before drawing (P)

- **Place completion evidence where each event takes effect.** If transmission, gateway acceptance, business acknowledgment arrival, and post-check activation change subsequent routing, place each state at its actual receipt, verification, or update step. An earlier transmission or acceptance response proves only that step, not business activation.
- **Separate missing and mismatched acknowledgments.** When the materials handle an unreceived acknowledgment differently from one with mismatched IDs or fields, plan distinct waiting and verification/correction steps.

<a id="drawing-receipts"></a>

## 2. Draw acknowledgments, timers, and retries (D)

1. **Name the waiting system and expected message.** In 03 Wait, state which system is waiting and what message it expects for this request. If the Wait is the actual receiving point, connect the returning 59 to the Wait box (naming the system) and run the workflow connector to the verification step.
2. **Check arrival before ownership and content.** When missing and mismatched acknowledgments follow different rules, check arrival first: route missing arrivals to Wait; once arrived, verify request ID/revision ownership, key fields, and business status in order. Show where failed checks stay or return.
3. **Keep the original timer running during correction.** If the materials preserve the original timer while awaiting correction, draw a direct connector from the **correction request step** back to the **original Wait box** and note that the original deadline still applies. Route the corrected acknowledgment back to the same verification step upon arrival.
4. **Retry on deadline and restart timing only after resend.** Use “Deadline passed and still no valid acknowledgment for this request” as the retry exit. Restart timing only after the request is actually resent with the original ID.
5. **Continue downstream without triggering timeout retries.** Once a valid acknowledgment arrives before the deadline and downstream work is still pending, follow the pass exit to the downstream step; pending downstream work must not trigger an interface timeout retry.
6. **Connector labels and bends.** Label returning connectors with what arrives, and use wording like “Verify received acknowledgment” on resumption connectors when needed. Use ordinary orthogonal connectors with direction, protocol, and payload labels for multi-bend retries or correction returns.

<a id="review-receipts"></a>

## 3. Review acknowledgments and repeated requests (C)

Trace the normal path first, then change one condition at a time and check the request ID, valid acknowledgment, next step, and outcome on every route:

| Scenario to verify | Walkthrough check | Common mistakes (Gotchas) |
| --- | --- | --- |
| Same ID & content arrives again / conflicting key fields | Verify whether a record is added or changed, whether the original posting stays intact, and whether conflicts route to reconciliation or hold. | Omitting conflict branches or routing duplicates to re-initiate the task. |
| Correction never arrives + original timer expires | Start at the correction request and assume no correction arrives. Follow **only available arrows** back to the original Wait, through original-timer expiry, to same-ID retry. | Drawing only the post-correction return or putting a timer note inside a box without a real wait-return connector. |
| Valid acknowledgment arrives before deadline while downstream is pending | Follow the pass exit to actual downstream handling and confirm the “still no valid acknowledgment” timeout does not fire. | Attaching pending downstream work to the interface timeout Wait so valid requests still retry. |

<a id="three-duplicate-cases"></a>

### Three mandatory duplicate-acknowledgment cases

When duplicate handling applies to the same object and current request, verify the exact “Decision → actual exit → next step” along visible connectors during both pre-submission review and C:

1. **First valid acknowledgment**: verify normal entry into downstream notification/processing.
2. **Second valid acknowledgment while downstream work is still in progress**: verify no duplicate notification is sent, original pending work continues, and evidence is not double-counted; if the materials only forbid re-initiation without specifying in-flight handling, mark as **To verify**.
3. **Valid acknowledgment arriving after downstream work is complete**: verify logging/ignore/archival handling and confirm evidence is not counted again.

If none of the existing Decision exits holds in any case, add a usable route and retest all three scenarios.

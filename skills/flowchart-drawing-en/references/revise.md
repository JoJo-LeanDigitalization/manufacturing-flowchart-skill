# Revise the diagram and retest the original case

<a id="revise"></a>

## Locate the original issue

- **Whole diagram.** Return to the business question set in P. After the revision, can readers answer it using the diagram alone?
- **Individual step.** Find the first box or connector that was drawn or read incorrectly and determine why. After the fix, trace the same transaction again.
- **Connections.** At the point of the change, look upstream to see who hands over what and downstream to see who can proceed and who must wait. Then check affected branches and similar nodes.

Each of the five exercises includes a change you can make and test. Use the alternate condition from the [five walkthroughs](examples.md), revise a copy of the source diagram, and recheck the affected boxes, return paths, and neighboring routes.

## 1. Identify the cause and revise the diagram

| Finding | Correction |
|---|---|
| **The diagram conflicts with the materials** | Return to P and check the original wording or diagram. Confirm who performs the step, what they hand over, and which conditions permit release. Then correct the corresponding box or connector. If information is missing or conflicting, keep the routes you can confirm and write a specific **To verify** question about the gap. |
| **The process is correct, but the diagram is easy to misread** | Return to D and correct the first point of misreading. If an action is unclear, revise the text in the box first, then check whether the icon helps. If a branch is easy to take by mistake, put the condition on the corresponding exit. If a handoff or return is hard to trace, align the relevant nodes first, then adjust ports and routing. |
| **Editing text or moving a box disrupts the diagram** | Repair the association between the node, endpoint, or label and its intended object. Repeat the operation in a copy and verify that the arrow still attaches to the correct box and the edge label stays with its connector. |

## 2. Retrace the original route and check neighboring routes

Use the transaction that failed in C. Start one step before the change and trace the diagram to the outcome. Then change one condition that affects the destination and check that **work reroutes or continues as required**.

For example, the materials say putaway requires both a completed receiving count and a passing quality inspection. After adding the inspection condition, trace two counted batches. The batch pending inspection should stop at the wait, and the batch that passed should reach putaway. Both must take the correct path to confirm that the release condition is in place and the normal path still works.

### Apply the fix to the original diagram and verify it from the original entry

Apply the confirmed changes to the editable source diagram the user is reviewing and export a new preview from it. Reopen the original review page or link and check the source and preview at the same location. If the diagram is also a software help or skill example, update the affected copies, help entries, and handoff packages. Reopen each through its usual entry point and verify it. Save historical versions and first-drawing test artifacts separately for comparison.

## A completion criteria

1. **The original issue has been retested.** Trace the transaction that failed and verify that the result agrees with the materials. State what still needs verification wherever evidence is missing.
2. **Related routes have been checked.** The diagram shows handoffs, release, and routing clearly upstream and downstream of the change, on affected branches, and at similar nodes.
3. **Feedback has been recorded and routed.** Keep the retest result with the issue in this diagram. Send suggestions that could affect future drawings to the maintainer with the specific scenario and the question still to be tested.

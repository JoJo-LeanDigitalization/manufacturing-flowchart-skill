# Understand the process and define its scope

## Where to start

Use this skill to draw, redraw, or review a business flowchart. Help readers see how the process starts, who handles each step, the conditions for moving on, and the possible outcomes. Use the companion software's Standard Flowchart library, apply the principles of fidelity, clarity, and visual hierarchy, and follow PDCA to deliver an editable draw.io diagram.

| Starting material | How to proceed |
|---|---|
| Business materials | Start at P to understand the process, then draw a new diagram. |
| A diagram from another source | Start at P to understand the original. Preserve its business meaning and redraw the entire diagram using this skill's library and drawing conventions. Follow the same approach for screenshots and editable source files. |
| A diagram we drew | Start the review at C. Make any required revisions in the existing diagram, then review the affected paths again. |

**P · Understand the process.** Identify the audience and what the diagram needs to explain. Pick a material item, work order, or record and follow it from start to finish. Establish who does what, what they hand over and to whom, and which conditions determine the next step. Record the sources of key conditions and mark anything the materials leave unclear as **To verify**.

**D · Draw the flowchart.** Write each action as a self-contained sentence that says who does what to which object. Choose a frame for the type of step and use an icon to help identify the key action or object. Draw the main path from start to finish, then add branches and loops. Label decision exits with their conditions and handoff connectors with what moves. At each merge, show which paths can proceed on completion of any one input and which must wait for all required inputs. Refine the layout, color, and routing so the main path is easy to spot.

**C · Review the drawing.** Use the finished diagram alone to trace the main path and every branch. At handoffs, identify who hands what to whom. At merges, identify who can continue and who must wait. Compare the steps, conditions, and outcomes with the materials or original diagram. Zoom out to check that the main path stands out, then view at reading size to check for overlap and verify that the arrows are clear. Record any issues against specific nodes or connectors.

**A · Revise the drawing.** If the business logic is wrong, return to P and check the materials. If text, icons, or connectors can be misread, return to D and revise the drawing. Then return to C, retrace the failing paths, and check similar locations.

<a id="principles"></a>

## Drawing principles · Fidelity, clarity, and visual hierarchy

When a drawing involves trade-offs, **preserve the business meaning first, choose the clearest representation for the reader, and use visual hierarchy to make key information stand out.**

Fidelity, clarity, and visual hierarchy define what a good diagram achieves. PDCA guides the work and helps improve the diagram through feedback. Check the detail of each step, the connections across the process, and whether the whole diagram answers the business question.

### 1. Fidelity · Accurate and unambiguous

- **Whole diagram.** Represent the business objective faithfully, including the trigger and terminal outcomes.
- **Individual step.** State the responsible party, the action, and its object. Include timing or location when it affects execution.
- **Connections.** Represent sequence, parallel work, and dependencies accurately. At handoffs, show who hands what to whom. At branches, show which condition leads to which step.

### 2. Clarity · Easy to understand

- **Whole diagram.** Help human readers and language models grasp the main path and quickly locate key information.
- **Individual step.** Make each action box independently understandable. Use a complete sentence that says who did what to which object. Use an icon that helps the reader recognize the action or object at a glance.
- **Connections.** Make every path easy to trace, including why it was taken, who takes over next, and where it ends.

### 3. Visual hierarchy · Clear and well organized

- **Whole diagram.** Choose a representation that suits the process, keeps the main path visible, and gives branches and details an orderly place.
- **Individual step.** Use position, alignment, and whitespace to emphasize the action, associate each icon with its caption, and keep conditions next to their connectors.
- **Connections.** Represent the same meaning consistently and make different meanings easy to distinguish. Route connectors clearly between stages and balance spacing across the diagram.

## Trace one transaction

For a first exercise, choose materials from the [five walkthroughs](examples.md). Write down what the document tracks, where release is permitted, and which fact still needs verification. Then open the corresponding diagram and check your answers.

- **Whole diagram.** Identify the audience and what they need to learn. Then define what triggers the process and which outcomes end it.
- **Individual step.** Choose a material item, document, or record. For each step, identify who acts, what the step produces, and what permits the process to continue.
- **Connections.** Follow the same object through the main and exception paths. Identify who hands what to whom, which conditions change the route, and where each branch rejoins or ends.

### Define the purpose and scope

Write one sentence explaining who will read the diagram and what they need to understand. Choose an object to track and define the starting event and terminal outcomes.

Choose a diagram type that answers the reader's question. Use a standard flowchart to show the sequence of work. To highlight departmental handoffs only within one stage, use swimlanes in that stage. Use a swimlane diagram when responsibility needs to be traceable across the entire process. Use a data flow diagram to show where interface data originates and where it goes.

For a horizontal layout, give each responsible party a row and run the main path left to right. For a vertical layout, give each party a column and run the main path top to bottom. After changing orientation, use the same transaction to verify roles, handoffs, decisions, and outcomes. See [the two pages showing the same purchase approval in horizontal and vertical layouts](examples/purchasing.md).

<a id="facts-to-verify"></a>

### Business facts and items to verify

<a id="document-media-and-version"></a>

#### Verify the document medium and authoritative version

When approval, execution, or release depends on a document, establish where the receiving role gets it, which copy they use, and how they determine that it is valid. For paper, check the copy that changes hands or the signed version. For an electronic document, determine whether it is a standalone file such as Excel or PDF, a system attachment, or a form or record within a system.

State the file format given in the materials and name the system that holds an attachment or form. If paper and electronic versions coexist, verify which version the next step accepts. If the materials say only “electronic version,” retain that fact and mark the medium, system, or validity still to be verified beside the document.

#### Verify key steps before drawing

Follow one normal transaction to verify its key steps. Use the current materials to answer four questions for each step that can change a handoff, release, or outcome.

1. **Who performs it?** Which role carries out the step, or which system or equipment performs it automatically?
2. **What does it handle?** Which physical item, document, or record are you tracking? Can it be processed item by item, or does it have to wait for the entire batch?
3. **What counts as completion?** Which observable result or evidence shows that the step is complete, and who relies on it to take over?
4. **What happens when a condition is unmet?** Which missing condition stops which object, and at what step? If the materials specify how work resumes, state what allows it to resume.

Record source locations for the key rules in the drawing notes. Simple paths can share a note. If the materials say only “release,” determine whether release is the result of meeting the conditions or requires a distinct action. Draw the paths you can confirm. Where a gap affects responsibility, execution, or routing, put an answerable **To verify** question at that point.

**Trace three paths first when an order is processed by item or batch.** Use the materials to identify what completes the current item or batch, where other items continue while one waits and when item selection stops, and which results allow which party to close the whole order. Show those paths with boxes and connectors on the main canvas before adding a detail table.

With the details covered, the arrows must still show one item waiting, other items continuing, and the whole order closing. For a single handoff, draw through the receiving party's actual completion. When the materials require all items in a given scope to be ready, connect the wait to that scope.

**Which conditions change the next step?** Trace the scenarios the materials suggest are easy to get wrong. At each branch, establish which step each condition leads to. At a merge, determine whether completing one path is enough to proceed or whether every specified path must be complete. Then show who can continue and who must wait. For returned work, find the first step that must be repeated and trace where that path rejoins or ends. Even if the exception does not occur, verify the other release conditions.

**Which facts are established and which need verification?** Focus on facts that affect responsibility, handoff, release, or routing.

| Evidence available | How to proceed |
|---|---|
| The materials specify the rule | Show who does what and which condition leads to which step. Record the source of each key rule in the drawing notes for review. |
| The materials are missing information or conflict | Keep the known steps and handoffs. Turn the gap into an answerable **To verify** question for site staff. For example, can the warehouse put the goods into stock once it receives the inspection record, or must the goods pass inspection first? If only the transfer method is missing, establish who hands what to whom and mark the method for verification. |
| The diagram compares alternatives under stated conditions | Write the assumptions on each comparison diagram. For an actual process, verify the conditions against that process's materials. |

For a current-state diagram, mark waiting, duplicate data entry, or handoff difficulties at the steps where they occur. Label an improvement **Proposed process** and state which roles, actions, or release conditions would change. Mark expected effects for verification.

**List the facts that must be visible in the diagram.** Record the source passage and the box, connector, area, or outcome the reader should be able to find in the drawing notes. For every diagram, identify the trigger, outcomes, and key release evidence.

Then add any conditions that change the routing, representation, or responsibility in this diagram. Examples include item-level processing versus whole-order closure, two jointly required conditions, unconfirmed authority, or a system acknowledgment. Keep each fact on the list even if the sketch has no counterpart yet, so C can catch omissions. One sentence can cover a simple linear process.

**Map the paths for unmet conditions before placing the boxes.** For rechecks, missing documents, acknowledgments, and release, record the tracked object, what is missing, where it stops, what evidence allows it to resume, and the first step it returns to or proceeds to. Use the same object and set each prerequisite to unmet in turn. Draw an arrow for each resulting route on the sketch.

Check the materials to see whether work can continue as soon as all evidence is in or whether new evidence must be rechecked. If a recheck is required, record who performs it, what they check, and the decision that follows. When one parallel task has to be repeated, verify whether the results of tasks that already passed remain valid. If they do, route back to the start of the task being repeated.

Evidence from a different workpiece or request cannot satisfy a condition for the current object.

**Place completion evidence where the corresponding event takes place.** If submission, receipt, and a result taking effect after review change the subsequent route, show those states separately at the actual receipt, check, or update points. A signature, transmission, or response from the previous step proves only the corresponding step.

When the process involves cross-system asynchronous acknowledgments, timeout retries, or duplicate arrivals, follow [cross-system acknowledgments and retries](receipt-and-retry.md#planning-receipts) to split states and waiting steps. If the whole order still needs a decision after one item is finished, show both the item result and the order-level condition before drawing order closure.

**P is complete** when you can trace the process from trigger to outcome, answer the four questions about key steps using the materials, and identify unresolved facts that would change the next step. In D, [choose frames](shapes.md#by-execution-mode) based on the known actor and how the step is completed. Connect steps according to their actual outcomes and unmet conditions.

- **Prepare a reading check.** When you need to test whether others can understand the diagram, choose a key business question before drawing and record its answer and source in the drawing notes. In C, ask a model that did not participate in drawing to answer from the diagram alone. Then compare its answer with the expected one.
- **Record known mistakes to check for.** If the diagram covers a situation that was drawn incorrectly before, write down the specific check. For example, verify that the receiving count is complete and quality inspection has passed before putaway.

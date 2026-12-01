---
name: flowchart-drawing-en
description: Draw, redraw, revise, or review editable draw.io manufacturing and business process flowcharts. Check role handoffs, system acknowledgments, and release conditions. Use for English briefs (use flowchart-drawing for Chinese). Excludes software architecture diagrams, Mermaid sketches, ER diagrams, class diagrams, Mermaid-only conversion, and PNG export-only requests.
metadata:
  author: "aa15679111150-cloud"
  tags: "flowchart, manufacturing, draw.io"
  language: "en"
  version: "1.9"
---

# Manufacturing and business flowcharts

Start at P for new source material or an external drawing. Start at C to review an existing drawing. For a revision, locate the issue at A and then return to C.

## Core requirements

1. Prefer one canvas for the same main process. Keep the quantities, states, and evidence needed to decide release, waiting, and closure on the main drawing.
2. Place an icon for the actual action to the left of each 01 Action, including Actions inside a 09 System window.
3. Attach every incoming and outgoing Decision connector to one of its four tips.
4. When several items follow the same procedure, give them one entry to their per-item paths.
5. If work needs a fresh check after waiting, return to the actual check before following its result.
6. Inspect the sending tail and the receiving arrowhead of each 59 Electronic information flow in the same editor version.

## P · Understand the process

**Required.** Follow one item, order, or record. Identify the reader, trigger, outcome, and evidence for release. [Scope and planning checks](references/plan.md)

**Complete when** you can identify the role and object at each key step, whether work proceeds per item or batch, what proves completion, and where work goes when a condition is missing. State missing information that changes a route as a specific question.

## D · Draw

**Required.** Choose frames by how work is performed. Draw handoffs, branches, merges, and returns along the main path, and use color to convey business meaning. [Actions and outlines](references/shapes.md) · [Handoffs and layout](references/connections.md) · [Outlines, fills, and line colors](references/style.md)

**Reference as needed.** Use the [icon library guide](references/icons.md) for library numbers, meanings, and icon counts. For cross-system acknowledgments, timeout retries, or duplicate arrivals, read [cross-system acknowledgments and retries](references/receipt-and-retry.md). Use the [editor workflow](references/tool-workflow.md) to create drawings, copy components, export, and preserve the first submission. Use the [five worked examples](references/examples.md) to find comparable cases.

**Complete when** you can deliver the editable source. If long labels, multiple return paths, or System windows crowd the drawing, [test the densest section in the same editor version](references/connections.md#dense-layout-preview). Before the first complete submission, [review the whole rendering and record preflight evidence](references/connections.md#full-drawing-preview). Trace the object selected in P to its outcome. Check the two roles and deliverable at each handoff, where branches rejoin or end, and where rework and rechecking begin. Mark missing source information at the relevant step.

## C · Review

**Required.** Check each item against the source. Trace a normal case and a case missing one prerequisite. Review return paths, line labels, and titles in that order on the first PNG. [Business and visual checks](references/check.md) · [Verification scripts](references/tool-workflow.md#scripts)

**Complete when** the business walkthrough, drawing and preview, and editability each have a result and evidence. Record the first point of difficulty when reading the first drawing. Verify the report's visual-review prompts when the script exits 0.

## A · Revise

**Required.** Preserve the first drawing, save a separate revision, and locate the first box or line that was drawn or read incorrectly. [Revise and retest](references/revise.md)

**Complete when** you have retraced the affected and adjacent paths with the original case and one changed condition. Save and reopen to verify endpoints. Check the source and preview through the original review entry.

# Bundled editor, first-submission preservation, and checks

## From the rules to an editable drawing

1. In a host that supports stdio MCP, use Node.js 24 or later to launch the bundled editor's `软件/接入AI.cjs`. Give it an absolute path. Use `start_session` to obtain the canvas, and `get_drawing_guide` to consult the bundled help as needed.
2. `get_shape_library` describes general draw.io styles by library name. For example, `flowchart` lists 34 basic shapes. The companion editor's Standard Flowchart is a separate custom library. Copy complete groups for the 141/142 start and end markers, a 01 Action and object icon, a double-frame 09 System, or a confirmation note from the [native component sheet](../assets/components/native-groups.drawio). Preserve parent-child relationships and replace the labels with English text. For other business icons, copy from a native diagram in the [five examples](examples.md). Also see the [fixed area background](../assets/components/fixed-region.drawio), [phase title](../assets/components/phase-title.drawio), [left-facing Wait](../assets/components/wait-left.drawio), and [alternative merge](../assets/components/alternative-merge.drawio).
3. Submit a new drawing with `create_new_diagram`. To revise an existing drawing, use `load_diagram` on a copy and then use `edit_diagram`. Preserve the original submitted draft. Use `export_diagram` to save the first complete .drawio and the first PNG with absolute output paths. For a multipage drawing, save the complete source and export each page to PNG separately.
4. Use the same software version to compare the first PNG with its source. Check returns, line labels, and titles in the [first-export review order](check.md#first-export-review). Save the revision separately and retest it with the original case.

## Cell properties

Use `flowchartTitle=stage`, `flowchartTitle=branch`, or `flowchartTitle=note` in the cell style for a custom heading or note. Automatic text overflow checks cover supported right-pointing arrow titles. Preserve the native 58 and 59 connectors, their actual terminals, and their ports. Explicit endpoint spacing affects the coverage of the endpoint check. Use the report to locate and inspect it in the preview.

<a id="scripts"></a>

## Run from the Skill directory

Use the complete extracted companion software distribution, which contains `软件/接入AI.cjs`. Review drawings in this same software version. You need Python 3, Node.js 24 or later, Playwright, and an executable Chromium. The bundled Linux x64 distribution includes Node.js.

Set `DRAWIO_PLAYWRIGHT_MODULE` to the Playwright module and `DRAWIO_CHROMIUM` to the Chromium executable when needed.

```bash
python3 scripts/compare-connections.py "first-draft.xml" "first-drawing.drawio"
node scripts/audit-layout.cjs "first-drawing.drawio" "/path/to/流程图软件交付" --include-titles
```

Layout exit code `0` means the automatic checks found no failures. The report may still include items for visual review. `1` means an automatic check found a problem, and `2` means the check did not complete. Connection-comparison exit code `0` means there are no differences to verify. `1` means the comparison found differences to review, and `2` means the comparison did not complete. Locate issues in the actual export by page and cell ID. Save any revision separately and rerun the checks. Preserve the original draft, first native save, and first PNG.

| Report fields | Meaning |
| --- | --- |
| `hits`, `selfLabelHits` | A different connector crosses a label, or the owning connector crosses its own label, respectively. |
| `nodeHits`, `labelNodeHits` | A connector passes through the visible interior of a business frame, or a label overlaps that frame. Area and swimlane fills are excluded. |
| `arrowEndpointsChecked`, `arrowEndpointHits`, `arrowEndpointUnverified` | Checks the actual arrowhead at a bound receiving terminal. The tolerance is 7 canvas units for a standard arrowhead and 3 for the arrowheads drawn by 58 and 59 connectors. Explicit spacing, free ends, and arrowless annotation lines are skipped. |
| `sourceEndpointsChecked`, `sourceEndpointHits`, `sourceEndpointUnverified` | Checks the bound sending end of a 59 connector. The report identifies the tail, sending frame, and gap. Tolerance is 3 canvas units. Explicit sending spacing and free ends are skipped. |
| `decisionPortsChecked`, `decisionPortHits`, `decisionPortUnverified` | Checks the four visible Decision tips with a tolerance of 1 canvas unit. `off-tip` means the port is away from the tip. `unbound` means the line touches the shape without a binding. |
| `titleHits`, `labelTitleHits` | Checks supported phase titles, explanations, and notes with `--include-titles`. Use `flowchartTitle=stage`, `flowchartTitle=branch`, or `flowchartTitle=note` to identify them in special layouts. |
| `titleTextOverflowHits`, `titleTextOverflowUnverified` | Text overflowing a supported right-pointing arrow title fails automatically. Check unmeasurable titles in the export. |
| `labelRegionBoundaryReviews`, `labelRoundedRegionBoundaryReviews` | Flags labels that cross a straight boundary of a fixed rectangular or rounded area. The report identifies the label, area, and side. Inspect curved sections in the export. |
| `nearbyLineReviews`, `verticalNearbyLineReviews` | Flags electronic information-flow labels that are close to adjacent straight lines. The latter field covers primarily vertical connectors. The report identifies the label, nearby line, direction, and distance. |
| `systemEndpointsMeasured`, `systemEndpointReviews` | Measures visible outline gaps for ordinary arrowed connectors at 09 System windows and 142 End markers (both sending and receiving ends) and flags gaps exceeding 2.5 canvas units for visual review. |
| `collinearOverlapReviews`, `infoFlowCrossingReviews` | Flags unshared collinear overlaps between distinct connectors (gap ≤ 2, overlap ≥ 12 canvas units) and jump-free crossings between 58/59 information flows and other business connectors. |

Rectangular and rounded area crossings, nearby-line notices, system/end endpoint reviews, collinear overlap notices, and information-flow crossing notices support visual review. They do not change the exit code.

The preserved draft for connection comparison must be a complete `<mxfile>` or `<mxGraphModel>`. If the editor guide gives you a cell fragment, complete the graph model before submitting and preserving it. Default zero values for label geometry or point coordinates `x` and `y` may be omitted. The comparison reads the draft and native save from the same pass. It reports terminal objects, specified ports, waypoints, routing styles, label ownership, and label placement. Leave changes for review only when they are normal editor normalization and unrelated to specified elements. Check the actual export for contact with visible outlines and read `nodeHits` to inspect possible lines entering a business frame. Trace the drawing to verify business decisions, destinations after resumption, clearance in double frames, and the exact meaning of phase explanations.

From another workspace, locate [connection comparison](../scripts/compare-connections.py) and [layout audit](../scripts/audit-layout.cjs) relative to the parent directory of this package's SKILL.md. Pass absolute paths to the draft, first drawing, and software root.

If the environment or visible paths are unavailable, record the pages and objects that could not be checked. Inspect them in the same-version export. Trace resumption, authority, and evidence for release against the source material.

# Outlines, fills, and connector colors

<a id="semantic-style"></a>

## Style outlines, fills, and connectors by meaning

### 1. How can readers spot the main path and branches?

Use one light background color across the phases of the main process. Give each independent branch its own light background. Put titles inside their areas and leave space between adjacent areas. Keep ordinary nodes white. Apply color where needed on the canvas and keep one library entry per outline.

**Use the fixed background component.** Copy the [fixed area background](../assets/components/fixed-region.drawio) onto the layer behind the workflow cells. Set its position, width, height, and light fill to fit the area's title and nodes. Keep it fixed, with no label or stroke, and retain the native non-connectable property. When editing XML, preserve `connectable="0"` on the cell so the script can identify it. Bind connector ends to the actual workflow boxes. Zoom in and check that the fill bounds contain the area's content and clear neighboring workflow boxes.

### 2. Which steps need a distinctive outline?

| What the node represents | Outline |
|---|---|
| Ordinary action, event, or business state | Use dark gray-blue `#2B5362`. |
| Work must wait for a condition | Use dark gold `#936900` for 03 Wait. State what is pending inside the box. |
| An exception has occurred and needs manual handling | Use a bold orange outline `#AA4717` when placing the manual response action. State who does what inside the box. Use orange consistently across alarms that require action. Distinguish severity and deadlines in the text. |

### 3. When does a box need a colored fill?

Use white `#FFFFFF` for ordinary steps and states. Use the following fills to emphasize waits or business states that are already in effect.

| What readers need to see | Fill |
|---|---|
| Work pauses here until a condition is met | Use yellow `#FFE69A` for 03 Wait, as in “Wait for approval to lift hold.” |
| The object is currently subject to a restriction | Use ice blue `#CDEFFC` for 15 Business state. State the restriction, as in “Batch on hold. Material issue prohibited.” |
| Which items among several candidates can be used | Use light green `#D9EFD3` for items confirmed usable. State what can be done and include the available quantity when needed. |
| Which items are ruled out and which are pending verification | Use light gray `#DFE2E4` for verified exclusions that need to stay visible, and state the reason. Keep items awaiting verification white and label them “Pending verification.” |

Suppose a material batch has passed inspection and still needs a signature to lift the hold. For process progress, show “Wait for signature” in yellow. For the material's state, keep “Batch on hold. Material issue prohibited” ice blue. Use white after the signature takes effect and the batch returns to its normal state. Use light green when a reader needs to pick this issuable batch from several candidates.

Keep the icons' own green for 141 Start and red for 142 End.

### 4. When should connector colors change?

| How readers use the diagram | Connector color |
|---|---|
| Follow a simple flow or a short connector within an area | Use the default dark gray-blue `#2B5362`. The main path may be slightly heavier. Give equally important parallel connectors the same width. |
| Trace connectors across areas in a complex diagram | **Use a darker color from the source area's palette.** Keep the color consistent from tail to arrowhead. Use the branch color for a return from a branch to the main path. Use the main-path color for the next connector that starts at a main-path node. |
| Locate system interfaces across the diagram | Use dark blue `#2756A0` consistently for 59 Electronic information flow if helpful, and retain the lightning-shaped line. If the diagram primarily supports tracing across areas, use the sending area's color for 59 too. |

Write diagram text in English. Keep system abbreviations, equipment IDs, and business codes as supplied. Put standards and sources that readers need to verify in the legend or source notes.

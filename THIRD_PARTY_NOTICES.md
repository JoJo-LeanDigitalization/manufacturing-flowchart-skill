# Third-Party Notices and Modifications

This repository's original Agent Skills (`skills/flowchart-drawing`, `skills/flowchart-drawing-en`), verification scripts (`scripts/audit-layout.cjs`, `scripts/compare-connections.py`), launcher/setup helpers (`launcher/`), and evaluation documentation (`evals/`) are licensed under the **Apache License 2.0** (see [LICENSE](LICENSE)).

Pre-packaged offline editor bundles distributed via **GitHub Releases** include the following third-party open-source software, with their original copyright notices and license files preserved inside the bundle:

| Component | Version & Upstream | License |
| --- | --- | --- |
| **Next AI Draw.io MCP** | `0.4.15` — [DayuanJiang/next-ai-draw-io](https://github.com/DayuanJiang/next-ai-draw-io) | Apache License 2.0 |
| **draw.io** | `32.0.2` — [jgraph/drawio](https://github.com/jgraph/drawio) | Apache License 2.0 (see graphic restriction below) |
| **Marked** | `17.0.5` — [markedjs/marked](https://github.com/markedjs/marked) | MIT License |

## Additional Terms for draw.io Icon Sets & Stencils

Per upstream `draw.io` (`img/LICENSE`, `shapes/LICENSE`, `stencils/LICENSE`):

> The icon sets and stencil libraries included in this software, and any derivatives thereof (including conversions to other formats, traced reproductions, substantially similar visual representations, or AI-generated images created using these icons as reference or training input), may not be used as software assets in, distributed for use with, or incorporated into Atlassian products or products distributed through the Atlassian marketplace or plugin ecosystem, without explicit written permission.
>
> This restriction does not apply to end-user diagram output (such as exported images or documents) created using this software.

## Summary of Customizations in Release Bundles

Compared with unmodified upstream packages, the Release kit (`manufacturing-flowchart-kit-v1.9-*.zip`) adds:

1. Custom manufacturing flowchart shape library (`普通流程图`), Chinese UI resources, same-number connector highlighting, and local browser canvas preference backup/restore.
2. Same-origin local handbook serving (`帮助.mjs`) exposing the bundled V1.9 Skill via MCP resources (`skill://flowchart-drawing/start`, `rules`, `review`) and editor Help menu.
3. Preservation of explicitly specified anchor ports, waypoints, and label positions during `create_new_diagram`, while retaining automatic routing for unspecified edges.
4. Endpoint rendering adjustment for `58` Manual Information Flow (`mxgraph.lean_mapping.manual_info_flow_edge`) so bound endpoints terminate flush against target shapes while unbound free ends retain visual spacing.
5. Zero-dependency Node.js 24+ three-client setup script (`launcher/setup-ai.cjs`) for Codex, Antigravity, and DSH.

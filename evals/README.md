# V1.9 Evaluation & Verification Evidence

This skill is developed and validated using a four-level harness (L1 structure/links, L2 trigger routing, L3 deterministic geometry & wiring audits, and L4 isolated `pass^3` blind-reading evaluation) rather than ad-hoc prompt tweaking.

## 1. Flush-Edge Native Components (`09 System`, `141 Start`, `142 End`)

In V1.9, the native stencils in `assets/components/native-groups.drawio` were rebuilt with flush outer edges (`0..120×0..74` for `09 System` with `perimeter="0"` 4-way ports; zero internal padding for `141 Start` and `142 End`).

![V1.9 four-side flush endpoint verification](assets/v19-endpoint-test.png)

- **Controlled 4-side test**: `systemEndpointsMeasured = 5`, `systemEndpointReviews = 0` (gap ≤ 2.5 canvas units, zero stroke clipping).
- **Aggregate across 4 isolated new drawings (`PB-914` × 3 + `DS-684` × 1)**: **79 / 79** standard arrows terminating on `09 System` or `142 End` achieved `0` gap warnings.

## 2. Automated Dual-Script Audit Gates

Every diagram is verified against two deterministic scripts shipped inside `skills/*/scripts/`:

1. **`compare-connections.py`** — Compares the frozen first-draft XML against the saved `.drawio` file to detect dropped anchors, shifted waypoints, or reassigned edge labels.
2. **`audit-layout.cjs`** — Renders every page in headless Chromium against the exact companion draw.io engine and inspects 18 geometric invariants:
   - Blocking failures (exit code `1`): edge-over-label (`hits`, `selfLabelHits`), edge-through-node (`nodeHits`), label-over-node (`labelNodeHits`), arrow tip offset (`arrowEndpointHits`), `59` electronic flow tail gap (`sourceEndpointHits`), decision tip binding (`decisionPortHits`), title collisions & right-arrow text overflow (`titleHits`, `labelTitleHits`, `titleTextOverflowHits`).
   - Non-blocking visual review prompts (exit code `0` with coordinates): region boundary label crossings, nearby lines, `systemEndpointReviews` (> 2.5 units), `collinearOverlapReviews`, and `infoFlowCrossingReviews`.

### Regression Baseline (Official Worked Examples)

All **10 official examples** (5 Chinese + 5 English, **183 edges** per language) pass `audit-layout.cjs --include-titles` with exit code **`0`** and **0 blocking errors**.

## 3. L4 Isolated `pass^3` & Blind-Reading Results

To validate first-shot reliability without author hints, V1.9 ran isolated fresh-context agents on unseen manufacturing briefs:

| Test Case | Scenario Coverage | Progressive Disclosure | Dual-Script (18 Checks) | Real Edit-Reopen Roundtrip | Anonymous Blind PNG Reading |
| --- | --- | --- | --- | --- | --- |
| **`PB-914` Trial 1 (`A-89`)** | Per-item handling, dual-sign quarantine, AQ↔LS API 4-field exchange, receipt correction keeping original 10-min timer, timeout resend, 3-way duplicate arrival | Loaded `receipt-and-retry.md` on demand | **0 / 18** (44 edges, 26 flush endpoints) | **Pass** | **Pass** |
| **`PB-914` Trial 2 (`A-17`)** | Same unseen brief (independent run 2) | Loaded `receipt-and-retry.md` on demand | **0 / 18** (44 edges, 24 flush endpoints) | **Pass** | **Pass** *(verified 1:1 crops)* |
| **`PB-914` Trial 3 (`A-62`)** | Same unseen brief (independent run 3) | Loaded `receipt-and-retry.md` on demand | **0 / 18** (46 edges, 28 flush endpoints; script caught 3 draft title overlaps pre-seal) | **Pass** | **Pass** *(verified 1:1 crops)* |
| **`DS-684` Control (`A-34`)** | Plain shop-floor inspection & handoff without software interfaces | **Skipped** `receipt-and-retry.md` automatically | **0 / 18** (18 edges, 1 flush endpoint) | **Pass** | **Pass** *(verified 1:1 crops)* |

- **L4 `pass^3` rate**: **3 / 3 (100%)** on complex cross-system manufacturing brief `PB-914`, plus **1 / 1** on plain control `DS-684`.
- **1:1 Original-Pixel Crop Rule**: On ultra-large full-canvas PNGs (30M+ pixels, e.g. `4340×3380`–`5008×6850`), vision-model full-page downscaling can create phantom visual defects (apparent missing 6 px arrowheads or hair-line gaps). Any suspected visual defect on a large PNG is verified on an anonymous **1:1 original-pixel crop** before scoring.

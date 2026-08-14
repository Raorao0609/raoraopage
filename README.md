# Flower Lab v5

English-only static prototype for Raorao's personal site.

## v5 refinements
- Restored the more editorial v3-style large hero and collection titles.
- Layer Stack now has clear one-step up/down controls for precise layer ordering.
- Overlapping assets use actual DOM hit-testing, making dense selections more precise.
- Clicking the dimmed area outside a card closes the card modal; Escape also closes modals.
- Finished cards continue to use a direct snapshot of the arrangement data without beautifying or re-layout.

## Publish
Keep `index.html`, `styles.css`, `app.js`, and `assets/` in the repository root.


## v5.1 fixes
- Layer stack uses #1 as the visual top layer and working one-step up/down controls.
- LAB KEY modal opens reliably.
- Cards close by clicking the backdrop, the close button, or Escape.
- Cards can be downloaded as PNG and PDF while preserving the rendered card appearance.


v5.4 exact arrangement snapshot rendering: cards and downloads use the same saved workbench coordinate system, preserving positions, scale, rotation, flips, aspect ratio, and layer order.

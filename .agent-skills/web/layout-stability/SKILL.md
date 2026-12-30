---
name: layout-stability
description: Prevent cumulative layout shift during navigation, scrolling, overlays, loading, and responsive changes. Use for global CSS, pages with variable content, and modal scroll locking.
---

# Layout Stability Standards

Reserve changing space deliberately and verify both LTR and RTL viewports.

## Rules
- Use `scrollbar-gutter: stable` or a tested fallback when appropriate.
- Reserve dimensions for images, async content, and controls before content arrives.
- Prevent modal scroll locking from shifting the underlying page.
- Avoid layout changes caused only by focus, validation, hover, or font loading.
- Measure CLS and test short pages, long pages, overlays, zoom, and mobile widths.
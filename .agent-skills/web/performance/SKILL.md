---
name: performance
description: Measure and improve application loading, rendering, network, and runtime performance with Core Web Vitals budgets and failure policy. Use for slow pages, large tables, bundle growth, new routes, interactive UI changes, or production optimization.
---

# Performance Standards

Measure before optimizing and define a user-visible budget in the project profile. Treat the budgets below as the default when the project has not declared stricter values.

## Core Web Vitals budgets

Evaluate LCP, INP, and CLS at the 75th percentile, segmented by device and connection when data allows. Use these targets unless an approved product or project profile specifies stricter limits:

| Metric | Good / pass | Needs improvement | Poor / fail |
|---|---:|---:|---:|
| LCP (Largest Contentful Paint) | ≤ 2.5 s | > 2.5–4.0 s | > 4.0 s |
| INP (Interaction to Next Paint) | ≤ 200 ms | > 200–500 ms | > 500 ms |
| CLS (Cumulative Layout Shift) | ≤ 0.10 | > 0.10–0.25 | > 0.25 |

Use the same route, viewport, data state, and throttling profile when comparing lab runs. Do not average away slow outliers or substitute First Contentful Paint for LCP, Total Blocking Time for INP, or an arbitrary layout count for CLS.

## Activation conditions

Activate this skill when any of the following is true:

- Creating or materially changing a route, page shell, above-the-fold content, loading state, image, font, or CSS/JavaScript entry point.
- Adding interactive work such as search, filtering, sorting, large tables, charts, drag-and-drop, or frequent state updates.
- Changing data fetching, caching, hydration, code splitting, rendering strategy, or third-party scripts.
- Increasing bundle size, observing a slow page, investigating a production alert, or performing a release performance check.
- A BDD acceptance criterion or product requirement explicitly includes a performance target.

Do not activate it for documentation-only, copy-only, or behavior-preserving changes unless the change can affect layout, loading, or runtime execution.

## Measurement workflow

1. Record the route, device class, viewport, network/CPU profile, data state, build mode, and measurement source.
2. Establish a baseline before changing code. Prefer field/RUM data for release health and lab data for diagnosis and regression detection.
3. Measure LCP, INP, and CLS after the change. Run at least three comparable lab samples and report variability; use 75th-percentile field data when available.
4. Attribute the regression before optimizing: identify the LCP element, the long interaction task, or the layout-shifting element and its cause.
5. Apply the smallest safe fix, then remeasure. Preserve accessibility, correctness, responsiveness, and data integrity.
6. Record the result, budget status, environment, and any accepted exception in the task or release record.

## Lab versus field evidence

Use lab measurements for deterministic CI checks, local diagnosis, and pull-request comparisons. Use real-user measurements (RUM) for release decisions because device mix, network quality, cache state, and user interaction patterns affect Core Web Vitals. Do not mark a release healthy from lab data alone when reliable field data shows a poor 75th percentile.

## Failure policy

- **Fail the performance check** when any applicable metric is in the Poor range, when a declared budget is exceeded materially, or when a change introduces a statistically credible regression beyond the declared budget.
- **Block release by default** for a new or worsened Poor result on a critical route, or for a repeated failure across two comparable runs. Require an owner, root-cause note, mitigation, and remeasurement before release.
- **Warn but do not block** for Needs Improvement when no Poor result is present and the regression is within the project's documented tolerance. Create follow-up work with a due point.
- **Do not waive silently.** An exception must state the route, metric, measured value, reason, affected users, owner, expiry/review date, and mitigation plan. Security, accessibility, or data-integrity regressions cannot be waived as a performance tradeoff.
- **Handle noisy measurements explicitly.** Rerun with the same profile; do not retry indefinitely. If the result remains inconclusive, report it as unverified rather than passing it.

For a performance failure, stop unrelated refactoring, preserve the failing measurement, and fix the smallest identified cause. If the change is user-visible, express the budget as a BDD acceptance scenario; use TDD for the deterministic loading, rendering, or interaction behavior that can be tested below the browser level.

## Review areas

- Initial JavaScript, CSS, image, and font payloads.
- Route-level code splitting and lazy loading.
- Unnecessary renders, expensive selectors, and repeated requests.
- Pagination or virtualization for large collections and tables.
- Request cancellation, caching, retries, and connection reuse.
- Core Web Vitals and real-user measurements where available.

Do not trade accessibility, correctness, or data integrity for an unmeasured micro-optimization.

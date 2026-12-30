---
name: visual-regression
description: Detect unintended visual changes in web interfaces with stable screenshot comparisons. Use for important UI changes, design-system updates, or explicit visual QA requests.
---

# Visual Regression Testing

Activate only when the task changes a visual surface or requests visual QA. Reuse the project's existing Playwright setup; do not add a new test framework or browser configuration if one already exists.

Capture deterministic screenshots at agreed routes and viewports. Mask timestamps, random data, animations, remote content, and user-specific values. Compare only stable regions, review intentional baseline changes, and keep baselines versioned beside the existing test suite. Include representative RTL/LTR and responsive viewports when enabled. Never approve a changed baseline automatically without recording why the change is expected.

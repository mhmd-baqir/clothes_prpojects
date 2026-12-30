---
name: playwright-e2e-testing
description: Design, run, and debug Playwright browser tests. Use only when the task requests browser testing, changes an interactive user journey, or the project already uses Playwright.
---

# Playwright Testing

Activate this skill only for browser tests or interactive flows. First inspect the project package manifest and existing test configuration. Do not install Playwright or browser binaries for unrelated tasks. Install only missing tools required by the requested test and only when environment policy permits it.

Prefer resilient user-facing locators, web-first assertions, deterministic fixtures, isolated test data, and no arbitrary sleeps. Run the smallest targeted test first, then the relevant suite. Capture concise failure output; do not paste full DOM dumps or screenshots unless they are necessary to diagnose the failure.

Add tests for the behavior changed, including success, validation, error, keyboard, responsive, and accessibility states when applicable. Limit autonomous repair to `agent.maxRepairAttempts`; after repeated failure, stop, report the root failure, and ask before broad refactoring. Never assume project-specific colors, fonts, portals, thresholds, or field rules unless the active profile or design system defines them.

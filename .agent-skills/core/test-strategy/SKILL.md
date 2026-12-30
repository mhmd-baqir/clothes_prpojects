---
name: test-strategy
description: Select and implement a balanced unit, component, integration, contract, and end-to-end test strategy. Use for new features, regressions, and test-suite design.
---

# Test Strategy

Choose the lowest test level that proves the behavior and reserve E2E tests for critical user journeys.

## Coverage model
- Unit: deterministic business rules and utilities.
- Component: rendering, interaction, accessibility, and state transitions.
- Integration: persistence, services, queues, and external boundaries with controlled fixtures.
- Contract: request/response compatibility and error shapes.
- E2E: authentication, critical workflows, and cross-page behavior.

Tests must be deterministic, isolated, readable, and independent of arbitrary sleeps. Every bug fix adds a regression test at the most appropriate level.
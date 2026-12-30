---
name: done-criteria
description: Apply a consistent definition of done to implementation tasks, reviews, and agent handoffs. Use before declaring work complete.
---

# Definition of Done

A task is complete only when scope and assumptions are clear, the appropriate code or artifact is implemented, existing behavior is preserved, runtime boundaries are validated on the backend, relevant frontend feedback is covered without treating it as a trust boundary, relevant tests and quality checks pass, accessibility and responsive behavior are reviewed, documentation and project-map changes are applied, and remaining risks are stated.

For forms, API mutations, business rules, permissions, and MVP-to-production transitions, also verify that every applicable frontend validation has backend enforcement, a stable error contract, and a bypass test that does not use the frontend. Fail completion for frontend-only required, security, integrity, or authorization checks unless an explicit, time-bounded exception is recorded.

Do not claim tests passed without running them. Distinguish verified results from unverified recommendations. For failed checks, report the smallest actionable failure and the next repair step.

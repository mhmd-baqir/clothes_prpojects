---
name: skill-routing
description: Select the smallest relevant set of skills for a task before loading detailed instructions. Use at the start of every non-trivial agent task.
---

# Selective Skill Routing

Read the profile activation policy, classify the task, and load only the smallest set of skills that can change the implementation. Prefer one primary skill plus at most four supporting skills unless a documented reason requires more.

Typical routing: UI work uses design-system and accessibility; API work uses api-contracts and security; data work uses database-migrations; tests use the relevant test skill; project creation uses requirements-analysis, project-initialization, profile-validation, and architecture-decisions; MVP transition uses mvp-freeze.

For every repository-based task, activate `codebase-indexing-sqlite` at the project-root level before locating or changing code. Keep its index synchronized through MVP or simulation, frontend, backend, tests, release, incidents, refactors, and maintenance. It is a discovery and navigation aid, not a substitute for source verification or tests.

For project creation or initialization, activate `project-initialization` and require its project-shape and technology-selection gate before creating directories. Do not infer a platform or framework from vague wording when the request/profile has not selected one.

Behavior and implementation routing:

- Use `behavior-driven-development` for user-visible features, CRUD journeys, forms, permissions, or cross-layer behavior. Link each Given/When/Then scenario to the SDD requirement and acceptance criterion.
- Use `test-driven-development` for new or changed behavior, APIs, services, and bug fixes. Apply Red → Green → Refactor conditionally by task type and link tests back to the requirement or scenario.
- Use both for a substantial behavior change when BDD defines the shared acceptance behavior and TDD implements it. Keep `spec-driven-development` as the scope and approval authority; do not let scenarios or tests silently change approved scope.
- For regressions, prefer `test-driven-development` with a permanent failing-then-passing regression test; add BDD only when the defect is a stakeholder-visible behavior or acceptance gap.
- Use `validation` for forms, user input, API boundaries, CRUD mutations, persistence, permissions, and the MVP-to-production transition. Treat frontend checks as feedback only; require backend enforcement and bypass tests before trusting the rule.
- Do not activate either skill for documentation-only, formatting-only, or behavior-preserving mechanical changes.

Skip unrelated skills such as uploads, sessions, database, Playwright, or MVP when the task does not touch them. Record active skills only for substantial tasks. Do not load a skill body solely because its metadata keyword matches; confirm the task scope first.

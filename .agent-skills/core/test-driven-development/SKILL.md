---
name: test-driven-development
description: Apply test-driven development with a conditional Red → Green → Refactor loop. Use for business logic, APIs, services, bug fixes, regressions, and any implementation where executable tests should guide the change; integrate with SDD acceptance criteria and the project's test strategy.
---

# Test-Driven Development

Use TDD to turn an approved behavior or requirement into a small, executable feedback loop. Do not use TDD to replace SDD: SDD defines scope and acceptance criteria; TDD proves the selected behavior at code level.

## Activation and routing

Activate this skill when the task creates or changes behavior, exposes an API, changes a service boundary, or fixes a defect. Route only the smallest relevant supporting skills:

- `spec-driven-development` for a new project or substantial feature, subject to its project-start gate.
- `test-strategy` to choose the lowest test level that proves the behavior.
- `api-contracts` for request/response or compatibility changes.
- `security` when the behavior crosses an auth, permission, secret, or trust boundary.

For pure formatting, documentation, or mechanical refactors with no behavior change, do not force TDD; run the applicable existing checks instead. For a bug fix, always add a regression test before or with the fix.

## Core loop

1. **Select one behavior.** Derive it from an approved SDD requirement, acceptance criterion, bug report, or API contract. State the expected outcome and the test level.
2. **Red.** Add the smallest deterministic test that expresses the behavior and run it. Confirm that it fails for the intended reason, not because of setup or syntax errors.
3. **Green.** Implement the smallest production change that makes the test pass. Avoid speculative abstractions and unrelated cleanup.
4. **Refactor.** Improve names, duplication, boundaries, and design while keeping the test suite green. Do not change observable behavior in this phase.
5. **Repeat.** Add the next behavior only after the current loop is green.
6. **Verify.** Run the relevant focused checks, then the project's required checks when the change is substantial. Map tests back to requirement or acceptance-criterion IDs.

## Conditional workflows

### Business logic

Prefer unit tests for pure rules, edge cases, invalid inputs, and invariants. Start with the simplest failing example, then add boundary and property cases only when they protect an accepted rule. Keep time, randomness, and I/O behind injectable boundaries.

### APIs and contracts

Start from the approved request/response contract. Use contract or integration tests for status codes, validation, auth failures, error shapes, serialization, idempotency, and backward compatibility. Keep external dependencies controlled with fixtures or test doubles; do not make live calls in the Red loop.

### Services and integrations

Test orchestration separately from adapters. Use unit tests for branching and retry decisions, integration tests for persistence/queues/external boundaries, and contract tests for provider compatibility. Make retries, timeouts, and failure states deterministic.

### Bug fixes and regressions

Reproduce the defect with a focused failing test before changing production code whenever practical. If reproduction is unsafe or impossible, document why and encode the nearest observable invariant. Fix the smallest cause, keep the regression test permanently, and check adjacent failure modes without broad refactoring.

## Quality gates

A loop is complete only when the test failed for the intended reason, passed after the minimal change, remained green after refactoring, and is deterministic and isolated. Do not delete or weaken a test merely to obtain green. Report unverified criteria, deferred coverage, and any test-level tradeoff.

## SDD traceability

When SDD is active, preserve the chain `requirement → acceptance criterion → test → implementation`. Update the specification when an approved behavior changes; do not silently turn a test result into a scope change. For small tasks where SDD remains in conversation, record the same mapping in the task notes.

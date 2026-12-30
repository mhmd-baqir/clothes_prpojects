---
name: behavior-driven-development
description: Translate SDD requirements into executable behavior specifications using Given/When/Then, explicit actors, outcomes, and acceptance criteria. Use for user features, CRUD flows, forms, permissions, and cross-layer behavior that must be shared by product, design, development, and QA.
---

# Behavior-Driven Development

Use BDD to describe behavior in stakeholder language before implementation. BDD complements SDD: SDD establishes scope, requirements, risks, and acceptance criteria; BDD makes selected criteria concrete, observable, and executable.

## Activation and routing

Activate this skill when a task involves a user-visible feature, a CRUD journey, a form or validation flow, roles/permissions, or multiple layers that must agree on behavior. Load only the supporting skills that can change the implementation:

- `spec-driven-development` for the SDD gate and requirement traceability.
- `test-strategy` to map scenarios to unit, component, integration, contract, or E2E tests.
- `test-driven-development` when implementing scenario steps with a Red → Green → Refactor loop.
- `api-contracts` for scenarios that assert HTTP or data contracts.
- `security` for authorization, authentication, or sensitive data scenarios.

Do not force BDD for internal refactors or isolated algorithms unless the behavior is stakeholder-relevant or a regression needs a business-readable scenario.

## Scenario workflow

1. **Identify the actor and capability.** State who needs the behavior, what they want, and why.
2. **Link to SDD.** Attach the scenario to a requirement and acceptance-criterion ID when available. Preserve scope, out-of-scope items, permissions, and risks from the SDD.
3. **Write one observable scenario.** Use exactly one meaningful outcome per scenario:
   - `Given` the relevant preconditions, actor, data, and permission state.
   - `When` the actor performs one action or event.
   - `Then` the observable result, state transition, response, or error is asserted.
   Use additional `And` lines only to clarify the same setup or outcome.
4. **Cover the decision table.** Add scenarios for success, validation failure, empty/loading/error states, unauthorized/forbidden access, duplicate or conflict cases, and boundary values when they are relevant.
5. **Automate at the right level.** Keep the scenario wording stable while mapping steps to the lowest test level that proves the behavior. Avoid duplicating every scenario as E2E.
6. **Review and verify.** Have the scenario serve as a shared acceptance example, then run the focused test and the required project checks.

## Required scenario shape

```gherkin
Feature: <capability>
  Scenario: <observable outcome>
    Given <precondition and actor context>
    When <single user/system action>
    Then <observable result>
```

Avoid implementation details in `Given/When/Then` such as class names, selectors, database tables, or internal helper calls. Put those details in test glue or fixtures. Use concrete data and explicit outcomes; avoid vague words such as “works” or “properly.”

## Conditional workflows

### User features

Describe the primary happy path first, then rejection, empty, loading, error, and recovery paths. Include accessibility and localization expectations when the behavior is user-facing. Connect critical journeys to component or E2E coverage only when cross-page behavior warrants it.

### CRUD flows

Cover create, read/list, update, and delete separately. For each operation specify visibility, validation, persistence, optimistic or confirmed state, cancellation, duplicate/conflict handling, and failure recovery. Link API scenarios to `api-contracts` and persistence scenarios to integration tests.

### Forms

Specify initial state, required fields, field-level validation, submission state, server errors, preservation of valid input, success feedback, reset/cancel behavior, keyboard/accessibility behavior, and localized text where applicable. Test user-observable semantics rather than CSS or selector details.

### Permissions and security

Write scenarios for each relevant role and resource state: allowed, unauthenticated, authenticated-but-forbidden, missing resource, and sensitive-data redaction. Never use BDD scenarios to justify weakening authorization. Pair with security review and contract/integration tests at the trust boundary.

## Acceptance and traceability

A scenario is acceptable when its preconditions are reproducible, its action is unambiguous, its outcome is observable, and its failure would identify a meaningful product defect. Maintain `requirement → acceptance criterion → scenario → automated test → implementation` traceability. If the scenario reveals an ambiguity or scope change, return to SDD for clarification or approval instead of silently editing code.

## Collaboration rules

Prefer a small set of high-value scenarios over a duplicate test catalog. Keep scenario names stable, make examples readable to non-engineers, and record uncovered risks or deferred automation. When implementation starts, hand each scenario to TDD so the first executable example is Red before production code is changed.

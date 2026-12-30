---
name: validation
description: Enforce defense-in-depth validation across dashboard, mobile, and Supabase, with backend authority, shared rules, and a mandatory confidence gate before moving from frozen MVP simulations into production implementation. Use for forms, user input, APIs, business rules, persistence, permissions, and MVP-to-production transitions.
---

# Validation Standards

Treat frontend validation as early user feedback and backend validation as the authoritative trust boundary. Never rely on frontend-only validation for required fields, data integrity, business rules, authorization, or persistence.

## Mandatory rule

Every validation rule that affects accepted data, business behavior, security, or permissions must be enforced on the backend at the boundary where untrusted input enters the system. The frontend may mirror the rule for fast feedback, but it is not a security or correctness control.

For example, if `username` is required:

- Frontend: mark the field required, show an immediate localized error, and avoid an unnecessary submit.
- Backend: reject a missing or invalid `username` even when the request bypasses the frontend.
- Contract: return a stable validation error that the frontend can map back to the field.
- Tests: cover frontend feedback, backend rejection, and the integration mapping.

## Activation and routing

Activate this skill for forms, user input, API endpoints, CRUD mutations, imports, persistence, authentication, authorization, schema changes, or the end of an MVP phase. Apply it across dashboard, mobile, and Supabase. Pair it as needed with:

- `spec-driven-development` for approved requirements and acceptance criteria.
- `behavior-driven-development` for user-visible validation scenarios.
- `test-driven-development` for rule and regression tests.
- `api-contracts` for request, response, and stable error schemas.
- `security` for trust boundaries, authorization, normalization, and sensitive data.
- `mvp-freeze` and `project-initialization` at the MVP-to-production transition.

Do not treat HTML attributes, client-side schemas, disabled buttons, hidden controls, or TypeScript types as backend validation.

## Validation layers

Implement and verify the applicable layers in this order:

1. **Domain rules:** requiredness, type, format, length, ranges, normalization, uniqueness, state transitions, and invariants.
2. **Frontend feedback:** mirror safe deterministic rules for immediate feedback, preserve valid input, show field-level and form-level errors, and support keyboard, accessibility, RTL/LTR, and localization requirements.
3. **Transport boundary:** validate and normalize every request at the backend boundary; reject malformed, missing, or unexpected data with stable error codes and field paths.
4. **Authorization:** validate authentication, role, resource ownership, and permitted operation on the backend for every protected action.
5. **Persistence:** enforce database constraints and transactional checks for uniqueness, relationships, required values, and concurrent conflicts. Do not rely on a prior UI or API check.
6. **Response boundary:** validate data returned from external services before using it and prevent internal validation details or secrets from reaching clients.

Keep shared schemas or rule definitions single-sourced when the stack supports safe sharing, but retain backend enforcement even if the shared code is unavailable to the client.

## Error contract

Use a stable machine-readable error shape, for example:

```json
{
  "code": "VALIDATION_ERROR",
  "fields": {
    "username": "REQUIRED"
  },
  "message": "One or more fields are invalid"
}
```

Keep user-facing messages localized at the presentation layer. Do not expose database errors, stack traces, authorization internals, or sensitive values. Distinguish validation failure, authentication failure, authorization failure, not-found, conflict, and upstream failure.

## No fake notifications

Do not display a production success, failure, deletion, save, or submission notification unless it is backed by the actual operation result. A button click, local state change, optimistic update, timeout assumption, or mocked MVP handler is not proof of success.

- Show a pending state while the request is in flight.
- Show success only after the backend returns the expected successful response or a trusted event confirms completion.
- Show failure only for an actual validation error, authorization rejection, conflict, timeout, network failure, or other known failed outcome.
- On an optimistic update, reconcile with the server response and roll back the visible change plus show a failure notification when the server rejects it.
- Keep MVP simulation notifications explicitly marked as simulated and do not copy them into production frontend or backend behavior.
- Test that save, create, update, and delete notifications do not appear on request failure, timeout, malformed response, or an unsubmitted form.

## MVP confidence gate

Do not start production implementation in `dashboard/`, `mobile/`, or `supabase/` merely because the MVP simulations look complete. Before the transition from `MVP/`, complete all applicable checks:

1. Freeze and archive the MVP using the configured freeze workflow; record checksum, file count, and timestamp.
2. Inventory every input, form, mutation, API boundary, business rule, permission, and persistence constraint represented by the MVP.
3. Create a validation matrix with columns for rule/field, frontend feedback, backend enforcement, error contract, persistence constraint, and tests.
4. Reject the transition if any applicable rule is frontend-only, if backend enforcement is missing, or if the error cannot be mapped back to the user-facing field or form.
5. Verify bypass cases by sending invalid requests without the frontend and confirm that the backend rejects them safely.
6. Run focused validation, contract, security, integration, and relevant UI tests; record verified, failed, and unverified items.
7. Approve the transition only when all required rows are covered or an explicit documented exception names an owner, risk, mitigation, and expiry.

The frozen MVP remains unchanged. Update the validation matrix and production contracts rather than patching the MVP to hide a missing rule.

## Test requirements

For each important rule, cover at minimum:

- Valid input is accepted at the intended layer.
- Missing, malformed, boundary, and normalized input is handled correctly.
- A direct backend request without the frontend is rejected when invalid.
- Unauthorized and forbidden requests are rejected independently of UI visibility.
- Persistence constraints handle duplicates and concurrent conflicts.
- Backend errors map to the correct field or form without losing valid user input.

Use BDD for acceptance scenarios such as `Given a required username field, When the client submits no username, Then the UI shows an error and the API rejects the request`. Use TDD to implement the backend rule first or alongside the frontend mirror, then verify the integration contract.

## Failure policy

Fail the task or MVP transition when a required or security-sensitive rule exists only on the frontend, when the backend accepts invalid input, when a protected mutation lacks server-side authorization, or when validation errors are unstable or unmappable. Do not waive these failures silently. Any exception must be explicit, risk-assessed, time-bounded, and recorded before implementation proceeds.

Before declaring completion, report the validation matrix status, bypass-test result, persistence/authorization checks, and any unverified or deferred coverage.

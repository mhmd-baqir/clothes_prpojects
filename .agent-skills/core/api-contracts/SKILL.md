---
name: api-contracts
description: Design, validate, version, and test API contracts between clients, services, and external integrations. Use for endpoint work, schema changes, and integration debugging.
---

# API Contract Standards

Treat every external boundary as untrusted and explicitly define request, response, error, and authorization contracts.

## Workflow
1. Define schemas for inputs, outputs, pagination, errors, and nullable fields.
2. Validate at runtime at the boundary and return stable, documented errors.
3. Keep transport models separate from internal domain models.
4. Version breaking changes and preserve backward compatibility where required.
5. Add contract tests for success, validation failure, authorization failure, and upstream failure.
6. Document rate limits, idempotency, retries, timeouts, and correlation IDs.
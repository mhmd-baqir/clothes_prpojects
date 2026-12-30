---
name: security
description: Apply secure-by-default practices to application code, APIs, authentication, storage, and deployment. Use for security reviews, new integrations, and sensitive data flows.
---

# Security Standards

Threat-model the feature before implementation and keep authorization enforced on the server or trusted service boundary.

## Required checks
- Keep secrets out of source control, logs, client bundles, and error messages.
- Validate and normalize all external input; use parameterized queries and allowlists.
- Enforce authentication, authorization, tenant boundaries, and least privilege.
- Protect sessions, cookies, CSRF-sensitive actions, uploads, redirects, and webhooks.
- Apply rate limits and abuse controls to public or expensive operations.
- Return safe user-facing errors while retaining a traceable internal event ID.
- Add a regression test for every fixed security defect.
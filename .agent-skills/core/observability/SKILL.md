---
name: observability
description: Add actionable logs, metrics, traces, and health signals to applications and integrations. Use when diagnosing failures or shipping production-facing behavior.
---

# Observability Standards

Instrument behavior so failures can be detected, correlated, and explained without exposing sensitive data.

## Required signals
- Structured logs with severity, operation, duration, and correlation ID.
- Metrics for availability, latency, throughput, error rate, retries, and resource saturation.
- Distributed trace context across service and external API boundaries when available.
- Health and readiness checks that distinguish dependency failure from process failure.
- Redaction of secrets, tokens, personal data, and full request bodies.
- User-facing errors remain clear and non-technical; internal details remain in diagnostics.
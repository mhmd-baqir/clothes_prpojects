---
name: code-architecture-standards
description: Apply general code architecture, type safety, validation, fault isolation, file-size, documentation, and commit standards across any software project.
---

# Code Architecture & Engineering Standards

Read the active project profile before applying configurable quality rules.

## Core rules
- Keep source files within `quality.maxFileLines`; the generic default is 300 lines. Split modules before they become difficult to review.
- Use strict typing and meaningful English names. Avoid `any` unless an explicit boundary adapter requires it.
- Validate all external data at runtime with the ecosystem's schema or model validation tool.
- Separate domain types, services, state, UI components, pages, and infrastructure according to the project's architecture.
- Isolate failures with local error boundaries or defensive service fallbacks so one feature cannot white-screen unrelated features.
- Preserve existing behavior and do not delete functionality without explicit authorization.
- Keep documentation, timestamps, and configuration synchronized with meaningful changes.
- Use atomic Conventional Commits: `type(scope): imperative summary`.
- Run the configured formatter, linter, type checker, tests, and line-limit checks after substantial changes.

## Integrations and security
Keep external integrations behind dedicated adapters, validate requests and responses at their boundaries, apply least privilege, and never expose secrets or sensitive data in client code or logs.

## Refactoring
Prefer small, reversible changes with tests. Keep compatibility during migrations through adapters or archived legacy code only when the repository's migration plan requires it.

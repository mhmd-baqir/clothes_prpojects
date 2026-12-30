---
name: security-audit
description: Run targeted automated security checks for dependencies, secrets, unsafe patterns, and configuration. Use for security-sensitive changes, releases, or explicit security review.
---

# Automated Security Audit

Run `node scripts/security-audit.mjs` only when the project has a manifest or the task requests a security check. Use the detected package manager and lockfile. Report audit failures without silently upgrading dependencies. Scan tracked source and configuration for likely secrets while excluding build outputs, dependency folders, and test placeholders. Treat findings as candidates requiring review, not proof of safety.

Never print secret values. Redact matches, return file and line context only, and recommend rotation when a credential may have been exposed. Add a regression test or control for confirmed findings.

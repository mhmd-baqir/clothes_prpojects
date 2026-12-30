---
name: dependency-and-secret-management
description: Keep dependencies reproducible and secrets protected across local development, CI, and deployment. Use when adding packages, changing lockfiles, or configuring environments.
---

# Dependency and Secret Management

Use the detected package manager and lockfile. Review package provenance, license, maintenance, vulnerability status, and transitive impact before adding dependencies. Do not install global packages or silently upgrade unrelated packages.

Keep secrets in environment or secret-manager storage, provide only safe example variables, redact logs, and verify that secrets are absent from Git history and client bundles. Rotate compromised credentials and document required configuration without recording secret values.

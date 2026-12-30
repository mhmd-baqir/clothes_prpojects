---
name: ci-cd
description: Define reliable continuous integration, delivery, release, and rollback workflows. Use for repository automation, pull-request checks, releases, and deployment changes.
---

# CI/CD Standards

Use a reproducible pipeline that fails early and produces traceable artifacts.

## Pipeline order
1. Install from the lockfile.
2. Format and lint.
3. Type-check or compile.
4. Run unit and integration tests.
5. Run targeted E2E and security checks.
6. Build and validate the artifact.
7. Publish only from a protected, reviewed branch or release process.

Pin tool versions where practical, cache safely, publish test reports, and document rollback steps. Keep secrets in the CI secret store.
---
name: change-impact-management
description: Assess change blast radius, dependencies, compatibility, secrets, migrations, and rollback before implementation. Use for cross-cutting or high-risk changes.
---

# Change Impact Management

Before a cross-cutting change, identify affected modules, public contracts, data migrations, permissions, tests, deployment configuration, documentation, and rollback. Prefer isolated changes and add regression coverage. Never expose secrets in code, logs, fixtures, or examples. Update lockfiles deliberately and preserve reproducible builds.

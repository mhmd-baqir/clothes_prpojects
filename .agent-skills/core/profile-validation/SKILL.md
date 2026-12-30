---
name: profile-validation
description: Validate project-profile.yaml structure, types, compatible settings, and required workflow fields. Use during initialization and after profile changes.
---

# Project Profile Validation

Run `node scripts/validate-project-profile.mjs` before relying on profile settings. Reject missing required sections, invalid directory order, incompatible MVP settings, non-positive line limits, and archive paths outside `docs/` unless an explicit exception is configured.

A valid profile must define project identity, languages, stack, project structure, MVP policy, environment, project map, and quality limits. Keep profile defaults generic and place domain-specific changes in a separate profile or explicit exception.

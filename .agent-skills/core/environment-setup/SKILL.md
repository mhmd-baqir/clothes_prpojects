---
name: environment-setup
description: Prepare a project's development environment safely and repeatably. Use when opening a repository, installing dependencies, or validating local tooling.
---

# Environment Setup

Read the project profile before changing the environment.

## Rules
- Detect the package manager and project type from repository manifests.
- Install only missing dependencies and use the lockfile when available.
- Run the configured setup command when `environment.autoInstallDependencies` is true, but only for tools required by the current task or initial project setup.
- Never overwrite lockfiles or change dependency versions without a reason.
- Verify required runtimes, browsers, CLIs, and environment variables before execution.
- Keep setup idempotent and report every change.
- Never install dependencies or browser binaries for an unrelated read-only, documentation, or isolated styling task.
- Do not install global packages unless the project explicitly requires them.

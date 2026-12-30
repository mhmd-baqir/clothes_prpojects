---
name: spec-driven-development
description: Run a specification-first workflow for new projects and substantial features. At the beginning of every project, ask whether SDD should be used, present fast and detailed options, and wait for the user's answer before creating project files or folders.
---

# Spec-Driven Development

## Mandatory project-start gate

At the beginning of every new project, before creating folders, files, MVP code, frontend code, backend code, or documentation artifacts, ask the user whether to use Spec-Driven Development. Wait for an explicit answer before continuing. Do not infer approval from silence.

Present these choices:

1. **Full SDD**: requirements, scope, acceptance criteria, UI/data states, contracts, risks, test plan, and approval before implementation.
2. **Fast SDD**: a short specification with goal, scope, assumptions, acceptance criteria, and key risks; suitable for small projects.
3. **SDD for selected features**: use specifications only for high-risk or substantial features.
4. **No SDD**: proceed with the normal workflow and record the explicit opt-out when the task is substantial.

If the user has already explicitly selected an SDD mode in the active project profile or current request, do not ask the same question again; apply that recorded choice. If the answer is ambiguous, ask a concise clarification and wait.

## No unnecessary artifacts

Do not create `docs/specs/`, specification files, templates, decision records, or tracking logs until the selected SDD mode and actual need are known. For a small task, keep the specification in the conversation or task notes when sufficient. Create a durable specification file only when the feature is substantial, the user requests it, or the profile requires traceability.

## Accelerated workflow

Offer to draft the first specification from five answers: project goal, target users, first release scope, main success criteria, and major constraints. The user may answer in one message, approve a proposed draft, or provide an existing brief. Convert the response into a concise spec and ask for approval before implementation.

## Specification contents

For substantial work, cover goal, scope, out of scope, actors and permissions, user flows, functional requirements, loading/empty/error states, accessibility, responsive behavior, localization, data/API contracts, security, performance, acceptance criteria, test plan, risks, and open questions. Keep implementation details separate from product requirements.

## Traceability and completion

Give each requirement an identifier when the scope is substantial. Link requirements to acceptance criteria and tests. Update the spec when an approved requirement changes; do not silently change scope in code. Before declaring completion, verify every accepted criterion or clearly mark it as unverified or deferred.

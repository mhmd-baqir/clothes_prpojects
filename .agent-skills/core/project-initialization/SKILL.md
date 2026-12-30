---
name: project-initialization
description: Initialize every project with staged dashboard, mobile, platform-specific MVP simulations, and docs structure. Use at repository creation or when a project has not yet established its implementation phases.
---

# Project Initialization and MVP-First Workflow

Read the active project profile before initializing. Do not create any project directory until the project shape and required platform technologies have been explicitly selected or already specified in the active request/profile.

```text
<selected-platform-directories>/
MVP/<selected-platform-simulations>/
docs/
```

The available platform roots are:

```text
dashboard/
web/
mobile/
supabase/
```

Use `MVP/dashboard/` for the dashboard simulation, `MVP/web/` for the public-web simulation, and `MVP/mobile/` for the mobile-flow simulation. The mobile simulation is a web prototype; production mobile implementation belongs in `mobile/` and uses the selected mobile technology. Create `supabase/` when the selected platforms use Supabase or another shared backend contract requires a server workspace.

Before creating any of these directories for a new project, run the `spec-driven-development` project-start gate. Ask the user to choose Full SDD, Fast SDD, Selected Features, or No SDD and wait. Create only the directories and artifacts justified by the selected mode and project scope.

## Mandatory project-shape and technology gate

Ask these questions before creating directories unless the active request or profile already answers them explicitly. Do not infer an answer from the word “app”, “web”, or “dashboard”.

1. **Choose the project shape:**
   - Application only → create `mobile/` and `MVP/mobile/`.
   - Web only → create `web/` and `MVP/web/`.
   - Dashboard + web → create `dashboard/`, `web/`, `MVP/dashboard/`, and `MVP/web/`.
   - Dashboard + application → create `dashboard/`, `mobile/`, `MVP/dashboard/`, and `MVP/mobile/`.
2. **Choose the dashboard technology when a dashboard is selected:** React, Next.js, Vue/Nuxt, Angular, Svelte/SvelteKit, Solid, or another explicitly named technology.
3. **Choose the web technology when web is selected:** React/Vite, Next.js, Vue/Nuxt, Angular, Svelte/SvelteKit, Astro, static HTML/CSS/JavaScript, or another explicitly named technology.
4. **Choose the mobile technology when an application is selected:** Flutter, React Native/Expo, native Android/Kotlin, native iOS/Swift, .NET MAUI, Ionic/Capacitor, or another explicitly named technology.
5. **Choose the backend/data platform:** Supabase, Firebase, custom backend/API, serverless functions, or another explicitly named platform. Ask separately when the selected client platforms do not share the same backend.

Record the selected shape and technologies in `docs/PROJECT-ARCHITECTURE.md`. If any answer is missing, stop before creating folders and ask the missing question. The chosen MVP simulation technology may differ from the production mobile technology, but this difference must be recorded explicitly.

## Mandatory phase order

1. Ask and record the project shape, selected technologies, backend platform, and corresponding MVP simulation roots; initialize or synchronize the `codebase-indexing-sqlite` index, then create only the selected platform directories and `docs/`.
2. Work exclusively inside `MVP/` during the discovery, simulation, and visual-prototyping phase. Do not begin production dashboard, mobile, or Supabase implementation yet.
3. Build each selected `MVP/<platform>/` as a responsive, navigable simulation. Use the selected web/dashboard technology where applicable and use a web simulation for mobile flows unless the user explicitly selects another simulation technology.
4. Complete the agreed screens, states, flows, responsive behavior, empty states, loading states, error states, and visual review inside `MVP/`.
5. Before production implementation, create a compressed archive at the configured path, normally `docs/MVP-archive.zip`. Record its checksum and completion date in `docs/MVP-ARCHIVE.md`.
6. Mark the MVP phase as frozen. After the archive is created, never edit, delete, or replace files inside `MVP/` unless the user explicitly requests an MVP revision.
7. Run the `validation` confidence gate: inventory fields, mutations, permissions, and persistence rules; verify backend enforcement, stable error mapping, and bypass tests; reject frontend-only validation.
8. Only after the archive, freeze record, and validation gate pass may implementation begin in the selected production platform directories and backend workspace. Use the frozen simulations as visual and interaction references, without modifying them.

## MVP technology and quality defaults

Use only the technologies selected at the mandatory gate. For React-based projects, apply Tailwind CSS and shadcn/ui when selected or configured. Define the selected backend's authentication, database, storage, functions, and authorization contracts before production integration. Build reusable responsive components rather than static screenshots. Include adaptive Skeleton loading screens, realistic loading and empty states, validation states, error states, keyboard interaction, accessible labels, RTL/LTR behavior, and reduced-motion support when configured. Verify both fast and delayed data paths; never add an artificial delay merely to display a Skeleton.

Use current professional design patterns, consistent tokens, strong hierarchy, accessible contrast, deliberate spacing, responsive breakpoints, and polished transitions. Do not claim a design is the latest or best without reviewing the project's actual requirements and supported dependencies.

## Protection rules

Do not place production services, database migrations, secrets, or irreversible infrastructure changes in `MVP/`. Keep MVP data mocked or safely local. Do not copy unfinished MVP code into production blindly; extract the approved visual and interaction contracts first.

An exception must be explicit in the project profile or in the user's request. Document the exception in `docs/` and state which phase-order or freeze rule it changes.

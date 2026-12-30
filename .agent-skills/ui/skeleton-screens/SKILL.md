---
name: skeleton-screens
description: Design and implement adaptive Skeleton loading states that appear only when real work is slow, never delay fast content, and remain mandatory for asynchronous MVP and frontend screens.
---

# Smart Skeleton Screens

Use this skill whenever a screen, route, component, or data panel waits for asynchronous data. Skeleton states are mandatory in `MVP/` and `frontend/` for user-facing content that is not immediately available, unless the project profile explicitly records a justified exception.

## Adaptive timing

Render real content immediately when data is ready. Do not add an artificial delay to make a Skeleton visible. Start the request and a visibility timer together; show the Skeleton only after `ui.loading.skeleton.showAfterMs` has elapsed and the request is still pending. The generic default is 150ms, which avoids showing a flash on fast local or excellent network responses.

Once shown, keep the Skeleton visible for at least `ui.loading.skeleton.minimumVisibleMs` (default 200ms) or until content is ready, whichever is later. This prevents flicker when a slow request resolves immediately after the threshold. Do not block usable content merely to satisfy the minimum visibility interval when the product profile marks the content as critical; use the configured exception and document it.

## Implementation rules

- Track request state explicitly: idle, pending, success, empty, and error.
- Cancel timers and ignore stale responses when a component unmounts or a newer request supersedes the old one.
- Match Skeleton geometry to the final layout so content does not shift when it arrives.
- Use localized, accessible status semantics such as `aria-busy` and a concise live status where appropriate; do not make every placeholder individually verbose for screen readers.
- Respect `prefers-reduced-motion`; motion is optional and must never be required to understand progress.
- Support responsive breakpoints, RTL/LTR, dark mode, and the active typography and design tokens.
- Use shared Skeleton primitives from the design system instead of unrelated one-off loaders.
- Do not use full-page Skeletons when only one panel is loading; preserve already available content.
- Reuse cached or stale-while-revalidate data immediately and show a localized refreshing indicator instead of replacing usable content with a Skeleton.
- Never use arbitrary `sleep`, `setTimeout`, or network throttling in production code to manufacture a loading state.

## Required coverage

For every asynchronous MVP or frontend screen, verify at least one slow-loading path and one fast-loading path. Also verify empty, error, retry, cancellation, route change, reload continuity, mobile, desktop, RTL/LTR, keyboard, and reduced-motion behavior when applicable.

A Skeleton requirement is satisfied only when the screen has a real loading state, the fast path avoids it, and the delayed path displays it without layout shift or unbounded waiting.

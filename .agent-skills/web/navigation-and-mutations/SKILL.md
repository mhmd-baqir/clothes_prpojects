---
name: navigation-and-mutations
description: Preserve page, route, scroll, filter, and tab state across reloads and perform create, update, and delete operations without full-page reloads. Use for SPA navigation, CRUD screens, and persistent user context.
---

# Navigation and Mutation Stability

Read the active profile before choosing storage and routing details.

## Page continuity

On reload, restore the current route or page, selected tab, filters, pagination, and relevant scroll context instead of redirecting to a default home page. Prefer URL state for shareable navigation and a scoped, versioned storage key for UI state that should survive reloads. Validate restored values, handle stale or unauthorized routes safely, and preserve focus.

## No full-page reloads

Create, update, and delete through application services or client data APIs. Update local state or invalidate the affected query after a successful mutation; do not call `window.location.reload()` or navigate to the home page as a mutation side effect. Keep the user on the current context, show pending and failure states, prevent duplicate submissions, and reconcile optimistic changes when the server response differs.

## Notification truthfulness

Never show a production success or failure notification based only on a click, local state mutation, optimistic assumption, or MVP mock. Show `pending` while the operation is in flight; show success only after the expected backend response or a trusted completion event; show failure only after an actual rejected, timed-out, unauthorized, conflicted, or otherwise failed operation. If an optimistic update is rejected, roll it back and notify the user. Keep simulated MVP notifications explicitly labeled as simulated and never carry them into production frontend or backend behavior.

Use full navigation only when leaving the application, changing authentication identity, or when the platform explicitly requires a document reload. Test reload continuity and CRUD success, validation, authorization, network failure, retry, and keyboard behavior.

---
name: session-lifecycle
description: Implement stable authentication, session refresh, protected routes, and visibility or focus handling. Use for login state, token refresh, logout, and auth-provider changes.
---

# Session Lifecycle Standards

Preserve the active user's UI state during silent refresh and distinguish refresh from logout or identity change.

## Rules
- Never clear an active session merely because a token was refreshed.
- Base data-fetch dependencies on stable identity identifiers, not changing token objects.
- Clear state only for explicit logout, absent session, or confirmed authorization failure.
- Cancel stale verification requests and ignore out-of-order results.
- Keep route gates stable during background refresh and restore focus safely after auth overlays.
- Test initial load, refresh, tab switching, expiry, logout, and user replacement.
---
name: design-system
description: Create consistent, responsive, accessible UI components and visual tokens. Use for forms, buttons, modals, menus, tooltips, typography, and Tailwind or CSS design work.
---

# Design System Standards

Prefer shared tokens and centralized components over page-specific styling.

## Defaults
- Use semantic controls, visible focus, responsive layouts, and accessible labels.
- Use custom confirmation dialogs instead of native browser dialogs when `ui.dialogPolicy` is `custom-only`.
- Use a non-asterisk required-field indicator when `ui.requiredFieldIndicator` is configured as `start-border`.
- Keep sizes, radii, colors, motion, and typography in project tokens.
- Use `ui.defaultFontFamily` for all user-facing UI; the generic default is Tajawal with the configured fallback. Load it centrally and avoid component-level font overrides.
- Render overlays through a shared portal layer with a documented stacking policy.
- Support dark mode and RTL/LTR only when enabled by the project profile.

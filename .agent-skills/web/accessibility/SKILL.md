---
name: accessibility
description: Build and review accessible web interfaces for keyboard, screen-reader, contrast, motion, and bidirectional-language support. Use for UI components, forms, dialogs, and navigation.
---

# Accessibility Standards

Target WCAG 2.2 AA unless the project profile specifies a stricter target.

## Rules
- Use semantic elements and accessible names before adding ARIA.
- Make every action keyboard reachable with visible focus and predictable focus order.
- Trap and restore focus in modal overlays; close them with Escape when appropriate.
- Expose state with correct roles and properties such as expanded, selected, and invalid.
- Maintain adequate contrast and never communicate meaning by color alone.
- Respect reduced-motion preferences and test both RTL and LTR layouts.
- Test representative flows with keyboard navigation and an automated accessibility checker.
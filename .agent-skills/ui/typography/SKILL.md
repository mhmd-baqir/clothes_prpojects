---
name: typography
description: Apply project-profile typography defaults, readable hierarchy, loading behavior, and accessible font fallbacks to user-facing interfaces. Use whenever adding or changing UI text, fonts, or global styles.
---

# Typography Standards

Use `ui.defaultFontFamily` as the default UI font; the generic default is Tajawal with the configured fallback. Load the font through the project's existing asset or CSS strategy, avoid duplicate providers, and provide a stable fallback to limit layout shift. Keep hierarchy, line height, contrast, truncation, RTL/LTR shaping, and responsive readability consistent. Do not hard-code a different family in individual components without a documented design-system decision.

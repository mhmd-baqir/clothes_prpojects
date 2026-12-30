---
name: domain-and-localization-standards
description: Apply profile-driven localization, bidirectional layout, number formatting, translation completeness, search text, and user-facing language rules in any project.
---

# Domain, Localization & Data Standards

Read the active project profile before applying locale rules.

## Defaults
- Support Arabic and English unless the profile overrides `languages`.
- Support RTL and LTR layouts; use the profile's default direction without breaking the alternate direction.
- Format numbers with Western digits `0-9` when `locale.enforceWesternDigits` is true.
- Require complete translations for every enabled language when `requireCompleteTranslations` is true.
- Never expose raw translation keys, internal identifiers, stack traces, or technical jargon to users when the profile enables `hideTechnicalKeys`.
- Use clear administrative or domain-appropriate language when `userFacingTone` requests it.

## Rules
- Centralize date, time, number, currency, plural, and direction formatting.
- Search all configured searchable fields using normalized, locale-aware text.
- Keep URL and page state serializable and direction-safe.
- Add translation keys in every enabled language and test missing-key fallbacks.
- Treat locale, language, direction, and number policy as configuration—not hard-coded assumptions.

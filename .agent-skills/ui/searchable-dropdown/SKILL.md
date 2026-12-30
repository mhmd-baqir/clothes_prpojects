---
name: searchable-dropdown
description: Build accessible dropdowns that adapt to option count without visual disruption. Use for selects, comboboxes, filters, and form pickers.
---

# Searchable Dropdown Standards

Read `ui.searchableDropdownThreshold` from the project profile; use 10 only when the profile does not specify another value.

## Behavior
- At or below the threshold, provide a simple keyboard-accessible select.
- Above the threshold, provide a searchable combobox with autofocus only when it will not disorient users.
- Filter normalized labels and searchable values, including configured languages.
- Support arrows, Enter, Escape, Home/End, empty results, and screen readers.
- Render overlays through the shared portal and stacking policy; never rely on `99999` as a universal constant.
- Preserve validation, focus, direction, and selected state.
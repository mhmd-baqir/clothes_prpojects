---
name: requirements-analysis
description: Convert ambiguous requests into scope, assumptions, acceptance criteria, risks, and implementation steps. Use before planning non-trivial work in any project.
---

# Requirements Analysis

Before implementation, summarize the requested outcome, affected surfaces, constraints, assumptions, dependencies, risks, and measurable acceptance criteria. Separate facts from assumptions and ask only blocking questions; otherwise proceed with a safe documented assumption.

For UI work, identify states, responsive targets, accessibility expectations, content, empty/loading/error behavior, and localization requirements. For APIs or data work, identify contracts, authorization, validation, failure modes, migration impact, and rollback. Keep the analysis concise and store durable decisions in `docs/` when the task is substantial.

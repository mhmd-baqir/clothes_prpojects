---
name: conflict-resolution
description: Resolve conflicts among user requests, project profiles, agent rules, and skills before implementation. Use whenever two instructions appear inconsistent.
---

# Instruction Precedence

Apply instructions in this order:

1. The user's latest explicit request.
2. A documented explicit project-profile exception.
3. A domain-specific project skill.
4. A reusable generic skill.
5. Generic profile defaults.
6. General conventions.

Do not silently choose between conflicting rules. State the conflict, select the highest-priority instruction, record the decision when durable, and preserve unrelated requirements. Never treat a default as immutable when the profile permits an override.

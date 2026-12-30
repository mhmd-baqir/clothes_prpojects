---
name: database-migrations
description: Plan and implement safe database schema changes, data migrations, indexes, and rollback strategies. Use for persistence changes or query-performance work.
---

# Database Migration Standards

Make schema changes observable, reversible where practical, and safe for existing data.

## Rules
- Inspect current schema and migration history before editing.
- Separate schema changes from large data backfills when possible.
- Define nullability, defaults, constraints, indexes, and ownership explicitly.
- Use expand-and-contract for changes requiring compatibility across releases.
- Test migrations on representative data and verify rollback or recovery steps.
- Protect backups and never delete production data as part of an unverified migration.
- Measure query plans for new or changed high-volume queries.
---
name: mvp-freeze
description: Archive, checksum, freeze, and verify an MVP before production dashboard, mobile, or Supabase work. Use at the transition from simulation to implementation.
---

# MVP Freeze

Do not begin production dashboard, mobile, or Supabase implementation until the MVP is complete, archived, checksummed, recorded, indexed, and its validation confidence gate passes. Synchronize `codebase-indexing-sqlite` before and after the freeze. Run `node scripts/freeze-mvp.mjs`, then use `node scripts/verify-mvp-integrity.mjs` before each production transition or release gate. Activate `validation` to build the client/Supabase validation matrix and reject any frontend-only required, business, persistence, or authorization rule.

The archive is a reference artifact. After freezing, do not edit or delete MVP files unless the user explicitly authorizes an MVP revision. Record the archive path, SHA-256 checksum, file count, and timestamp in the configured record file. Keep secrets, production services, and irreversible migrations out of MVP.

Before approving the transition, verify that every MVP input and mutation has Supabase/backend enforcement, a stable error contract, persistence/authorization checks including RLS where applicable, and tests for direct invalid requests that bypass the UI. Record verified, failed, unverified, and explicitly time-bounded exceptions before creating production dashboard, mobile, or Supabase implementation files.

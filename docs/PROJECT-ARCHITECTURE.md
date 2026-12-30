# Project Architecture

- Shape: full-commerce-suite (web + dashboard + mobile + supabase)
- Dashboard technology: react (React + Vite + Tailwind CSS + shadcn/ui + lucide-react)
- Web technology: react-vite (React + Vite + Tailwind CSS + shadcn/ui + lucide-react)
- Mobile technology: flutter (MVP simulation in `MVP/mobile/` built with React + Vite web prototype; production in `mobile/` with Flutter)
- Backend/data platform: supabase (PostgreSQL + Auth + Storage + Edge Functions)
- SDD Mode: Fast SDD (`docs/specs/fast-sdd-store.md`)
- Primary Currency: IQD (`د.ع`) with Western digits (`0-9`)
- Languages: Arabic (RTL) & English (LTR)
- Theme: Dark & Light mode toggle (Dark default)

This decision was explicitly selected by the user before implementation.
Phase 1 executes exclusively inside `MVP/` (`MVP/web/`, `MVP/dashboard/`, `MVP/mobile/`) until approved and frozen via `scripts/freeze-mvp.mjs`.

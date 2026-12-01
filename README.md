# IQRA — Integrated Islamic Education Platform

A Next.js + TypeScript starter for a small madrasa combining Islamic and contemporary school education.

## Current status

This first milestone is a responsive dashboard UI prototype using illustrative demo data. Navigation and layout are presentational; buttons are not yet connected to a database or real workflows. Do not enter real student information into this prototype.

## Technology

- Next.js App Router + React + TypeScript
- Tailwind CSS (with a small custom CSS design system)
- Supabase/PostgreSQL planned for authentication and data
- Recharts planned for live reporting

## Run locally

1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

Copy `.env.example` to `.env.local` only after creating a Supabase project. Never commit `.env.local` or expose service-role keys in browser code.

## Next milestones

1. Confirm institution name, branding, languages and academic structure.
2. Create Supabase project and database schema.
3. Implement authentication and role-based access (administrator, teacher, student, guardian).
4. Build student admission/profile CRUD and audit history.
5. Implement attendance, subjects, assessments, fee ledger and reports.
6. Build public pages and knowledge centre.
7. Add backups, consent, retention rules and production security review.

## Data protection

The dashboard uses fictional sample records. Before collecting actual student data, obtain institutional approval and guardian consent where appropriate. Restrict access by role, use row-level security, minimise collected data, and establish backup and deletion procedures.

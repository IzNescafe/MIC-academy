# MIC Academy — Decisions Log

**Project:** MIC Academy — Cloud-Based Learning Management System
**Team:** Shon Lei Zaw (Nes), Min Khant Nyan Tun
**Started:** 19 Dec 2026

> Every significant decision is recorded here with date, rationale, and owner.
> This is the single source of truth for "why did we do it this way?"

---

## Decisions

| # | Date | Decision | Rationale | Owner |
|---|------|----------|-----------|-------|
| 1 | 19 Dec 2026 | Thi Thi Htun is **not** a project member. She is a sponsor for project books only; no involvement in development, documentation, or governance. | Proposal form listed 3 members; team is 2 developers. Remove her from the proposal form member list. | Nes |
| 2 | 19 Dec 2026 | Project title is **MIC Academy** everywhere (proposal form, repo, docs, presentation). "MIC Learning Hub" is retired. | Proposal form mixed both names. Single name avoids confusion. | Nes |
| 3 | 19 Dec 2026 | Timeline confirmed: **19 Dec 2026 → 24 Mar 2027**. Internal freezes: 11 Jan 2027 (Midterm), 17 Mar 2027 (Final). | Semester 2026–2027 runs now. Roadmap is built on this assumption. | Nes |
| 4 | 19 Dec 2026 | Workload split confirmed: **Nes 55% / Min Khant 45%**. Both developers are full-stack; primary ownership defines responsibility, not exclusivity. | Master Plan §1. Nes has lighter academic load and takes technical lead. | Nes + Min Khant |
| 5 | 20 Dec 2026 | **`instructor` is not a role.** Instructor is a course-level assignment via `courses.instructor_id`. Roles = 6: `admin`, `club_leader`, `vice_leader`, `technical_coordinator`, `event_coordinator`, `student`. | Simplifies RBAC; a club leader who teaches a course is its instructor. Avoids duplicate role semantics. | Nes |
| 6 | 20 Dec 2026 | **GitHub repo is temporarily public** to enable branch protection on the Free plan. Will switch back to private once GitHub Pro (Student Pack) is approved. | Branch protection on private repos requires Pro/Team/Enterprise. Manual PR-only workflow applies until then. | Nes |
| 7 | 20 Dec 2026 | **GitHub tokens stored in separate `github_tokens` table** with RLS enabled and no policies (service role only). `access_token` never lives in `github_accounts`. | RLS is row-level, not column-level. Separate table ensures the token is never client-readable. | Nes |
| 8 | 20 Dec 2026 | **Supabase** is the primary backend platform (Auth + PostgreSQL + Storage). Next.js Route Handlers / Server Actions for server logic. No separate Express/NestJS server. | Reduces infrastructure complexity for a 2-person team. | Nes + Min Khant |
| 9 | 21 Dec 2026 | Workload split revised: **Nes 70% / Min Khant 30%** (was 55/45). Day 3 tasks (Next.js scaffold + Supabase setup) done by Nes only. | Min Khant unavailable for Day 3 pair work. Nes takes full Day 3 work; future weeks rebalanced to keep total at 70/30. | Nes |
| 10 | 23 Dec 2026 | **Lectures are stored in-app (PDF / Video upload), not external links.** `lectures` table stores `material_type` (`pdf` or `video`), `file_url` (Supabase Storage), and optional `video_url` (embed). UI shows `View Lecture →` inside the app. | User (Min Khant) requirement: learners should stay inside MIC Academy to read/watch lectures. Supabase Storage handles files; external video URLs allowed as optional embed. | Min Khant + Nes |
| 11 | 21 Dec 2026 | Students self-enroll in published courses; course detail public; lectures enrolled-only (or public if published); assignment submission Phase 1 = GitHub URL only; **notifications Phase 1 = in-app only. Email (Outlook) notifications deferred to Phase 2 (Week 11) — target: send to student Outlook email via Resend or SMTP.** | Answers Min Khant's UI wireframe §7 open questions | Nes |
| 12 | 26 Dec 2026 | Use `createAdminClient()` (service role) in `getCurrentUser()` and API routes to fetch profile/club data, bypassing RLS. Auth check still uses anon client + `getUser()`. GRANT permissions added for service_role and authenticated. | RLS policy `auth.uid() = id` was unreliable in Server Components due to cookie refresh timing. Service role bypasses RLS. | Nes |

---

## Open Items (pending confirmation)

| # | Item | Owner | Status |
|---|------|-------|--------|
| O1 | Supervisor confirmation that a **two-member team** is acceptable for PROJ 3001/3002/3003 | Nes | Pending — ping Daw Cintheya Myint |
| O2 | GitHub Education (Student Pack) application → Pro → switch repo back to private | Nes | Pending — apply at education.github.com |
| O3 | GitHub OAuth callback test from MIIT network | Nes | Pending — Day 3 spike |
| O4 | Confirm Supabase Storage file-size limits (PDF 50MB / Video 200MB recommended) and whether video will be uploaded or embedded via URL | Nes | Pending — Day 4 |

---

## Changelog

| Date | Change | Author |
|---|---|---|
| 19 Dec 2026 | Initial entries #1–#4 | Nes |
| 20 Dec 2026 | Added entries #5–#8, open items O1–O3 | Nes |

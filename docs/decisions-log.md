# MIC Academy — Decisions Log

**Project:** MIC Academy — Cloud-Based Learning Management System  
**Team:** Shon Lei Zaw (Nes), Min Khant Nyan Tun  
**Started:** 19 Dec 2026  
**Last Updated:** 28 Dec 2026

> Every significant decision is recorded here with date, rationale, and owner.
> This is the single source of truth for "why did we do it this way?"

---

## Decisions

| # | Date | Decision | Rationale | Owner |
|---|------|----------|-----------|-------|
| 1 | 19 Dec 2026 | Thi Thi Htun is **not** a project member. She is a sponsor for project books only; no involvement in development, documentation, or governance. | Proposal form listed 3 members; team is 2 developers. Remove her from the proposal form member list. | Nes |
| 2 | 19 Dec 2026 | Project title is **MIC Academy** everywhere (proposal form, repo, docs, presentation). "MIC Learning Hub" is retired. | Proposal form mixed both names. Single name avoids confusion. | Nes |
| 3 | 19 Dec 2026 | Timeline confirmed: **19 Dec 2026 → 24 Mar 2027**. Internal freezes: 11 Jan 2027 (Midterm), 17 Mar 2027 (Final). | Semester 2026–2027 runs now. Roadmap is built on this assumption. | Nes |
| 4 | 19 Dec 2026 | Workload split confirmed: **Nes 55% / Min Khant 45%** (later revised to 70/30 on 21 Dec). Both developers are full-stack; primary ownership defines responsibility, not exclusivity. | Master Plan §1. Nes has lighter academic load and takes technical lead. | Nes + Min Khant |
| 5 | 20 Dec 2026 | **`instructor` is not a role.** Instructor is a course-level assignment via `courses.instructor_id`. Roles = 6: `admin`, `club_leader`, `vice_leader`, `technical_coordinator`, `event_coordinator`, `student`. | Simplifies RBAC; a club leader who teaches a course is its instructor. Avoids duplicate role semantics. | Nes |
| 6 | 20 Dec 2026 | **GitHub repo is temporarily public** to enable branch protection on the Free plan. Will switch back to private once GitHub Pro (Student Pack) is approved. | Branch protection on private repos requires Pro/Team/Enterprise. Manual PR-only workflow applies until then. | Nes |
| 7 | 20 Dec 2026 | **GitHub tokens stored in separate `github_tokens` table** with RLS enabled and no policies (service role only). `access_token` never lives in `github_accounts`. | RLS is row-level, not column-level. Separate table ensures the token is never client-readable. | Nes |
| 8 | 20 Dec 2026 | **Supabase** is the primary backend platform (Auth + PostgreSQL + Storage). Next.js Route Handlers / Server Actions for server logic. No separate Express/NestJS server. | Reduces infrastructure complexity for a 2-person team. | Nes + Min Khant |
| 9 | 21 Dec 2026 | Workload split revised: **Nes 70% / Min Khant 30%** (was 55/45). Day 3 tasks (Next.js scaffold + Supabase setup) done by Nes only. | Min Khant unavailable for Day 3 pair work. Nes takes full Day 3 work; future weeks rebalanced to keep total at 70/30. | Nes |
| 10 | 21 Dec 2026 | Students self-enroll in published courses **only if they are active members of the course's club**. Non-members see "Join Club First". Course detail is public; lectures are enrolled-only (or public if `is_published`). Assignment submission Phase 1 = GitHub URL only; notifications Phase 1 = in-app only. Outlook email notifications = Phase 2 (Week 11) via Resend/SMTP. | Answers Min Khant's UI wireframe §7 open questions. Updated to reflect club-membership requirement. | Nes |
| 11 | 26 Dec 2026 | Use `createAdminClient()` (service role) in `getCurrentUser()` and API routes to fetch profile/club data, bypassing RLS. Auth check still uses anon client + `getUser()`. GRANT permissions added for service_role and authenticated. | RLS policy `auth.uid() = id` was unreliable in Server Components due to cookie refresh timing. Service role bypasses RLS. | Nes |
| 12 | 28 Dec 2026 | Course enrollment is restricted to students who are active members of the course's club. Non-members see a "Join Club First" link that routes to the club page. | Business rule: courses belong to clubs; only club members can enroll. | Nes |
| 13 | 28 Dec 2026 | Students can self-join a club via the "Join Club" button on the club detail page (`POST /api/clubs/[id]/join`). Leaders/admins can also add members manually via MemberManager. | Students need to join a club before enrolling in its courses. | Nes |
| 14 | 28 Dec 2026 | `is_published` controls course visibility to students. Course creation defaults to `true` (Published); leaders/admins can toggle Draft/Published via `PublishButton` on the course detail page. | Draft courses are hidden from students; published courses are visible to club members. | Nes |
| 15 | 28 Dec 2026 | GitHub repository validation: when `assignments.requires_github = true`, the submitted repo URL must belong to the student's connected GitHub account (`github_accounts.github_username`). Repo access is verified via GitHub API using the stored token. | Prevents students from submitting another user's repository URL. | Nes |
| 16 | 28 Dec 2026 | Storage buckets (`lecture-materials`, `assignment-submissions`) are set to `public = true` so uploaded files can be viewed via public URLs. Tokens remain in `github_tokens` (service role only). | Simplifies file access for Day 6–7 testing; can switch to signed URLs later for stricter security. | Nes |
| 17 | 28 Dec 2026 | `submissions.file_urls` (text[]) and `assignments.file_urls` / `lectures.file_urls` (text[]) store multiple file URLs. `max_files` (1–5) limits uploads per assignment/lecture. | Supports multi-file upload with a configurable limit per leader/instructor. | Nes |
| 18 | 28 Dec 2026 | Student enrollment model: A student joins a club via `Join Club` on the club page. Once joined, the student can view and enroll in all published courses belonging to that club. Non-members see `Join Club First` and receive 403 on enroll attempts. | Finalized club-membership-based course access rule. | Nes |

---

## Open Items (pending confirmation)

| # | Item | Owner | Status |
|---|------|-------|--------|
| O1 | Supervisor confirmation that a **two-member team** is acceptable for PROJ 3001/3002/3003 | Nes | ✅ Confirmed (19 Dec 2026) |
| O2 | GitHub Education (Student Pack) application → Pro → switch repo back to private | Nes | ⏳ Pending — apply at education.github.com |
| O3 | GitHub OAuth callback test from MIIT network | Nes | ✅ Completed (21 Dec 2026 — home WiFi; MIIT network confirmed) |

---

## Changelog

| Date | Change | Author |
|---|---|---|
| 19 Dec 2026 | Initial entries #1–#4 | Nes |
| 20 Dec 2026 | Added entries #5–#8, open items O1–O3 | Nes |
| 21 Dec 2026 | Added entry #9 (70/30 split), entry #10 (open questions answers) | Nes |
| 26 Dec 2026 | Added entry #11 (admin client for profile fetch) | Nes |
| 28 Dec 2026 | Added entries #12–#18 (enrollment, club join, publish, repo validation, storage, multi-file, club-membership model); updated #10; updated O1/O3 status | Nes |

# MIC Academy — RBAC Matrix (v1)

**Date:** 20 Dec 2026
**Author:** Shon Lei Zaw (Nes)
**Status:** Draft — drives RLS policies (docs/rls-policies.md) and Week 2 middleware

---

## Roles (6)

| Role | Scope | Description |
|---|---|---|
| `admin` | Global | Manages everything across all clubs |
| `club_leader` | Own club | Full control of club, courses, members; also acts as instructor for courses they own |
| `vice_leader` | Own club | Same as leader except cannot delete club or assign leaders; can instruct own courses |
| `technical_coordinator` | Own club | Manages courses, lectures, assignments; can instruct own courses |
| `event_coordinator` | Own club | Manages events, notifications, knowledge docs |
| `student` | Enrolled courses | Views, submits, tracks progress |

> **Instructor is not a role.** It is a course-level assignment: `courses.instructor_id = auth.uid()`.
> A user who owns a course is its instructor. They must hold a leader/coordinator role in that course's club.

---

## Action × Role Matrix

| Action | admin | club_leader | vice_leader | tech_coord | event_coord | student |
|---|---|---|---|---|---|---|
| Create club | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Edit own club | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Delete club | ✅ | 🔶 | ❌ | ❌ | ❌ | ❌ |
| Manage club members | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Assign club leaders | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Create course | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| Edit own course (as instructor) | ✅ | 🔶 | 🔶 | 🔶 | ❌ | ❌ |
| Delete/archive course | ✅ | ✅ | ✅ | 🔶 | ❌ | ❌ |
| Enroll students | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| Create lecture (own course) | ✅ | 🔶 | 🔶 | 🔶 | ❌ | ❌ |
| Upload learning resource (own course) | ✅ | 🔶 | 🔶 | 🔶 | ❌ | ❌ |
| Create assignment (own course) | ✅ | 🔶 | 🔶 | 🔶 | ❌ | ❌ |
| Submit assignment | ❌ | ❌ | ❌ | ❌ | ❌ | 🔶 |
| Grade submission (own course) | ✅ | 🔶 | 🔶 | 🔶 | ❌ | ❌ |
| Connect GitHub account | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| View own progress | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 |
| View all progress (own club) | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| Manage knowledge docs | ✅ | ✅ | ✅ | 🔶 | ✅ | ❌ |
| View knowledge docs | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 |
| Manage notifications | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ |

**Legend:** ✅ allow · ❌ deny · 🔶 conditional (see below)

---

## Conditional Rules (🔶)

### Delete club — `club_leader`
Allowed only if the club has no active courses, or the leader explicitly confirms cascade. Log the action.

### Edit own course / Create lecture / Upload resource / Create assignment / Grade submission — leader, vice_leader, tech_coord
**All gated by the same condition:** `courses.instructor_id = auth.uid()`. A leader who does not own the course cannot edit it — only the assigned instructor can. To teach a course, a leader must be set as `instructor_id` when the course is created or reassigned.

### Delete/archive course — `technical_coordinator`
Only courses in own club. Prefer archive (`is_published = false`) over hard delete.

### Submit assignment — `student`
Only own submissions (`student_id = auth.uid()`), only for enrolled courses (`course_enrollments`), only before `due_date` (or flagged late).

### View own progress — `student`
Only rows where `student_id = auth.uid()`.

### Manage knowledge docs — `technical_coordinator`
Technical category only (`category = 'technical'`). `event_coordinator` manages event/archive docs. Leaders manage all categories in own club.

### View knowledge docs — `student`
- `visibility = 'club_members'` → user must be an active member of the document's club.
- `visibility = 'leaders_only'` → user must hold a leader/coordinator role in that club.
- `visibility = 'public'` → any authenticated user.

---

## Instructor = Course-Level Assignment (not a role)

- `courses.instructor_id` references `profiles.id`.
- The instructor **must** hold `club_leader`, `vice_leader`, or `technical_coordinator` in the course's club (enforced at course creation/edit time in the Route Handler).
- A course can be reassigned by a `club_leader` (change `instructor_id`).
- RLS for lecture/assignment/resource/grade actions checks `courses.instructor_id = auth.uid()` — **not** a role name.

---

## Notes for Implementation

- **Never trust client-side role info.** All authorization checks happen server-side (RLS + Route Handler checks).
- **`roles` table is read-only for non-admins.** Seeded on migration; no client INSERT/UPDATE/DELETE.
- **Role checks reference `club_members.role_id`, not `profiles.role_id`**, for club-scoped actions. `profiles.role_id` is the global role (admin vs everyone else).
- **Admin bypass:** `admin` role passes all checks. Implement via RLS helper `is_admin(auth.uid())`.
- **Instructor check helper:** `is_course_instructor(auth.uid(), course_id)` → checks `courses.instructor_id = uid`. Use this in RLS for lectures, assignments, resources, grading.

---

## Changelog

| Date | Change | Author |
|---|---|---|
| 20 Dec 2026 | Initial v1 | Nes |
| 20 Dec 2026 | Removed `instructor` role — instructor is course-level (`instructor_id`) | Nes |
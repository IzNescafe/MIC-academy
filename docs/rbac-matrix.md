# MIC Academy — RBAC Matrix (v1)

**Date:** 28 Dec 2026
**Author:** Shon Lei Zaw (Nes)
**Status:** Updated — reflects club-membership enrollment, GitHub validation, publish status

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

### Club Management

| Action | admin | club_leader | vice_leader | tech_coord | event_coord | student |
|---|---|---|---|---|---|---|
| Create club | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Edit own club | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Delete club | ✅ | 🔶 | ❌ | ❌ | ❌ | ❌ |
| Manage club members | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Assign club leaders | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Join club (self)** | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |

### Course Management

| Action | admin | club_leader | vice_leader | tech_coord | event_coord | student |
|---|---|---|---|---|---|---|
| Create course | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| Edit own course (as instructor) | ✅ | 🔶 | 🔶 | 🔶 | ❌ | ❌ |
| Delete/archive course | ✅ | ✅ | ✅ | 🔶 | ❌ | ❌ |
| **Publish/Unpublish course** | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| **View course** | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 (club member + published) |
| **Enroll in course** | ✅ | ✅ | ✅ | ✅ | ❌ | 🔶 (club member + published) |

### Lecture & Assignment Management

| Action | admin | club_leader | vice_leader | tech_coord | event_coord | student |
|---|---|---|---|---|---|---|
| Create lecture (own course) | ✅ | 🔶 | 🔶 | 🔶 | ❌ | ❌ |
| Upload learning resource (own course) | ✅ | 🔶 | 🔶 | 🔶 | ❌ | ❌ |
| Create assignment (own course) | ✅ | 🔶 | 🔶 | 🔶 | ❌ | ❌ |
| Submit assignment | ❌ | ❌ | ❌ | ❌ | ❌ | 🔶 (club member + enrolled) |
| Grade submission (own course) | ✅ | 🔶 | 🔶 | 🔶 | ❌ | ❌ |

### GitHub Integration

| Action | admin | club_leader | vice_leader | tech_coord | event_coord | student |
|---|---|---|---|---|---|---|
| Connect GitHub account | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Submit repo URL | ❌ | ❌ | ❌ | ❌ | ❌ | 🔶 (own repo + connected) |

### Other

| Action | admin | club_leader | vice_leader | tech_coord | event_coord | student |
|---|---|---|---|---|---|---|
| View own progress | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 |
| View all progress (own club) | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| Manage knowledge docs | ✅ | ✅ | ✅ | 🔶 | ✅ | ❌ |
| View knowledge docs | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 |
| Manage notifications | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ |

**Legend:** ✅ allow · ❌ deny · 🔶 conditional (see below)

---

## Conditional Rules (🔶)

### Delete club — `club_leader`
Allowed only if the club has no active courses, or the leader explicitly confirms cascade.

### Edit own course / Create lecture / Upload resource / Create assignment / Grade submission — leader, vice_leader, tech_coord
All gated by `courses.instructor_id = auth.uid()`.

### View course / Enroll in course — `student`
Student must be an active member of the course's club (`club_members.is_active = true`) AND the course must be `is_published = true`.

### Submit assignment — `student`
Student must be enrolled in the course (`course_enrollments`), and if `requires_github = true`, the repo URL must belong to the student's connected GitHub account.

### Submit repo URL — `student`
- `assignments.requires_github = true`
- Student must have `github_accounts` connected
- Repo owner must match `github_accounts.github_username`
- Repo must be accessible via GitHub API with stored token

### View own progress — `student`
Only rows where `student_id = auth.uid()`.

### View all progress — `instructor`
Only students enrolled in own courses.

### Manage knowledge docs — `technical_coordinator`
Technical category only. `event_coordinator` manages event/archive docs.

### View knowledge docs — `student`
- `visibility = 'club_members'` → user must be an active member of the document's club.
- `visibility = 'leaders_only'` → user must hold a leader/coordinator role.
- `visibility = 'public'` → any authenticated user.

---

## Notes for Implementation

- **Never trust client-side role info.** All authorization checks happen server-side.
- **`roles` table is read-only for non-admins.**
- **Role checks reference `club_members.role_id` for club-scoped actions.**
- **Admin bypass:** `is_admin(auth.uid())`.
- **Instructor check:** `courses.instructor_id = auth.uid()`.
- **Club membership check:** `club_members` table with `is_active = true`.
- **Published check:** `courses.is_published = true` for student visibility.

---

## Changelog

| Date | Change | Author |
|---|---|---|
| 20 Dec 2026 | Initial v1 | Nes |
| 20 Dec 2026 | Removed `instructor` role — instructor is course-level | Nes |
| 28 Dec 2026 | Added club-membership enrollment rule, publish status, GitHub repo validation, self-join club | Nes |

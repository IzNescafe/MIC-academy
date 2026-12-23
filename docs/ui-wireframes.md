# MIC Academy — UI Wireframes & Screen Specifications (v1)

**Author:** Min Khant Nyan Tun (Frontend / UI Lead)  
**Date:** 20 Dec 2026  
**Status:** Day 1–2 Core Wireframes Complete  
**Figma Link:** [PASTE YOUR FIGMA LINK HERE]  
**Aligned Docs:** `docs/decisions-log.md`, `docs/rbac-matrix.md`, `docs/rls-policies.md`

---

## 1. Visual System (Agreed 17-Color Ply Gem Mastic Palette + Red Error)

| Token | Color Name | Hex | Usage |
|---|---|---|---|
| `--bg-canvas` | 30° White | `#F4F3EF` | Page background |
| `--bg-surface` | Linen | `#FAF6E8` | Topbar, cards, surfaces |
| `--bg-soft` | Cameo | `#FDF7DF` | Optional form containers |
| `--bg-highlight` | Almond | `#EAE2C6` | Table header / hover |
| `--bg-accent-soft` | Classic Cream | `#FBF3C9` | Info banners, selected nav soft |
| `--border-default` | Sandtone | `#D6C6A8` | Input/card borders |
| `--border-strong` | Wicker | `#BFB295` | Focus/active borders |
| `--neutral-muted` | Pebblestone Clay | `#B0AC97` | Disabled / icons |
| `--neutral-slate` | Victorian Grey | `#9BA6AE` | Secondary surfaces |
| `--neutral-stone` | English Wedgewood | `#848F91` | Metadata |
| `--sidebar-bg` | Dark Bronze | `#3E3A32` | Sidebar |
| `--sidebar-active` | Evergreen | `#355E3B` | Active nav item |
| `--text-primary` | Black | `#111111` | Headings/body |
| `--text-muted` | Musket Brown | `#5B5342` | Labels, meta |
| `--text-on-dark` | 30° White | `#F4F3EF` | Text on dark surfaces |
| `--accent-warm` | Desert Sand | `#D4C7A9` | Badges / tags |
| `--accent-deep` | Royal Brown | `#3B322B` | Deep panels |
| `--error` | Red | `#DC2626` | Validation / overdue / destructive |

---

## 2. Roles & Navigation (6 Roles — per `decisions-log.md` #5 & `rbac-matrix.md`)

Roles:
1. `admin`
2. `club_leader`
3. `vice_leader`
4. `technical_coordinator`
5. `event_coordinator`
6. `student`

> **`instructor` is NOT a role.** It is a course-level field `courses.instructor_id`.  
> Only leaders/vice/tech coordinators can be assigned as instructor for a course in their club.

### Sidebar Structure (Implemented in Figma)
- Sidebar: `X = 0`, `W = 240`, `H = 1024`, Fill `#3E3A32`
- Icons: `X = 20`, `W = 19`, `H = 19`
- Labels: `X = 48`
- Active row highlight: `X = 12, W = 216, H = 36, Radius 6, Fill #355E3B`

### Nav Items by Role

| Nav Item | Admin | Club Leader | Vice Leader | Tech Coord | Event Coord | Student |
|---|---|---|---|---|---|---|
| Dashboard | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Clubs | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Courses | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Assignments | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| GitHub | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Progress | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Knowledge | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| My Enrollments | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Users | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Settings | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |

---

## 3. Completed Wireframes (Day 1)

### `A1-login`
- Centered card (`400 × 350`), Linen fill, Sandtone stroke, radius 12
- Title `Sign In`
- Email + Password white inputs (`352 × 40`, radius 6)
- Primary button `Sign In` (Evergreen `#355E3B`, white text)
- Link `Don't have an account? Register` (Evergreen)

### `A2-Register`
- Same layout, card height increased to `470`
- Fields: Full Name, Email, Password, Confirm Password
- Button `Create Account`
- Link `Already have an account? Sign In`
- Default role assigned on signup = `student`

### `B1-Dashboard-Admin`
- Dark Bronze sidebar, Evergreen active state
- Topbar: `Dashboard`, badge `Admin` (Dark Bronze pill)
- Welcome `Welcome back, Admin`
- 4 stat cards (Linen fill, Sandtone stroke): Total Users, Total Clubs, Total Courses, Active Enrollments

### `B1-Dashboard-Student`
- Same shell, sidebar hides `Users` and `Settings`; adds `My Enrollments`
- Badge `Student` (Victorian Grey)
- Welcome `Welcome back, Student`
- 4 stat cards: Enrolled Courses, Pending Assignments, Completed Lectures, GitHub Linked

---

## 4. Day 2 Core Wireframes (To Build)

### `C1-Club-List`
- Topbar title `Clubs`
- Search (`X=264, W=360, H=40`) + Filter (`X=640, W=160, H=40`) + `+ New Club` (Admin only, `X=1184, W=160, H=40`, Evergreen)
- 3×2 Club Cards (`W=352, H=180`, Linen, Sandtone border)
  - Club Name, Category, Member count badge (Desert Sand), `View Details →` (Evergreen)

### `C2-Club-Detail`
- Header: Club Name + status + `Join Club` / `Edit Club` (per RBAC)
- Tabs: `Overview` | `Members` | `Events`
- Members table: Name, Club Role, Joined Date, Actions (only leaders/admin can manage)
- *RBAC: members managed by admin, club_leader, vice_leader; club delete by admin or club_leader with confirmation*

### `C3-Club-Form`
- Linen card (`X=264, Y=148, W=1080, H=720`)
- Fields: Name, Description, Category, Leader (assignable by admin / club_leader)
- Vice Leader, Technical Coordinator, Event Coordinator member selects
- Buttons: `Save Club` (Evergreen), `Cancel` (Musket Brown)

### `D1-Course-List`
- Topbar title `Courses`
- Search + Filter (`All / Enrolled / Instructing`) + `+ New Course` (Admin, club_leader, vice_leader, technical_coordinator)
- 3×2 Course Cards (`W=352, H=200`, Linen)
  - Title, Instructor (`courses.instructor_id` profile), Description snippet
  - Lecture count badge (Desert Sand), Status badge (`Enrolled` Evergreen / `Open` Classic Cream)
  - `View Course →`

### `D2-Course-Detail`
- Header: Course title, Instructor name, `Enroll` / `Unenroll` (students), `Edit Course` (only instructor `auth.uid() = courses.instructor_id` or admin)
- Tabs: `Lectures` | `Assignments` | `Enrolled Students`
- Lectures list: Title, date, `External Link` badge, `Open Resource`
- *RBAC: Edit / create lecture / create assignment / grade submission only if `courses.instructor_id = auth.uid()` or admin*

### `D3-Course-Form`
- Fields: Title, Description, Instructor select (must hold leader/vice_leader/tech_coord in this club), Status (`Draft` / `Published`)
- Buttons: `Save Course`, `Cancel`

### `E1-Lecture-Form`
- Fields: Title, Description, Resource Type (`External Link` default for Midterm), URL, Order/Date
- Buttons: `Save Lecture`, `Cancel`
- *File/PDF upload deferred to Week 5–6 per Master Plan rebalance*

### `F1-GitHub-Settings`
- Status card: Not Connected / Connected as `@username`
- Button `Connect GitHub` (OAuth flow) / `Unlink`
- Linked repos list (validated)
- Security note: *"Your access token is stored server-side in `github_tokens` (never sent to browser)."*

### `G1-Assignment-Detail`
- Student view: title, description, due date, GitHub repo URL input (validated), submission status badge (`Not Submitted / Submitted / Graded`)
- Instructor/Admin view: list of student submissions + Grade/Feedback (only course instructor or admin)

### `H1-Progress-Tracking`
- Student: progress bars per enrolled course + assignment completion table (own rows only)
- Admin/Instructor/Leaders: club/course-level progress overview

### `I1-Knowledge-Transfer`
- Header: `Knowledge Transfer`, Search, Category filter, `+ Add Document` (visible per RBAC: leaders, vice, tech coord for `technical`, event coord for events)
- List/Grid: Title, Category, Author, Updated date, Visibility badge (`Public` / `Club Members` / `Leaders Only`)
- Detail view: preview + open/download

---

## 5. Empty / Loading / Error States (Definition of Done)

Every screen implements:
- Loading skeleton/spinner
- Empty state + CTA
- Inline error (Red `#DC2626`) + retry
- Unauthorized → redirect `/login` or 403
- Mobile responsive (sidebar collapses)

---

## 6. Day 1–2 Build Progress

- [x] `A1-login`
- [x] `A2-Register`
- [x] `B1-Dashboard-Admin`
- [x] `B1-Dashboard-Student`
- [ ] `C1-Club-List`
- [ ] `C2-Club-Detail`
- [ ] `C3-Club-Form`
- [ ] `D1-Course-List`
- [ ] `D2-Course-Detail`
- [ ] `D3-Course-Form`
- [ ] `E1-Lecture-Form`
- [ ] `F1-GitHub-Settings`
- [ ] `G1-Assignment-Detail`
- [ ] `H1-Progress-Tracking`
- [ ] `I1-Knowledge-Transfer`

---

## 7. Open Questions for Nes (confirm before Day 4)

- [ ] Should students self-enroll in published courses, or via club leader/tech coordinator only?
- [ ] Can non-enrolled users view course details/lectures, or enrolled-only?
- [ ] Assignment submission in Phase 1: GitHub URL only, or also text/file upload?
- [ ] Notifications Phase 1 = in-app only? (confirm scope)
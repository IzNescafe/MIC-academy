# MIC Academy — UI Wireframes & Screen Specifications (v1)

**Author:** Min Khant Nyan Tun (Frontend / UI Lead)  
**Date:** 21 Dec 2026  
**Status:** Day 1–2 Core Wireframes Complete (10/15) — F1 done  
**Figma Link:** (https://www.figma.com/design/CrAMIefTsVFNc6mht4I4ZZ/MIC-Web?node-id=0-1&t=qUsxvmH0DnkzX9nO-1)
**Aligned Docs:** `docs/decisions-log.md`, `docs/rbac-matrix.md`, `docs/rls-policies.md`

---

## 1. Visual System — Agreed 17-Color Palette + Error Red

Based on Ply Gem Mastic Performance Metals palette, approved with Nes.

### Surfaces & Backgrounds
| Token | Color Name | Hex | Usage |
|---|---|---|---|
| `--bg-canvas` | 30° White | `#F4F3EF` | Main page background |
| `--bg-surface` | Linen | `#FAF6E8` | Topbar, cards, panels |
| `--bg-soft` | Cameo | `#FDF7DF` | Form containers / modals |
| `--bg-highlight` | Almond | `#EAE2C6` | Table headers, hover rows |
| `--bg-accent-soft` | Classic Cream | `#FBF3C9` | Info banners, selected nav soft |

### Borders & Muted Neutrals
| Token | Color Name | Hex | Usage |
|---|---|---|---|
| `--border-default` | Sandtone | `#D6C6A8` | Input & card borders |
| `--border-strong` | Wicker | `#BFB295` | Focus / active borders |
| `--neutral-muted` | Pebblestone Clay | `#B0AC97` | Disabled states, placeholder icons |
| `--neutral-slate` | Victorian Grey | `#9BA6AE` | Secondary badges, student role badge |
| `--neutral-stone` | English Wedgewood | `#848F91` | Metadata, helper text |

### Brand, Dark Structure & Accent
| Token | Color Name | Hex | Usage |
|---|---|---|---|
| `--sidebar-bg` | Dark Bronze | `#3E3A32` | Sidebar background, Admin badge |
| `--sidebar-active` | Evergreen | `#355E3B` | Active nav item, primary buttons, links |
| `--primary-hover` | Darkened Evergreen | `#27472C` | Hover state for primary actions |
| `--text-primary` | Black | `#111111` | Headings, main body text |
| `--text-muted` | Musket Brown | `#5B5342` | Labels, secondary text, cancel button |
| `--text-on-dark` | 30° White | `#F4F3EF` | Text on Dark Bronze / Evergreen |
| `--accent-warm` | Desert Sand | `#D4C7A9` | Badges, tags |
| `--accent-deep` | Royal Brown | `#3B322B` | Deep panels, code blocks |
| `--accent-charcoal` | Charcoal Grey | `#5B5D57` | Secondary dark surfaces |

### Semantic
| Token | Color | Hex | Usage |
|---|---|---|---|
| `--error` | Red | `#DC2626` | Validation errors, overdue, destructive actions |
| `--error-bg` | Soft Red | `#FEE2E2` | Error banner background |
| `--success` | Evergreen | `#355E3B` | Submitted, Passed, GitHub Connected |
| `--warning-bg` | Classic Cream | `#FBF3C9` | Pending, Due Soon |

**Readability rules:**
- Never place Black text on Dark Bronze, Royal Brown, or Evergreen — use `#F4F3EF`.
- Never use Sandtone / Wicker / Pebblestone Clay as text colors.
- Primary CTA = Evergreen `#355E3B` background + `#F4F3EF` text.
- Form inputs use `#FFFFFF` or `#FDF7DF`.

---

## 2. Roles & Navigation

Roles (6): `admin`, `club_leader`, `vice_leader`, `technical_coordinator`, `event_coordinator`, `student`.

> **`instructor` is NOT a role.** It is `courses.instructor_id = auth.uid()`. The assigned instructor must hold `club_leader`, `vice_leader`, or `technical_coordinator` in that course's club.

### Sidebar Layout (Implemented in Figma)
- Sidebar: `X = 0, Y = 0, W = 240, H = 1024`, Fill `#3E3A32`
- Brand text: `X = 24, Y = 24`, size `18`, Bold, `#F4F3EF`
- Nav icons: `X = 20`, `W = 19`, `H = 19`
- Nav labels: `X = 48`, size `14`, `#F4F3EF`
- Active highlight: `X = 12, W = 216, H = 36`, Radius `6`, Fill `#355E3B`
- Row rhythm: start `Y = 88`, spacing `44px`

### Sidebar Nav Matrix

| Nav Item | Route | Admin | Club Leader | Vice Leader | Tech Coord | Event Coord | Student |
|---|---|---|---|---|---|---|---|
| Dashboard | `/dashboard` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Clubs | `/clubs` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Courses | `/courses` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Assignments | `/assignments` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| GitHub | `/settings/github` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Progress | `/progress` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Knowledge | `/knowledge` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| My Enrollments | `/courses/my` | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Users | `/admin/users` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Settings | `/admin/settings` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |

### Role Badge Colors
| Role | Background | Text |
|---|---|---|
| `admin` | `#3E3A32` | `#FAF6E8` |
| `club_leader` | `#355E3B` | `#F4F3EF` |
| `vice_leader` | `#5B5342` | `#F4F3EF` |
| `technical_coordinator` | `#D4C7A9` | `#111111` |
| `event_coordinator` | `#FBF3C9` | `#111111` |
| `student` | `#9BA6AE` | `#111111` |

---

## 3. Completed Wireframes (Day 1)

### `A1-login`
- Frame: `1440 × 1024`, Fill `#F4F3EF`
- Card: `W = 400, H = 350`, `X = 520, Y = 332`, Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `12`
- Title `Sign In`: `X = 544, Y = 362`, size `24`, Bold, `#111111`
- Email input: `W = 352, H = 40, X = 544, Y = 400`, Fill `#FFFFFF`, Stroke `#D6C6A8`, Radius `6`, placeholder `Email` (`#5B5342`)
- Password input: `W = 352, H = 40, X = 544, Y = 455`, same style
- Button `Sign In`: `W = 352, H = 40, X = 544, Y = 520`, Fill `#355E3B`, Radius `6`, text `#F4F3EF`
- Link: `Don't have an account? Register` at `X = 544, Y = 580`, color `#355E3B`
- Error state placeholder: Red `#DC2626` inline message above button

### `A2-Register`
- Duplicated from `A1-login`, card `H = 470`, `Y = 270`
- Title `Register`
- Fields (`X = 544, W = 352, H = 40`): Full Name (`Y = 345`), Email (`Y = 400`), Password (`Y = 455`), Confirm Password (`Y = 510`)
- Button `Create Account`: `Y = 575`, Evergreen
- Link: `Already have an account? Sign In`: `Y = 630`
- Default role on signup = `student`

### `B1-Dashboard-Admin`
- Frame `1440 × 1024`, Fill `#F4F3EF`
- Sidebar Dark Bronze; active `Dashboard` Evergreen highlight; icons `X = 20`, labels `X = 48`
- Nav: Dashboard, Clubs, Courses, Assignments, GitHub, Progress, Knowledge, Users, Settings
- Topbar `X = 240, Y = 0, W = 1200, H = 64`, Fill `#FAF6E8`, bottom stroke `#D6C6A8`
- Title `Dashboard` at `X = 264, Y = 18`, size `18`, Bold
- Badge `Admin`: Dark Bronze pill `W = 86, H = 32, X = 1330, Y = 16`, text `#FAF6E8`
- Welcome `Welcome back, Admin`: `X = 264, Y = 96`, size `24`, Bold
- 4 Stat Cards (`W = 270, H = 110, Y = 150, X = 264 / 558 / 852 / 1146`): Total Users, Total Clubs, Total Courses, Active Enrollments

### `B1-Dashboard-Student`
- Same shell; sidebar removes `Users`/`Settings`, adds `My Enrollments`
- Badge `Student` (Victorian Grey `#9BA6AE`, Black text)
- Welcome `Welcome back, Student`
- Stat Cards: Enrolled Courses, Pending Assignments, Completed Lectures, GitHub Linked

---

## 4. Completed Wireframes (Day 2 — 6 of 9)

### `C1-Club-List` ✅
- Topbar title `Clubs`
- Action row: Search (`X = 264, W = 360, H = 40`), Filter `All Clubs ▾` (`X = 640, W = 160, H = 40`), `+ New Club` (`X = 1184, W = 160, H = 40`, Evergreen; Admin only)
- **7 existing MIIT clubs** in 3×3 grid, cards `W = 352, H = 180`, Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `8`:

| # | Club Name | X | Y |
|---|---|---|---|
| 1 | Software Development Club | `264` | `220` |
| 2 | Game Development Club | `640` | `220` |
| 3 | Cybersecurity Club | `1016` | `220` |
| 4 | Robotics & IoT Club | `264` | `424` |
| 5 | UI/UX Club | `640` | `424` |
| 6 | Web Development Club | `1016` | `424` |
| 7 | AI Club | `264` | `628` |

Each card: Club Name (`18`, Bold), short description (`13`, `#5B5342`), member badge `W = 100, H = 24` Fill `#D4C7A9`, `View Details →` (`#355E3B`).

### `C2-Club-Detail` ✅ (Software Development Club)
- Title `Software Development Club` (`X = 264, Y = 96`, size `24`, Bold)
- Subtitle `Category: Software Engineering · 45 Members` (`Y = 132`)
- Buttons: `Join Club` (`X = 1150, W = 120, H = 40`, Evergreen), `Edit Club` (`X = 1284, W = 110, H = 40`, Musket Brown)
- Tabs: `Overview` (active, Evergreen underline `X = 264, W = 64, H = 3, Y = 190`) | `Members` | `Events`
- Overview card: `W = 1080, H = 260, X = 264, Y = 216`, Linen fill, Sandtone stroke
- Members table card: `W = 1080, H = 300, X = 264, Y = 504`, header fill `#EAE2C6` (Almond)
- Table columns: Name / Club Role / Joined Date / Actions (admin/leader/vice only)

### `C3-Club-Form` ✅
- Topbar title `Create Club` / `Edit Club`
- Form card: `W = 1080, H = 720, X = 264, Y = 148`, Linen fill, Sandtone stroke, Radius `8`
- Fields: Club Name (req), Category, Description (textarea), Leader, Vice Leader, Technical Coordinator, Event Coordinator
- Buttons: `Save Club` (`X = 1044, Y = 780`, Evergreen), `Cancel` (`X = 920, Y = 780`, Musket Brown)
- Validation error style: `#DC2626` Red

### `D1-Course-List` ✅
- Topbar title `Courses`
- Action row: Search (`W = 360`), Filter `All Courses ▾` (`X = 640, W = 180`), `+ New Course` (`X = 1164, W = 180`, Evergreen; admin / club_leader / vice_leader / technical_coordinator)
- 6 Course Cards 3×2: `W = 352, H = 200`, Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `8`
- Card fields: Title, `Instructor: {name}`, description snippet, Lecture count badge `#D4C7A9`, Status badge (`Enrolled` Evergreen / `Open` Classic Cream), `View Course →`
- Grid X: `264 / 640 / 1016`; Grid Y: `220 / 444`

### `D2-Course-Detail` ✅
- Topbar title `Course Details`
- Header: Course Title (`X = 264, Y = 96`, size `24`, Bold); subtitle `Instructor: {name} · 8 Lectures · Enrolled` (`Y = 132`)
- Buttons: `Unenroll` / `Enroll` (`X = 1150, W = 120, H = 40`, Evergreen); `Edit Course` (`X = 1284, W = 120, H = 40`, Musket Brown)
- Tabs: `Lectures` (active) | `Assignments` | `Enrolled Students`; active underline `X = 264, W = 64, H = 3, Y = 190`; divider `W = 1080, H = 1, Y = 193`
- Lecture list card: `W = 1080, H = 420, X = 264, Y = 216`, Linen fill, Sandtone stroke, Radius `8`
- Card heading `Course Lectures` (`X = 288, Y = 236`, size `16`, Bold)
- **4 Lecture Rows** (no external link badge): each box `W = 1032, H = 64, X = 288`, Fill `#FFFFFF`, Stroke `#D6C6A8`, Radius `6`; Y = `276 / 352 / 428 / 504`
  - Row content: numbered title (`15`, Bold, `#111111`), subtext `Posted: {date} · PDF` or `· Video` (`12`, `#5B5342`), right link `View Lecture →` (`13`, Bold, `#355E3B`, `X = 1185`)
  - Example titles: `1. Introduction to Next.js & Supabase` (PDF), `2. TypeScript Basics for App Router` (Video), `3. Authentication & RLS Policies` (PDF), `4. Deploying to Vercel` (Video)
- `+ Add Lecture` button: `W = 160, H = 40, X = 1184, Y = 660`, Evergreen (instructor/admin only)

### `D3-Course-Form` ✅
- Topbar title `Create Course` / `Edit Course`
- Form card `W = 1080, H = 720, X = 264, Y = 148`
- Fields: Course Title (full width), Description (textarea), Instructor select (must hold club_leader / vice_leader / technical_coordinator in that club), Club select, Status (`Draft` / `Published`)
- Buttons: `Save Course` (`X = 1044, Y = 780`, Evergreen), `Cancel` (`X = 920, Y = 780`, Musket Brown)

### `E1-Lecture-Form` ✅ (In-App PDF/Video Upload)
- Topbar title `Add Lecture`
- Form heading `Add New Lecture`; subtitle `Fill in the lecture details below.`
- Form card `W = 1080, H = 680, X = 264, Y = 148`
- **Fields:**
  - Lecture Title (required, full width `W = 1016`, `Y = 264`)
  - Description (textarea `W = 1016, H = 80`, `Y = 348`)
  - **Material Type** select (`PDF File` / `Video`) at `X = 288, Y = 472, W = 496, H = 40`
  - **Upload File** area (dashed box) `X = 808, Y = 472, W = 496, H = 120`:
    - Text `📄 Drag & drop PDF or Video here`
    - Helper `or click to browse (Max 50MB PDF / 200MB Video)`
  - Optional `Video Embed URL` (`X = 288, Y = 634, W = 496, H = 40`) — placeholder `https://www.youtube.com/embed/...`
  - Date / Order (`X = 808, Y = 634, W = 496, H = 40`) — placeholder `20 Dec 2026`
- Buttons: `Save Lecture` (`X = 1034, Y = 736, W = 150, H = 40`, Evergreen), `Cancel` (`X = 900, Y = 736, W = 110, H = 40`, Musket Brown)

### `F1-GitHub-Settings` ✅
- Topbar title `GitHub Settings`
- Heading `GitHub Integration` (`X = 264, Y = 96`, size `24`, Bold); subtitle `Connect your GitHub account to submit assignments and track progress.` (`Y = 132`)
- **Connection Status card:** `W = 1080, H = 180, X = 264, Y = 176`, Linen fill, Sandtone stroke, Radius `8`
  - Heading `Connection Status` (`X = 288, Y = 196`, size `16`, Bold)
  - Status badge `Not Connected` (`W = 110, H = 28, X = 288, Y = 228`, Desert Sand `#D4C7A9`, Radius `4`)
  - Helper `Connect your GitHub account to link repositories to your submissions.` (`Y = 272`)
  - `Connect GitHub` button (`W = 180, H = 40, X = 1140, Y = 296`, Evergreen)
- **Connected Account Preview card (example state):** `W = 1080, H = 180, X = 264, Y = 380`
  - Heading `Connected Account (Example)` (`Y = 400`)
  - Account `@shonleizaw` (`X = 288, Y = 432`, size `15`, Bold)
  - Badge `Connected` (`W = 100, H = 24, X = 288, Y = 464`, Evergreen `#355E3B`, text `#F4F3EF`)
  - `Unlink` button (`W = 100, H = 40, X = 1220, Y = 430`, Red `#DC2626` — destructive action)
- **Linked Repositories section:** heading `Linked Repositories` (`X = 264, Y = 588`, size `18`, Bold); card `W = 1080, H = 160, X = 264, Y = 624`, Linen fill, Sandtone stroke
  - Empty state: `No repositories linked yet.` + `Once connected, your validated GitHub repositories will appear here.`
- **Token Security Info box:** `W = 1080, H = 90, X = 264, Y = 804`, Fill `#FBF3C9` (Classic Cream), Stroke `#D6C6A8`, Radius `8`
  - Heading `🔒 Token Security` (`X = 288, Y = 820`, size `14`, Bold)
  - Text `Your access token is stored server-side in a protected table (github_tokens) and is never sent to the browser.` (`X = 288, Y = 846`, size `13`, `#5B5342`)

---

## 5. Remaining Wireframes (Day 3)

### `G1-Assignment-Detail`
- **Student view:** Title, description, due date, GitHub Repo URL input (validated against connected account), submission status badge (`Not Submitted` / `Submitted` / `Graded`), Submit button
- **Instructor/Admin view:** list of student submissions + Grade/Feedback (only course instructor `courses.instructor_id = auth.uid()` or admin; RLS gates read access)
- Late submission flagged in `#DC2626`

### `H1-Progress-Tracking`
- **Student view:** progress bars per enrolled course, assignment completion table (own rows only per RLS `submissions_select_own`)
- **Admin/Instructor/Club Leaders view:** club/course-level progress overview (per RLS `submissions_select_instructor` / `submissions_select_club_leader`)

### `I1-Knowledge-Transfer`
- Header: `Knowledge Transfer`, Search, Category filter
- `+ Add Document` visible per RBAC: `admin`, `club_leader`, `vice_leader`, `technical_coordinator` (technical category), `event_coordinator` (event/archive docs)
- List/Grid: Title, Category, Author, Updated date, Visibility badge (`Public` `#D4C7A9`, `Club Members` `#9BA6AE`, `Leaders Only` `#3E3A32` + `#F4F3EF`)
- Detail view: preview + open/download link

---

## 6. Definition of Done — UI States (All Screens)

Every screen must implement:
1. **Loading state:** skeleton blocks or spinner
2. **Empty state:** friendly message + primary CTA
3. **Error state:** inline alert in `#DC2626` with retry
4. **Unauthorized state:** redirect to `/login` or 403 message
5. **Mobile responsive:** sidebar collapses to hamburger drawer; forms stack vertically

---

## 7. Build Progress Checklist

- [x] `A1-login`
- [x] `A2-Register`
- [x] `B1-Dashboard-Admin`
- [x] `B1-Dashboard-Student`
- [x] `C1-Club-List` (7 existing MIIT clubs)
- [x] `C2-Club-Detail` (Software Development Club)
- [x] `C3-Club-Form`
- [x] `D1-Course-List`
- [x] `D2-Course-Detail` (In-App View — no external badge)
- [x] `D3-Course-Form`
- [x] `E1-Lecture-Form` (PDF/Video Upload)
- [x] `F1-GitHub-Settings`
- [ ] `G1-Assignment-Detail`
- [ ] `H1-Progress-Tracking`
- [ ] `I1-Knowledge-Transfer`

---

## 8. Open Questions for Nes

- [ ] Supabase Storage limits: PDF `50 MB` / Video `200 MB`? Confirm on Day 4.
- [ ] Video upload vs embedded URL: allow both (upload optional, embed optional)?
- [ ] Can students self-enroll in published courses, or only via club leader/tech coordinator?
- [ ] Assignment submission Phase 1: GitHub URL only, or also text/file upload?
- [ ] Notification bell Phase 1 = in-app only?

---

## 9. Changelog

| Date | Change | Author |
|---|---|---|
| 19 Dec 2026 | Initial spec (A1, A2, B1) | Min Khant |
| 21 Dec 2026 | Added C1–F1; switched Lecture to In-App PDF/Video upload; 7 existing MIIT clubs; palette locked | Min Khant |

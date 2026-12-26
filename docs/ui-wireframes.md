# MIC Academy — UI Wireframes & Screen Specifications (v1)

**Author:** Min Khant Nyan Tun (Frontend / UI Lead)  
**Date:** 26 Dec 2026  
**Status:** All 15 Core Wireframes Complete (Day 1–4) — Aligned with RBAC & Decisions Log  
**Figma Link:** (https://www.figma.com/design/CrAMIefTsVFNc6mht4I4ZZ/MIC-Web?node-id=0-1&t=3zE6j4wKNvrFenb8-1)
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
| `--accent-warm` | Desert Sand | `#D4C7A9` | Badges, tags, tech coordinator badge |
| `--accent-deep` | Royal Brown | `#3B322B` | Deep panels, code blocks |
| `--accent-charcoal` | Charcoal Grey | `#5B5D57` | Secondary dark surfaces |

### Semantic
| Token | Color | Hex | Usage |
|---|---|---|---|
| `--error` | Red | `#DC2626` | Form validation errors, overdue, destructive actions |
| `--error-bg` | Soft Red | `#FEE2E2` | Error banner background |
| `--success` | Evergreen | `#355E3B` | Submitted, Passed, GitHub Connected |
| `--warning-bg` | Classic Cream | `#FBF3C9` | Pending, Due Soon (use Musket Brown text) |

**Readability rules:**
- Never place Black text on Dark Bronze, Royal Brown, or Evergreen — use `#F4F3EF` instead.
- Never use Sandtone / Wicker / Pebblestone Clay as text colors — borders/surfaces only.
- Primary CTA = Evergreen `#355E3B` background + `#F4F3EF` text.
- Form inputs use `#FFFFFF` or `#FDF7DF` for clarity.

---

## 2. Roles & Navigation (Aligned with `decisions-log.md` #5 & `rbac-matrix.md`)

Roles (6):
1. `admin`
2. `club_leader`
3. `vice_leader`
4. `technical_coordinator`
5. `event_coordinator`
6. `student`

> **`instructor` is NOT a role.** It is a course-level assignment: `courses.instructor_id = auth.uid()`.  
> The assigned instructor must hold `club_leader`, `vice_leader`, or `technical_coordinator` in that course's club.

### Sidebar Layout (Implemented in Figma)
- Sidebar rectangle: `X = 0`, `Y = 0`, `W = 240`, `H = 1024`, Fill `#3E3A32`
- Brand text `MIC Academy`: `X = 24`, `Y = 24`, size `18`, Bold, `#F4F3EF`
- Nav icons: `X = 20`, `W = 19`, `H = 19`
- Nav labels: `X = 48`, size `14`, `#F4F3EF`
- Active row highlight: `X = 12`, `W = 216`, `H = 36`, Corner radius `6`, Fill `#355E3B`
- Row vertical rhythm: start `Y = 88`, spacing `44px` per item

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

### Role Badge Colors (Topbar / Profile)
| Role | Background | Text |
|---|---|---|
| `admin` | `#3E3A32` (Dark Bronze) | `#FAF6E8` (Linen) |
| `club_leader` | `#355E3B` (Evergreen) | `#F4F3EF` |
| `vice_leader` | `#5B5342` (Musket Brown) | `#F4F3EF` |
| `technical_coordinator` | `#D4C7A9` (Desert Sand) | `#111111` |
| `event_coordinator` | `#FBF3C9` (Classic Cream) | `#111111` |
| `student` | `#9BA6AE` (Victorian Grey) | `#111111` |

---

## 3. Completed Wireframes (Day 1)

### `A1-login`
- Frame: `1440 × 1024`, Fill `#F4F3EF`
- Card: `W = 400`, `H = 350`, centered (`X = 520`, `Y = 332`), Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `12`
- Title `Sign In`: `X = 544`, `Y = 362`, size `24`, Bold, `#111111`
- Email input: `W = 352`, `H = 40`, `X = 544`, `Y = 400`, Fill `#FFFFFF`, Stroke `#D6C6A8`, Radius `6`, placeholder `Email` (`#5B5342`)
- Password input: `W = 352`, `H = 40`, `X = 544`, `Y = 455`, same style, placeholder `Password`
- Button `Sign In`: `W = 352`, `H = 40`, `X = 544`, `Y = 520`, Fill `#355E3B`, Radius `6`, text `#F4F3EF`
- Link: `Don't have an account? Register` at `X = 544`, `Y = 580`, color `#355E3B`
- Error state: Red `#DC2626` inline message above button when credentials invalid

### `A2-Register`
- Duplicated from `A1-login`, card height increased to `470`, card `Y = 270`
- Title `Register`
- Fields (all `X = 544`, `W = 352`, `H = 40`, white fill, Sandtone stroke, radius 6):
  - Full Name: `Y = 345`
  - Email: `Y = 400`
  - Password: `Y = 455`
  - Confirm Password: `Y = 510`
- Button `Create Account`: `Y = 575`, Fill `#355E3B`, text `#F4F3EF`
- Link: `Already have an account? Sign In`: `Y = 630`, color `#355E3B`
- Default role on signup = `student`

### `B1-Dashboard-Admin`
- Frame `1440 × 1024`, Fill `#F4F3EF`
- Sidebar (`W = 240`, `H = 1024`, Fill `#3E3A32`):
  - Icons at `X = 20` (`19 × 19`), labels at `X = 48`
  - Active item `Dashboard`: Evergreen highlight box `X = 12`, `Y = 88`, `W = 216`, `H = 36`, Radius `6`
  - Nav items: Dashboard, Clubs, Courses, Assignments, GitHub, Progress, Knowledge, Users, Settings
- Topbar (`X = 240`, `Y = 0`, `W = 1200`, `H = 64`, Fill `#FAF6E8`, bottom stroke `#D6C6A8`):
  - Left title `Dashboard` at `X = 264`, `Y = 18`, size `18`, Bold, `#111111`
  - Right badge `Admin`: Dark Bronze pill (`W = 86`, `H = 32`, `X = 1330`, `Y = 16`, Radius `16`), text `#FAF6E8`
- Welcome header `Welcome back, Admin`: `X = 264`, `Y = 96`, size `24`, Bold, `#111111`
- 4 Stat Cards (`W = 270`, `H = 110`, `Y = 150`, X = `264 / 558 / 852 / 1146`, Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `8`):
  - Labels (`#5B5342`, size 14): `Total Users`, `Total Clubs`, `Total Courses`, `Active Enrollments`
  - Values: `—` (`#111111`, size 28, Bold)

### `B1-Dashboard-Student`
- Duplicated from `B1-Dashboard-Admin`
- Sidebar removes `Users` and `Settings`; adds `My Enrollments`
- Topbar badge: `Student` (Victorian Grey `#9BA6AE`, Black text)
- Welcome header: `Welcome back, Student`
- 4 Stat Cards labels: `Enrolled Courses`, `Pending Assignments`, `Completed Lectures`, `GitHub Linked`

---

## 4. Day 2–4 Core Wireframes (Completed)

### `C1-Club-List`
- Topbar title: `Clubs`
- Action row (`Y = 148`):
  - Search input: `X = 264`, `W = 360`, `H = 40`, Fill `#FFFFFF`, Stroke `#D6C6A8`, Radius `6`, placeholder `Search clubs...` (`#5B5342`)
  - Filter dropdown: `X = 640`, `W = 160`, `H = 40`, Fill `#FAF6E8`, Stroke `#D6C6A8`, text `All Clubs ▾`
  - `+ New Club` button (visible to `admin` + `club_leader` per `rbac-matrix.md`): `X = 1184`, `W = 160`, `H = 40`, Fill `#355E3B`, text `#F4F3EF`
- Club Cards 3×3 grid (7 existing MIIT clubs):
  - Card: `W = 352`, `H = 180`, Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `8`
  - X positions: `264`, `640`, `1016`
  - Y positions: `220`, `424`, `628`
  - Inside each card:
    - Club Name: size `18`, Bold, `#111111`
    - Category / description snippet: size `13`, `#5B5342`
    - Member count badge: `W = 100`, `H = 24`, Fill `#D4C7A9` (Desert Sand), text `#111111`
    - `View Details →` link: size `14`, Bold, `#355E3B`
  - Empty state: `No clubs found.`

**7 Existing Clubs:**
1. Software Development Club (`264, 220`) — `Projects, coding practice, team builds` — `45 Members`
2. Game Development Club (`640, 220`) — `Unity, game jams, indie projects` — `30 Members`
3. Cybersecurity Club (`1016, 220`) — `CTF, network security, ethical hacking` — `25 Members`
4. Robotics & IoT Club (`264, 424`) — `Arduino, sensors, hardware builds` — `22 Members`
5. UI/UX Club (`640, 424`) — `Design systems, Figma, user research` — `28 Members`
6. Web Development Club (`1016, 424`) — `Next.js, React, full-stack projects` — `40 Members`
7. AI Club (`264, 628`) — `Machine learning, Python, data science` — `35 Members`

### `C2-Club-Detail`
- Header row: `Software Development Club` (`X = 264, Y = 96`, size `24`, Bold)
  - Subtitle: `Category: Software Engineering · 45 Members` (`Y = 132`, size `14`, `#5B5342`)
  - Buttons: `Join Club` (Evergreen, `X = 1150, Y = 100`), `Edit Club` (Musket Brown, `X = 1284, Y = 100`)
- Tabs: `Overview` | `Members` | `Events` at `Y = 168`; active underline Evergreen `W = 64, H = 3, Y = 190`; divider `Y = 193`
- Overview Card: `W = 1080`, `H = 260`, `X = 264`, `Y = 216` — `About this club`, description, leadership info, `Active Club` badge (`#D4C7A9`)
- Members Table Card: `W = 1080`, `H = 300`, `X = 264`, `Y = 504`
  - Header Row: `W = 1080`, `H = 36`, Fill `#EAE2C6` — columns: `Name`, `Club Role`, `Joined Date`, `Actions`
  - Example rows: Shon Lei Zaw (`club_leader`), Min Khant Nyan Tun (`technical_coordinator`), Student Name (`student`)
  - Manage actions visible only to `admin`, `club_leader`, `vice_leader`

### `C3-Club-Form`
- Card container: `X = 264`, `Y = 148`, `W = 1080`, `H = 720`, Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `8`
- Fields:
  - Club Name (`X = 288, Y = 264, W = 496, H = 40`)
  - Category (`X = 808, Y = 264, W = 496, H = 40`)
  - Description textarea (`X = 288, Y = 348, W = 1016, H = 96`)
  - Club Leader (`X = 288, Y = 488, W = 496, H = 40`)
  - Vice Leader (`X = 808, Y = 488, W = 496, H = 40`)
  - Technical Coordinator (`X = 288, Y = 572, W = 496, H = 40`)
  - Event Coordinator (`X = 808, Y = 572, W = 496, H = 40`)
- Buttons: `Save Club` (`X = 1044, Y = 780, W = 140, H = 40`, Evergreen), `Cancel` (`X = 920, Y = 780, W = 110, H = 40`, Musket Brown)
- Validation error style: `#DC2626` Red

### `D1-Course-List`
- Topbar title: `Courses`
- Action row (`Y = 148`):
  - Search input (`X = 264`, `W = 360`, `H = 40`)
  - Filter dropdown (`All Courses ▾`) at `X = 640`, `W = 180`
  - `+ New Course` button (`X = 1164`, `W = 180`, Evergreen) — visible to `admin`, `club_leader`, `vice_leader`, `technical_coordinator`
- Course Cards 3×2:
  - `W = 352`, `H = 200`, Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `8`
  - X: `264 / 640 / 1016`, Y: `220 / 444`
  - Inside: Title (`18px` Bold), Instructor (`13px` `#5B5342`), Description snippet (`13px`), Badges (`8 Lectures` `#D4C7A9`; status `Enrolled` `#355E3B` or `Open` `#FBF3C9`), `View Course →` (`#355E3B`)
  - 6 sample courses listed in Figma

### `D2-Course-Detail` *(Updated per Decisions Log #10)*
- Header: `Web Development Fundamentals` (`X = 264, Y = 96`), subtitle `Instructor: Shon Lei Zaw · 8 Lectures · Enrolled`
- Buttons: `Unenroll` (Evergreen `X = 1150, Y = 100`), `Edit Course` (Musket Brown `X = 1284, Y = 100`)
- Tabs: `Lectures` | `Assignments` | `Enrolled Students` (`Y = 168`)
- Lecture List Card: `W = 1080, H = 420, X = 264, Y = 216` — heading `Course Lectures`
  - 4 Lecture Rows (`W = 1032, H = 64`, white, Sandtone border):
    - Title, `Posted: date · PDF` or `Posted: date · Video`
    - Material Type Badge (`PDF` → `#D4C7A9`, `Video` → `#3E3A32` + `#F4F3EF`)
    - `View Lecture →` link (in-app viewer, NOT external link)
- `+ Add Lecture` button (`X = 1184, Y = 660, W = 160, H = 40`, Evergreen)

### `D3-Course-Form`
- Duplicated from `C3-Club-Form`, fields reduced:
  - Course Title (full width `X = 288, Y = 264, W = 1016`)
  - Description textarea (`Y = 348, H = 96`)
  - Instructor select (`X = 288, Y = 488, W = 496`) — must hold `club_leader` / `vice_leader` / `technical_coordinator` in the club
  - Club select (`X = 808, Y = 488, W = 496`)
  - Status (`Draft` / `Published`) at `X = 288, Y = 572, W = 496`
- Buttons: `Save Course` (Evergreen), `Cancel` (Musket Brown)

### `E1-Lecture-Form` *(Updated per Decisions Log #10)*
- Duplicated from `D3-Course-Form`, card height reduced to `640`
- Fields:
  - Lecture Title (`X = 288, Y = 264, W = 1016`)
  - Description (`Y = 348, H = 80`)
  - Material Type (`PDF File ▾` / `Video File ▾`) at `X = 288, Y = 472, W = 496`
  - Upload File Area (Supabase Storage) at `X = 808, Y = 472, W = 496, H = 80` — `Drag & drop PDF or Video here · or click to browse (Max 50MB PDF / 200MB Video)`
  - Validation Error example: `Lecture Title is required` in Red `#DC2626` at `Y = 304`
  - Description field: `Y = 348`
  - Optional Video Embed URL (`X = 288, Y = 580, W = 1016`) — `https://www.youtube.com/embed/... (optional)`
  - Date / Order (`X = 288, Y = 660, W = 496`) — `20 Dec 2026`
- Buttons: `Save Lecture` (Evergreen `X = 1034, Y = 720`), `Cancel` (`X = 900, Y = 720`)
- Note: `Lectures stored in-app via Supabase Storage. PDF (50MB) / Video (200MB) limits confirmed Day 4. External embed URL optional.`

### `F1-GitHub-Settings`
- Header: `GitHub Integration` (`X = 264, Y = 96`), subtitle
- Status Card: `W = 1080, H = 160, X = 264, Y = 168`
  - `Connection Status` (`Y = 188`)
  - State text: `Not Connected` (`#DC2626`) or `Connected as @username` (`#355E3B`)
  - Button `Connect GitHub` (`X = 1140, Y = 228, W = 180, H = 40`, Evergreen) / `Unlink` (`X = 1220`, Musket Brown)
- Linked Repositories Card: `W = 1080, H = 260, X = 264, Y = 352`
  - Empty state: `No repositories linked yet. Connect GitHub to get started.`
  - OR repo row (`W = 1032, H = 60`) with `Linked` badge
- Token Security Info Banner: `W = 1080, H = 96, X = 264, Y = 636`, Fill `#FBF3C9` (Classic Cream)
  - `🔒 Token Security` + `Your access token is stored server-side in github_tokens and is never sent to the browser.`

### `G1-Assignment-Detail`
- Header: `Assignment 1: Build a Landing Page` (`X = 264, Y = 96`), subtitle `Course: Web Development Fundamentals · Due: 31 Dec 2026`
- Description Card: `W = 1080, H = 160, X = 264, Y = 168`
- Submission Card: `W = 1080, H = 340, X = 264, Y = 352`
  - `Your Submission` heading + status `Not Submitted` (`#DC2626`)
  - Label `GitHub Repository URL *` (`Y = 416`)
  - Input (`X = 288, Y = 442, W = 1016, H = 40`) placeholder `https://github.com/username/repo-name`
  - Button `Submit Assignment` (`X = 1124, Y = 504, W = 180, H = 40`, Evergreen)
  - Notes: repo visibility + late submission flagged in Red `#DC2626`
- Optional Instructor View Section: Student Submissions table (`X = 264, Y = 716, W = 1080, H = 280`) — columns Student, GitHub Repo, Status, Grade

### `H1-Progress-Tracking`
- Topbar title: `My Progress`
- Header + subtitle (`X = 264, Y = 96`)
- 3 Summary Cards (`W = 344, H = 100, Y = 168`):
  - `2 Enrolled Courses` / `50% Avg Progress`
  - `1 Pending Assignment` / `1 Completed`
  - `6 / 12 Lectures` / `Completed`
- Course Progress Card: `W = 1080, H = 320, X = 264, Y = 288`
  - 2 course rows with progress bars (`W = 1032, H = 12`, bg `#D6C6A8`, fill 50% `#355E3B`) + `50%` label
- Assignment Status Table Card: `W = 1080, H = 260, X = 264, Y = 632`
  - Header Row (Almond) — columns: Assignment, Course, Due Date, Status
  - Row 1: `Assignment 1: Build a Landing Page` | `Web Dev Fundamentals` | `31 Dec 2026` | `Submitted` (`#355E3B`)
  - Row 2: `Assignment 2: Database Schema` | `Database Design` | `05 Jan 2027` | `Pending` (`#DC2626`)

### `I1-Knowledge-Transfer`
- Header: `Knowledge Transfer` (`X = 264, Y = 96`), subtitle
- Action row (`Y = 168`): Search input (`X = 264, W = 360`), Category filter (`All Categories ▾`, `X = 640, W = 180`), `+ Add Document` button (`X = 1164, W = 180`, Evergreen) — visible per RBAC
- Document Cards 3×2 (`W = 352, H = 180`, Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `8`; X `264 / 640 / 1016`, Y `240 / 444`)
  - Title, Category · version, Description snippet, Visibility badge, `View Document →` link
  - Visibility badge colors:
    - `Public` → `#D4C7A9` bg, `#111111` text
    - `Club Members` → `#9BA6AE` bg, `#111111` text
    - `Leaders Only` → `#3E3A32` bg, `#F4F3EF` text
  - 5 sample docs:
    1. Git Workflow Guide (Technical · v1.0) — Public
    2. Club Event Planning Checklist (Event · v1.0) — Club Members
    3. Next.js Setup & Deployment (Technical · v1.0) — Public
    4. Club Budget Template (Admin · v1.0) — Leaders Only
    5. Figma Design System Notes (Design · v1.0) — Public

---

## 5. Definition of Done — UI States (All Screens)

Every screen must implement:
1. **Loading state:** skeleton blocks or spinner
2. **Empty state:** friendly message + primary CTA (e.g., `No courses yet`)
3. **Error state:** inline alert in `#DC2626` with retry
4. **Unauthorized state:** redirect to `/login` or 403 message
5. **Mobile responsive:** sidebar collapses to hamburger drawer; forms stack vertically

---

## 6. Day 1–4 Build Progress

- [x] `A1-login`
- [x] `A2-Register`
- [x] `B1-Dashboard-Admin`
- [x] `B1-Dashboard-Student`
- [x] `C1-Club-List`
- [x] `C2-Club-Detail`
- [x] `C3-Club-Form`
- [x] `D1-Course-List`
- [x] `D2-Course-Detail`
- [x] `D3-Course-Form`
- [x] `E1-Lecture-Form`
- [x] `F1-GitHub-Settings`
- [x] `G1-Assignment-Detail`
- [x] `H1-Progress-Tracking`
- [x] `I1-Knowledge-Transfer`

---

## 7. Resolved Decisions (from Decisions Log #11)

- [x] **Student self-enroll:** Yes — students can self-enroll in any `is_published` course.
- [x] **Non-enrolled access:** Course detail = public (to authenticated users); lectures = enrolled-only (or public if course `is_published`).
- [x] **Assignment submission (Phase 1):** GitHub repository URL only. No text/file upload.
- [x] **Notifications (Phase 1):** In-app only. Outlook email notifications deferred to Phase 2 (Week 11).# MIC Academy — UI Wireframes & Screen Specifications (v1)

**Author:** Min Khant Nyan Tun (Frontend / UI Lead)  
**Date:** 26 Dec 2026  
**Status:** All 15 Core Wireframes Complete (Day 1–4) — Aligned with RBAC & Decisions Log  
**Figma Link:** [PASTE YOUR FIGMA LINK HERE]  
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
| `--accent-warm` | Desert Sand | `#D4C7A9` | Badges, tags, tech coordinator badge |
| `--accent-deep` | Royal Brown | `#3B322B` | Deep panels, code blocks |
| `--accent-charcoal` | Charcoal Grey | `#5B5D57` | Secondary dark surfaces |

### Semantic
| Token | Color | Hex | Usage |
|---|---|---|---|
| `--error` | Red | `#DC2626` | Form validation errors, overdue, destructive actions |
| `--error-bg` | Soft Red | `#FEE2E2` | Error banner background |
| `--success` | Evergreen | `#355E3B` | Submitted, Passed, GitHub Connected |
| `--warning-bg` | Classic Cream | `#FBF3C9` | Pending, Due Soon (use Musket Brown text) |

**Readability rules:**
- Never place Black text on Dark Bronze, Royal Brown, or Evergreen — use `#F4F3EF` instead.
- Never use Sandtone / Wicker / Pebblestone Clay as text colors — borders/surfaces only.
- Primary CTA = Evergreen `#355E3B` background + `#F4F3EF` text.
- Form inputs use `#FFFFFF` or `#FDF7DF` for clarity.

---

## 2. Roles & Navigation (Aligned with `decisions-log.md` #5 & `rbac-matrix.md`)

Roles (6):
1. `admin`
2. `club_leader`
3. `vice_leader`
4. `technical_coordinator`
5. `event_coordinator`
6. `student`

> **`instructor` is NOT a role.** It is a course-level assignment: `courses.instructor_id = auth.uid()`.  
> The assigned instructor must hold `club_leader`, `vice_leader`, or `technical_coordinator` in that course's club.

### Sidebar Layout (Implemented in Figma)
- Sidebar rectangle: `X = 0`, `Y = 0`, `W = 240`, `H = 1024`, Fill `#3E3A32`
- Brand text `MIC Academy`: `X = 24`, `Y = 24`, size `18`, Bold, `#F4F3EF`
- Nav icons: `X = 20`, `W = 19`, `H = 19`
- Nav labels: `X = 48`, size `14`, `#F4F3EF`
- Active row highlight: `X = 12`, `W = 216`, `H = 36`, Corner radius `6`, Fill `#355E3B`
- Row vertical rhythm: start `Y = 88`, spacing `44px` per item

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

### Role Badge Colors (Topbar / Profile)
| Role | Background | Text |
|---|---|---|
| `admin` | `#3E3A32` (Dark Bronze) | `#FAF6E8` (Linen) |
| `club_leader` | `#355E3B` (Evergreen) | `#F4F3EF` |
| `vice_leader` | `#5B5342` (Musket Brown) | `#F4F3EF` |
| `technical_coordinator` | `#D4C7A9` (Desert Sand) | `#111111` |
| `event_coordinator` | `#FBF3C9` (Classic Cream) | `#111111` |
| `student` | `#9BA6AE` (Victorian Grey) | `#111111` |

---

## 3. Completed Wireframes (Day 1)

### `A1-login`
- Frame: `1440 × 1024`, Fill `#F4F3EF`
- Card: `W = 400`, `H = 350`, centered (`X = 520`, `Y = 332`), Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `12`
- Title `Sign In`: `X = 544`, `Y = 362`, size `24`, Bold, `#111111`
- Email input: `W = 352`, `H = 40`, `X = 544`, `Y = 400`, Fill `#FFFFFF`, Stroke `#D6C6A8`, Radius `6`, placeholder `Email` (`#5B5342`)
- Password input: `W = 352`, `H = 40`, `X = 544`, `Y = 455`, same style, placeholder `Password`
- Button `Sign In`: `W = 352`, `H = 40`, `X = 544`, `Y = 520`, Fill `#355E3B`, Radius `6`, text `#F4F3EF`
- Link: `Don't have an account? Register` at `X = 544`, `Y = 580`, color `#355E3B`
- Error state: Red `#DC2626` inline message above button when credentials invalid

### `A2-Register`
- Duplicated from `A1-login`, card height increased to `470`, card `Y = 270`
- Title `Register`
- Fields (all `X = 544`, `W = 352`, `H = 40`, white fill, Sandtone stroke, radius 6):
  - Full Name: `Y = 345`
  - Email: `Y = 400`
  - Password: `Y = 455`
  - Confirm Password: `Y = 510`
- Button `Create Account`: `Y = 575`, Fill `#355E3B`, text `#F4F3EF`
- Link: `Already have an account? Sign In`: `Y = 630`, color `#355E3B`
- Default role on signup = `student`

### `B1-Dashboard-Admin`
- Frame `1440 × 1024`, Fill `#F4F3EF`
- Sidebar (`W = 240`, `H = 1024`, Fill `#3E3A32`):
  - Icons at `X = 20` (`19 × 19`), labels at `X = 48`
  - Active item `Dashboard`: Evergreen highlight box `X = 12`, `Y = 88`, `W = 216`, `H = 36`, Radius `6`
  - Nav items: Dashboard, Clubs, Courses, Assignments, GitHub, Progress, Knowledge, Users, Settings
- Topbar (`X = 240`, `Y = 0`, `W = 1200`, `H = 64`, Fill `#FAF6E8`, bottom stroke `#D6C6A8`):
  - Left title `Dashboard` at `X = 264`, `Y = 18`, size `18`, Bold, `#111111`
  - Right badge `Admin`: Dark Bronze pill (`W = 86`, `H = 32`, `X = 1330`, `Y = 16`, Radius `16`), text `#FAF6E8`
- Welcome header `Welcome back, Admin`: `X = 264`, `Y = 96`, size `24`, Bold, `#111111`
- 4 Stat Cards (`W = 270`, `H = 110`, `Y = 150`, X = `264 / 558 / 852 / 1146`, Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `8`):
  - Labels (`#5B5342`, size 14): `Total Users`, `Total Clubs`, `Total Courses`, `Active Enrollments`
  - Values: `—` (`#111111`, size 28, Bold)

### `B1-Dashboard-Student`
- Duplicated from `B1-Dashboard-Admin`
- Sidebar removes `Users` and `Settings`; adds `My Enrollments`
- Topbar badge: `Student` (Victorian Grey `#9BA6AE`, Black text)
- Welcome header: `Welcome back, Student`
- 4 Stat Cards labels: `Enrolled Courses`, `Pending Assignments`, `Completed Lectures`, `GitHub Linked`

---

## 4. Day 2–4 Core Wireframes (Completed)

### `C1-Club-List`
- Topbar title: `Clubs`
- Action row (`Y = 148`):
  - Search input: `X = 264`, `W = 360`, `H = 40`, Fill `#FFFFFF`, Stroke `#D6C6A8`, Radius `6`, placeholder `Search clubs...` (`#5B5342`)
  - Filter dropdown: `X = 640`, `W = 160`, `H = 40`, Fill `#FAF6E8`, Stroke `#D6C6A8`, text `All Clubs ▾`
  - `+ New Club` button (visible to `admin` + `club_leader` per `rbac-matrix.md`): `X = 1184`, `W = 160`, `H = 40`, Fill `#355E3B`, text `#F4F3EF`
- Club Cards 3×3 grid (7 existing MIIT clubs):
  - Card: `W = 352`, `H = 180`, Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `8`
  - X positions: `264`, `640`, `1016`
  - Y positions: `220`, `424`, `628`
  - Inside each card:
    - Club Name: size `18`, Bold, `#111111`
    - Category / description snippet: size `13`, `#5B5342`
    - Member count badge: `W = 100`, `H = 24`, Fill `#D4C7A9` (Desert Sand), text `#111111`
    - `View Details →` link: size `14`, Bold, `#355E3B`
  - Empty state: `No clubs found.`

**7 Existing Clubs:**
1. Software Development Club (`264, 220`) — `Projects, coding practice, team builds` — `45 Members`
2. Game Development Club (`640, 220`) — `Unity, game jams, indie projects` — `30 Members`
3. Cybersecurity Club (`1016, 220`) — `CTF, network security, ethical hacking` — `25 Members`
4. Robotics & IoT Club (`264, 424`) — `Arduino, sensors, hardware builds` — `22 Members`
5. UI/UX Club (`640, 424`) — `Design systems, Figma, user research` — `28 Members`
6. Web Development Club (`1016, 424`) — `Next.js, React, full-stack projects` — `40 Members`
7. AI Club (`264, 628`) — `Machine learning, Python, data science` — `35 Members`

### `C2-Club-Detail`
- Header row: `Software Development Club` (`X = 264, Y = 96`, size `24`, Bold)
  - Subtitle: `Category: Software Engineering · 45 Members` (`Y = 132`, size `14`, `#5B5342`)
  - Buttons: `Join Club` (Evergreen, `X = 1150, Y = 100`), `Edit Club` (Musket Brown, `X = 1284, Y = 100`)
- Tabs: `Overview` | `Members` | `Events` at `Y = 168`; active underline Evergreen `W = 64, H = 3, Y = 190`; divider `Y = 193`
- Overview Card: `W = 1080`, `H = 260`, `X = 264`, `Y = 216` — `About this club`, description, leadership info, `Active Club` badge (`#D4C7A9`)
- Members Table Card: `W = 1080`, `H = 300`, `X = 264`, `Y = 504`
  - Header Row: `W = 1080`, `H = 36`, Fill `#EAE2C6` — columns: `Name`, `Club Role`, `Joined Date`, `Actions`
  - Example rows: Shon Lei Zaw (`club_leader`), Min Khant Nyan Tun (`technical_coordinator`), Student Name (`student`)
  - Manage actions visible only to `admin`, `club_leader`, `vice_leader`

### `C3-Club-Form`
- Card container: `X = 264`, `Y = 148`, `W = 1080`, `H = 720`, Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `8`
- Fields:
  - Club Name (`X = 288, Y = 264, W = 496, H = 40`)
  - Category (`X = 808, Y = 264, W = 496, H = 40`)
  - Description textarea (`X = 288, Y = 348, W = 1016, H = 96`)
  - Club Leader (`X = 288, Y = 488, W = 496, H = 40`)
  - Vice Leader (`X = 808, Y = 488, W = 496, H = 40`)
  - Technical Coordinator (`X = 288, Y = 572, W = 496, H = 40`)
  - Event Coordinator (`X = 808, Y = 572, W = 496, H = 40`)
- Buttons: `Save Club` (`X = 1044, Y = 780, W = 140, H = 40`, Evergreen), `Cancel` (`X = 920, Y = 780, W = 110, H = 40`, Musket Brown)
- Validation error style: `#DC2626` Red

### `D1-Course-List`
- Topbar title: `Courses`
- Action row (`Y = 148`):
  - Search input (`X = 264`, `W = 360`, `H = 40`)
  - Filter dropdown (`All Courses ▾`) at `X = 640`, `W = 180`
  - `+ New Course` button (`X = 1164`, `W = 180`, Evergreen) — visible to `admin`, `club_leader`, `vice_leader`, `technical_coordinator`
- Course Cards 3×2:
  - `W = 352`, `H = 200`, Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `8`
  - X: `264 / 640 / 1016`, Y: `220 / 444`
  - Inside: Title (`18px` Bold), Instructor (`13px` `#5B5342`), Description snippet (`13px`), Badges (`8 Lectures` `#D4C7A9`; status `Enrolled` `#355E3B` or `Open` `#FBF3C9`), `View Course →` (`#355E3B`)
  - 6 sample courses listed in Figma

### `D2-Course-Detail` *(Updated per Decisions Log #10)*
- Header: `Web Development Fundamentals` (`X = 264, Y = 96`), subtitle `Instructor: Shon Lei Zaw · 8 Lectures · Enrolled`
- Buttons: `Unenroll` (Evergreen `X = 1150, Y = 100`), `Edit Course` (Musket Brown `X = 1284, Y = 100`)
- Tabs: `Lectures` | `Assignments` | `Enrolled Students` (`Y = 168`)
- Lecture List Card: `W = 1080, H = 420, X = 264, Y = 216` — heading `Course Lectures`
  - 4 Lecture Rows (`W = 1032, H = 64`, white, Sandtone border):
    - Title, `Posted: date · PDF` or `Posted: date · Video`
    - Material Type Badge (`PDF` → `#D4C7A9`, `Video` → `#3E3A32` + `#F4F3EF`)
    - `View Lecture →` link (in-app viewer, NOT external link)
- `+ Add Lecture` button (`X = 1184, Y = 660, W = 160, H = 40`, Evergreen)

### `D3-Course-Form`
- Duplicated from `C3-Club-Form`, fields reduced:
  - Course Title (full width `X = 288, Y = 264, W = 1016`)
  - Description textarea (`Y = 348, H = 96`)
  - Instructor select (`X = 288, Y = 488, W = 496`) — must hold `club_leader` / `vice_leader` / `technical_coordinator` in the club
  - Club select (`X = 808, Y = 488, W = 496`)
  - Status (`Draft` / `Published`) at `X = 288, Y = 572, W = 496`
- Buttons: `Save Course` (Evergreen), `Cancel` (Musket Brown)

### `E1-Lecture-Form` *(Updated per Decisions Log #10)*
- Duplicated from `D3-Course-Form`, card height reduced to `640`
- Fields:
  - Lecture Title (`X = 288, Y = 264, W = 1016`)
  - Description (`Y = 348, H = 80`)
  - Material Type (`PDF ▾` / `Video ▾`) at `X = 288, Y = 472, W = 496`
  - File Upload Area (Supabase Storage) at `X = 808, Y = 472, W = 496, H = 80` — `Drag & drop PDF or Video (max 50MB / 200MB)`
  - Optional Video Embed URL (`X = 288, Y = 580, W = 1016`) — `https://youtube.com/... (optional)`
  - Date / Order (`X = 288, Y = 660, W = 496`)
- Buttons: `Save Lecture` (Evergreen `X = 1034, Y = 720`), `Cancel` (`X = 900, Y = 720`)
- Note: `Lectures stored in-app via Supabase Storage. PDF (50MB) / Video (200MB) limits confirmed Day 4. External embed URL optional.`

### `F1-GitHub-Settings`
- Header: `GitHub Integration` (`X = 264, Y = 96`), subtitle
- Status Card: `W = 1080, H = 160, X = 264, Y = 168`
  - `Connection Status` (`Y = 188`)
  - State text: `Not Connected` (`#DC2626`) or `Connected as @username` (`#355E3B`)
  - Button `Connect GitHub` (`X = 1140, Y = 228, W = 180, H = 40`, Evergreen) / `Unlink` (`X = 1220`, Musket Brown)
- Linked Repositories Card: `W = 1080, H = 260, X = 264, Y = 352`
  - Empty state: `No repositories linked yet. Connect GitHub to get started.`
  - OR repo row (`W = 1032, H = 60`) with `Linked` badge
- Token Security Info Banner: `W = 1080, H = 96, X = 264, Y = 636`, Fill `#FBF3C9` (Classic Cream)
  - `🔒 Token Security` + `Your access token is stored server-side in github_tokens and is never sent to the browser.`

### `G1-Assignment-Detail`
- Header: `Assignment 1: Build a Landing Page` (`X = 264, Y = 96`), subtitle `Course: Web Development Fundamentals · Due: 31 Dec 2026`
- Description Card: `W = 1080, H = 160, X = 264, Y = 168`
- Submission Card: `W = 1080, H = 340, X = 264, Y = 352`
  - `Your Submission` heading + status `Not Submitted` (`#DC2626`)
  - Label `GitHub Repository URL *` (`Y = 416`)
  - Input (`X = 288, Y = 442, W = 1016, H = 40`) placeholder `https://github.com/username/repo-name`
  - Button `Submit Assignment` (`X = 1124, Y = 504, W = 180, H = 40`, Evergreen)
  - Notes: repo visibility + late submission flagged in Red `#DC2626`
- Optional Instructor View Section: Student Submissions table (`X = 264, Y = 716, W = 1080, H = 280`) — columns Student, GitHub Repo, Status, Grade

### `H1-Progress-Tracking`
- Topbar title: `My Progress`
- Header + subtitle (`X = 264, Y = 96`)
- 3 Summary Cards (`W = 344, H = 100, Y = 168`):
  - `2 Enrolled Courses` / `50% Avg Progress`
  - `1 Pending Assignment` / `1 Completed`
  - `6 / 12 Lectures` / `Completed`
- Course Progress Card: `W = 1080, H = 320, X = 264, Y = 288`
  - 2 course rows with progress bars (`W = 1032, H = 12`, bg `#D6C6A8`, fill 50% `#355E3B`) + `50%` label
- Assignment Status Table Card: `W = 1080, H = 260, X = 264, Y = 632`
  - Header Row (Almond) — columns: Assignment, Course, Due Date, Status
  - Row 1: `Assignment 1: Build a Landing Page` | `Web Dev Fundamentals` | `31 Dec 2026` | `Submitted` (`#355E3B`)
  - Row 2: `Assignment 2: Database Schema` | `Database Design` | `05 Jan 2027` | `Pending` (`#DC2626`)

### `I1-Knowledge-Transfer`
- Header: `Knowledge Transfer` (`X = 264, Y = 96`), subtitle
- Action row (`Y = 168`): Search input (`X = 264, W = 360`), Category filter (`All Categories ▾`, `X = 640, W = 180`), `+ Add Document` button (`X = 1164, W = 180`, Evergreen) — visible per RBAC
- Document Cards 3×2 (`W = 352, H = 180`, Fill `#FAF6E8`, Stroke `#D6C6A8`, Radius `8`; X `264 / 640 / 1016`, Y `240 / 444`)
  - Title, Category · version, Description snippet, Visibility badge, `View Document →` link
  - Visibility badge colors:
    - `Public` → `#D4C7A9` bg, `#111111` text
    - `Club Members` → `#9BA6AE` bg, `#111111` text
    - `Leaders Only` → `#3E3A32` bg, `#F4F3EF` text
  - 5 sample docs:
    1. Git Workflow Guide (Technical · v1.0) — Public
    2. Club Event Planning Checklist (Event · v1.0) — Club Members
    3. Next.js Setup & Deployment (Technical · v1.0) — Public
    4. Club Budget Template (Admin · v1.0) — Leaders Only
    5. Figma Design System Notes (Design · v1.0) — Public

---

## 5. Definition of Done — UI States (All Screens)

Every screen must implement:
1. **Loading state:** skeleton blocks or spinner
2. **Empty state:** friendly message + primary CTA (e.g., `No courses yet`)
3. **Error state:** inline alert in `#DC2626` with retry
4. **Unauthorized state:** redirect to `/login` or 403 message
5. **Mobile responsive:** sidebar collapses to hamburger drawer; forms stack vertically

---

## 6. Day 1–4 Build Progress

- [x] `A1-login`
- [x] `A2-Register`
- [x] `B1-Dashboard-Admin`
- [x] `B1-Dashboard-Student`
- [x] `C1-Club-List`
- [x] `C2-Club-Detail`
- [x] `C3-Club-Form`
- [x] `D1-Course-List`
- [x] `D2-Course-Detail`
- [x] `D3-Course-Form`
- [x] `E1-Lecture-Form`
- [x] `F1-GitHub-Settings`
- [x] `G1-Assignment-Detail`
- [x] `H1-Progress-Tracking`
- [x] `I1-Knowledge-Transfer`

---

## 7. Resolved Decisions (from Decisions Log #11)

- [x] **Student self-enroll:** Yes — students can self-enroll in any `is_published` course.
- [x] **Non-enrolled access:** Course detail = public (to authenticated users); lectures = enrolled-only (or public if course `is_published`).
- [x] **Assignment submission (Phase 1):** GitHub repository URL only. No text/file upload.
- [x] **Notifications (Phase 1):** In-app only. Outlook email notifications deferred to Phase 2 (Week 11).
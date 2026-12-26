# MIC Academy — Development Roadmap

**Project:** MIC Academy — Cloud-Based Learning Management System
**Period:** 19 Dec 2026 → 24 Mar 2027
**Team:** Shon Lei Zaw (Nes) — Technical Lead, Min Khant Nyan Tun — Full-Stack Developer
**Methodology:** Agile / Iterative SDLC
**Workload split:** Nes 70% / Min Khant 30%

> Source: Master Plan §5 (Development Roadmap), §6 (Responsibility Matrix), and Official Milestones.
> Both developers are full-stack. Primary ownership defines responsibility, not exclusivity.

---

## Official Milestones

| # | Milestone | Date | Description |
|---|---|---|---|
| 1 | Project Kickoff | 19 Dec 2026 | Planning, architecture, initial setup |
| 2 | Internal Midterm Freeze | 11 Jan 2027 | Feature freeze and demonstration preparation |
| 3 | Midterm Deadline | 18 Jan 2027 | 50% development milestone |
| 4 | Internal Final Freeze | 17 Mar 2027 | All features complete, testing and documentation |
| 5 | Final Deadline | 24 Mar 2027 | Final demonstration and submission |

---

## Phase 1 — Midterm Development

**Internal freeze:** 11 Jan 2027 · **Official midterm:** 18 Jan 2027

### Week 1: 19–25 Dec 2026 — Requirement Analysis & System Design

- Finalize project requirements
- Identify user roles
- Define system functionalities
- Create UI/UX wireframes
- Design database ERD
- Create GitHub repository
- Configure Next.js project
- Configure Supabase
- Establish Git branching workflow

**Deliverables:** Requirement specification, System architecture, Database ERD, Initial UI design, Working project setup

### Week 2: 26 Dec 2026 – 1 Jan 2027 — Authentication & Dashboard

- Implement registration and login
- Implement authentication sessions
- Create user profiles
- Implement role-based access control
- Create dashboard layouts
- Create navigation components
- Connect frontend with Supabase

**Deliverables:** Working authentication, User profile management, Role-based dashboard

### Week 3: 2–8 Jan 2027 — Club & Course Management

- Implement club CRUD
- Implement club membership
- Implement course CRUD
- Implement course enrollment
- Create club dashboard
- Create course listing and detail pages
- Implement basic authorization

**Deliverables:** Working club management, Working course management, Database integration

### Week 4: 9–11 Jan 2027 — Lecture Management & Midterm Integration

- Implement lecture management
- Implement learning resource management
- Configure PDF and file uploads
- Add video resource links
- Integrate all completed modules
- Fix critical bugs
- Prepare demonstration data

**Deliverables:** Functional core LMS, Cloud-hosted application, Midterm demonstration

### 12–18 Jan 2027 — Midterm Buffer & Presentation

- Perform final regression testing
- Prepare presentation slides
- Prepare project documentation
- Demonstrate system functionality
- Collect supervisor feedback

---

## Phase 2 — Final Development

**Internal freeze:** 17 Mar 2027 · **Official final:** 24 Mar 2027

### Week 5: 19–25 Jan 2027 — Assignment Management

- Assignment creation
- Assignment editing
- Deadline management
- Assignment listing
- Assignment detail pages
- Instructor assignment dashboard

**Deliverables:** Assignment management system

### Week 6: 26 Jan – 1 Feb 2027 — Student Submission System

- Implement submission forms
- Implement repository URL submission
- Implement submission status
- Implement submission history
- Implement instructor review interface

**Deliverables:** Functional assignment submission system

### Week 7: 2–8 Feb 2027 — GitHub Integration

- Configure GitHub OAuth
- Connect student GitHub accounts
- Retrieve GitHub profile information
- Retrieve authorized repository information
- Implement repository validation
- Integrate GitHub with assignment submissions

**Deliverables:** GitHub-connected assignment workflow

### Week 8: 9–15 Feb 2027 — Submission Review & Feedback

- Instructor submission review
- Feedback management
- Score management
- Submission status updates
- GitHub repository information display

**Deliverables:** Complete assignment review workflow

### Week 9: 16–22 Feb 2027 — Learning Progress Tracking

- Lecture completion tracking
- Course completion calculations
- Assignment progress tracking
- Student progress dashboard
- Instructor progress dashboard

**Deliverables:** Learning progress management system

### Week 10: 23 Feb – 1 Mar 2027 — Knowledge Transfer & Club Documentation

- Create knowledge repository
- Implement document categorization
- Upload technical documentation
- Implement leadership guidelines
- Implement archived resources
- Add access permissions

**Deliverables:** Club knowledge transfer system

### Week 11: 2–8 Mar 2027 — Notifications & System Integration

- Implement notification management (in-app)
- Assignment deadline notifications
- Course update notifications
- **Email notifications (Outlook) — send to student Outlook email via Resend/SMTP**
- Integrate all modules
- Improve navigation
- Improve responsive layouts

**Deliverables:** Fully integrated application

### Week 12: 9–15 Mar 2027 — Testing & Security

- Functional testing
- API testing
- Database testing
- Authentication testing
- Authorization testing
- GitHub integration testing
- Responsive testing
- Bug fixing

**Deliverables:** Tested application, Bug report, Security review

### 16–17 Mar 2027 — Internal Final Freeze

- Complete remaining critical fixes
- Finalize cloud deployment
- Verify database backups
- Finalize project documentation
- Prepare final demonstration

**Deliverables:** Final release candidate

### 18–24 Mar 2027 — Final Buffer & Submission

- Final regression testing
- Prepare presentation slides
- Prepare demonstration scenarios
- Review project report
- Perform final presentation

**Deliverables:** Final project submission, Cloud-deployed MIC Academy

---

## Responsibility Matrix

| Module | Shon Lei Zaw (Nes) | Min Khant Nyan Tun |
|---|---|---|
| Architecture | Lead | Collaborate |
| Authentication | Backend | Frontend |
| User Management | API and RBAC | UI |
| Club Management | Database and API | UI and Integration |
| Course Management | Backend | Frontend |
| Lecture Management | Storage and API | UI |
| Assignment | Backend Logic | Frontend |
| GitHub Integration | OAuth and API | Repository UI |
| Progress Tracking | Database and Logic | Dashboard |
| Knowledge Transfer | Backend and Security | Frontend |
| Notifications | Backend + Email (Outlook) | Frontend |
| Testing | API and Security | Functional and UI |
| Deployment | Lead | Collaborate |
| Documentation | Collaborate | Collaborate |

**Both developers must contribute to every major module.**

---

## Scope Management

### Priority 1 — Must Have
Authentication · Role-based access control · Club management · Course management · Lecture management · Assignment management · GitHub integration · Cloud deployment

### Priority 2 — Should Have
Learning progress tracking · Knowledge transfer · Instructor feedback · Notifications (in-app + Outlook email in Week 11)

### Priority 3 — Optional (do not start before 17 Mar internal freeze)
Gamification · Leaderboards · Advanced analytics · Certificate generation · Real-time chat

---

## Final Completion Criteria

The project is complete when:

1. Authentication works correctly
2. Role-based permissions work correctly
3. Club management works
4. Course management works
5. Lecture and resource management works
6. Assignment creation and submission work
7. GitHub integration works
8. Instructor feedback works
9. Learning progress is tracked
10. Knowledge documentation is accessible
11. Cloud deployment is stable
12. Critical bugs are resolved
13. Technical documentation is complete
14. Final demonstration is ready
15. **Notifications work (in-app + Outlook email)**

---

## Changelog

| Date | Change | Author |
|---|---|---|
| 20 Dec 2026 | Initial roadmap committed (from Master Plan §5–§6) | Nes |
| 21 Dec 2026 | Workload split updated to 70/30 (Nes/Min Khant) | Nes |
| 26 Dec 2026 | Added Outlook email notifications to Week 11 (Phase 2); updated Scope Management and Completion Criteria | Nes |

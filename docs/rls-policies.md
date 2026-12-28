# MIC Academy — RLS Policy Drafts (v1)

**Date:** 28 Dec 2026
**Author:** Shon Lei Zaw (Nes)
**Status:** Updated — reflects club-membership enrollment, publish status, GitHub validation
**Scope:** `submissions`, `github_accounts`, `knowledge_documents`, `course_enrollments`, `club_members`, `courses`

> These are **drafts**. Real migrations written on Day 4 (22 Dec 2026).
> Every policy must trace to a row in `docs/rbac-matrix.md`.

---

## Day 4 Migration Notes (read before converting)

1. **Enable RLS** on every table before policies take effect:
   ```sql
   ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
   ALTER TABLE github_accounts ENABLE ROW LEVEL SECURITY;
   ALTER TABLE knowledge_documents ENABLE ROW LEVEL SECURITY;
   ALTER TABLE github_tokens ENABLE ROW LEVEL SECURITY;
   ALTER TABLE course_enrollments ENABLE ROW LEVEL SECURITY;
   ALTER TABLE club_members ENABLE ROW LEVEL SECURITY;
   ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
   ```
2. **`github_tokens` CREATE TABLE** moves to the **schema migration**. The RLS migration keeps only `ALTER TABLE github_tokens ENABLE ROW LEVEL SECURITY;` with **no policies** (service role only).
3. **Helper functions** (`is_admin`, `is_club_member`, `has_club_role`) must be created **before** the policies that reference them.
4. **`is_course_instructor` helper is intentionally omitted.** Inline `c.instructor_id = auth.uid()` is used.
5. **`auth.role() = 'authenticated'`** — Supabase helper.

---

## Helper functions (create at top of RLS migration)

```sql
-- Is the current user an admin?
CREATE OR REPLACE FUNCTION is_admin(uid uuid)
RETURNS boolean LANGUAGE sql STABLE AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    JOIN roles r ON r.id = p.role_id
    WHERE p.id = uid AND r.name = 'admin'
  );
$$;

-- Is the current user an active member of a club?
CREATE OR REPLACE FUNCTION is_club_member(uid uuid, cid uuid)
RETURNS boolean LANGUAGE sql STABLE AS $$
  SELECT EXISTS (
    SELECT 1 FROM club_members
    WHERE user_id = uid AND club_id = cid AND is_active = true
  );
$$;

-- Does the current user hold one of the given roles in a club?
CREATE OR REPLACE FUNCTION has_club_role(uid uuid, cid uuid, role_names text[])
RETURNS boolean LANGUAGE sql STABLE AS $$
  SELECT EXISTS (
    SELECT 1 FROM club_members cm
    JOIN roles r ON r.id = cm.role_id
    WHERE cm.user_id = uid
      AND cm.club_id = cid
      AND cm.is_active = true
      AND r.name = ANY(role_names)
  );
$$;
```

---

## 1. `submissions`

### SELECT

```sql
-- Students: read own submissions
CREATE POLICY "submissions_select_own"
ON submissions FOR SELECT
USING (auth.uid() = student_id);

-- Instructors (course owner): read submissions for own courses
CREATE POLICY "submissions_select_instructor"
ON submissions FOR SELECT
USING (EXISTS (
  SELECT 1 FROM assignments a
  JOIN courses c ON c.id = a.course_id
  WHERE a.id = submissions.assignment_id
    AND c.instructor_id = auth.uid()
));

-- Club leaders/coordinators: read submissions in their club
CREATE POLICY "submissions_select_club_leader"
ON submissions FOR SELECT
USING (EXISTS (
  SELECT 1 FROM assignments a
  JOIN courses c ON c.id = a.course_id
  WHERE a.id = submissions.assignment_id
    AND has_club_role(auth.uid(), c.club_id,
        ARRAY['club_leader','vice_leader','technical_coordinator'])
));

-- Admins: read all
CREATE POLICY "submissions_select_admin"
ON submissions FOR SELECT
USING (is_admin(auth.uid()));
```

### INSERT

```sql
-- Students: insert own submission, only for enrolled courses
CREATE POLICY "submissions_insert_own"
ON submissions FOR INSERT
WITH CHECK (
  auth.uid() = student_id
  AND EXISTS (
    SELECT 1 FROM assignments a
    JOIN course_enrollments ce ON ce.course_id = a.course_id
    WHERE a.id = assignment_id
      AND ce.student_id = auth.uid()
  )
);
```

### UPDATE

```sql
-- Students: update own submission before it is graded
CREATE POLICY "submissions_update_own"
ON submissions FOR UPDATE
USING (auth.uid() = student_id AND status = 'submitted')
WITH CHECK (auth.uid() = student_id);

-- Instructors (course owner): grade submissions for own courses
CREATE POLICY "submissions_update_instructor"
ON submissions FOR UPDATE
USING (EXISTS (
  SELECT 1 FROM assignments a
  JOIN courses c ON c.id = a.course_id
  WHERE a.id = submissions.assignment_id
    AND c.instructor_id = auth.uid()
))
WITH CHECK (EXISTS (
  SELECT 1 FROM assignments a
  JOIN courses c ON c.id = a.course_id
  WHERE a.id = submissions.assignment_id
    AND c.instructor_id = auth.uid()
));
```

### DELETE

```sql
-- No client DELETE policy. Deletion via service role (admin tooling) only.
```

---

## 2. `github_accounts`

### ⚠️ Token protection decision: Option A (separate table)

`access_token` lives in `github_tokens`, **not** `github_accounts`. `github_tokens` has RLS enabled with **no policies** → client can never read/write. Service role only.

**Schema migration note:**
```sql
CREATE TABLE github_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid UNIQUE REFERENCES profiles(id) ON DELETE CASCADE,
  access_token text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz
);
ALTER TABLE github_tokens ENABLE ROW LEVEL SECURITY;
```

### SELECT

```sql
CREATE POLICY "github_accounts_select_own"
ON github_accounts FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "github_accounts_select_admin"
ON github_accounts FOR SELECT
USING (is_admin(auth.uid()));
```

### INSERT

```sql
CREATE POLICY "github_accounts_insert_own"
ON github_accounts FOR INSERT
WITH CHECK (auth.uid() = user_id);
```

### UPDATE

```sql
CREATE POLICY "github_accounts_update_own"
ON github_accounts FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);
```

### DELETE

```sql
CREATE POLICY "github_accounts_delete_own"
ON github_accounts FOR DELETE
USING (auth.uid() = user_id);
```

---

## 3. `knowledge_documents`

### SELECT

```sql
CREATE POLICY "knowledge_select_public"
ON knowledge_documents FOR SELECT
USING (visibility = 'public' AND auth.role() = 'authenticated');

CREATE POLICY "knowledge_select_club_members"
ON knowledge_documents FOR SELECT
USING (
  visibility = 'club_members'
  AND is_club_member(auth.uid(), club_id)
);

CREATE POLICY "knowledge_select_leaders"
ON knowledge_documents FOR SELECT
USING (
  visibility = 'leaders_only'
  AND has_club_role(auth.uid(), club_id,
      ARRAY['club_leader','vice_leader','technical_coordinator','event_coordinator'])
);

CREATE POLICY "knowledge_select_admin"
ON knowledge_documents FOR SELECT
USING (is_admin(auth.uid()));
```

### INSERT

```sql
CREATE POLICY "knowledge_insert_leaders"
ON knowledge_documents FOR INSERT
WITH CHECK (
  has_club_role(auth.uid(), club_id,
    ARRAY['club_leader','vice_leader','technical_coordinator','event_coordinator'])
);
```

### UPDATE

```sql
CREATE POLICY "knowledge_update_uploader_or_leader"
ON knowledge_documents FOR UPDATE
USING (
  uploaded_by = auth.uid()
  OR has_club_role(auth.uid(), club_id, ARRAY['club_leader','vice_leader'])
)
WITH CHECK (
  uploaded_by = auth.uid()
  OR has_club_role(auth.uid(), club_id, ARRAY['club_leader','vice_leader'])
);
```

### DELETE

```sql
CREATE POLICY "knowledge_delete_leader"
ON knowledge_documents FOR DELETE
USING (
  has_club_role(auth.uid(), club_id, ARRAY['club_leader','vice_leader'])
);
```

---

## 4. `course_enrollments` — Club Membership Enrollment Rule

### SELECT

```sql
-- Students: read own enrollments
CREATE POLICY "enrollments_select_own"
ON course_enrollments FOR SELECT
USING (auth.uid() = student_id);

-- Instructors: read enrollments for own courses
CREATE POLICY "enrollments_select_instructor"
ON course_enrollments FOR SELECT
USING (EXISTS (
  SELECT 1 FROM courses c
  WHERE c.id = course_enrollments.course_id
    AND c.instructor_id = auth.uid()
));

-- Club leaders/coordinators: read enrollments in their club
CREATE POLICY "enrollments_select_club_leader"
ON course_enrollments FOR SELECT
USING (EXISTS (
  SELECT 1 FROM courses c
  WHERE c.id = course_enrollments.course_id
    AND has_club_role(auth.uid(), c.club_id,
        ARRAY['club_leader','vice_leader','technical_coordinator'])
));

-- Admins: read all
CREATE POLICY "enrollments_select_admin"
ON course_enrollments FOR SELECT
USING (is_admin(auth.uid()));
```

### INSERT

```sql
-- Students: enroll only if active club member and course is published
CREATE POLICY "enrollments_insert_club_member"
ON course_enrollments FOR INSERT
WITH CHECK (
  auth.uid() = student_id
  AND EXISTS (
    SELECT 1 FROM courses c
    JOIN club_members cm ON cm.club_id = c.club_id
    WHERE c.id = course_id
      AND c.is_published = true
      AND cm.user_id = auth.uid()
      AND cm.is_active = true
  )
);
```

### DELETE

```sql
-- Students: unenroll own enrollment
CREATE POLICY "enrollments_delete_own"
ON course_enrollments FOR DELETE
USING (auth.uid() = student_id);

-- Admins: delete any enrollment
CREATE POLICY "enrollments_delete_admin"
ON course_enrollments FOR DELETE
USING (is_admin(auth.uid()));
```

---

## 5. `club_members` — Self-Join & Management

### SELECT

```sql
-- Authenticated users can view club members (for club pages)
CREATE POLICY "club_members_select_authenticated"
ON club_members FOR SELECT
USING (auth.role() = 'authenticated');
```

### INSERT

```sql
-- Students: self-join a club with student role
CREATE POLICY "club_members_self_join"
ON club_members FOR INSERT
WITH CHECK (
  auth.uid() = user_id
  AND role_id = (SELECT id FROM roles WHERE name = 'student')
);

-- Leaders/admins: add members to their club
CREATE POLICY "club_members_insert_leaders"
ON club_members FOR INSERT
WITH CHECK (
  has_club_role(auth.uid(), club_id,
    ARRAY['club_leader','vice_leader'])
  OR is_admin(auth.uid())
);
```

### UPDATE

```sql
-- Leaders/admins: update member roles in their club
CREATE POLICY "club_members_update_leaders"
ON club_members FOR UPDATE
USING (
  has_club_role(auth.uid(), club_id,
    ARRAY['club_leader','vice_leader'])
  OR is_admin(auth.uid())
)
WITH CHECK (
  has_club_role(auth.uid(), club_id,
    ARRAY['club_leader','vice_leader'])
  OR is_admin(auth.uid())
);

-- Students: leave own membership (set is_active = false)
CREATE POLICY "club_members_leave_own"
ON club_members FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);
```

### DELETE

```sql
-- Leaders/admins: remove members from their club
CREATE POLICY "club_members_delete_leaders"
ON club_members FOR DELETE
USING (
  has_club_role(auth.uid(), club_id,
    ARRAY['club_leader','vice_leader'])
  OR is_admin(auth.uid())
);
```

---

## 6. `courses` — Publish Status Visibility

### SELECT

```sql
-- Students: view published courses in their clubs only
CREATE POLICY "courses_select_student"
ON courses FOR SELECT
USING (
  auth.role() = 'authenticated'
  AND (
    is_published = true
    OR EXISTS (
      SELECT 1 FROM club_members cm
      WHERE cm.club_id = courses.club_id
        AND cm.user_id = auth.uid()
        AND cm.is_active = true
        AND cm.role_id IN (
          SELECT id FROM roles WHERE name IN (
            'admin','club_leader','vice_leader','technical_coordinator','event_coordinator'
          )
        )
    )
  )
);
```

### INSERT / UPDATE / DELETE

```sql
-- Leaders/admins can manage courses
CREATE POLICY "courses_insert_leaders"
ON courses FOR INSERT
WITH CHECK (
  is_admin(auth.uid())
  OR has_club_role(auth.uid(), club_id,
      ARRAY['club_leader','vice_leader','technical_coordinator'])
);

CREATE POLICY "courses_update_instructor_or_admin"
ON courses FOR UPDATE
USING (
  instructor_id = auth.uid()
  OR is_admin(auth.uid())
  OR has_club_role(auth.uid(), club_id, ARRAY['club_leader','vice_leader'])
);

CREATE POLICY "courses_delete_admin"
ON courses FOR DELETE
USING (is_admin(auth.uid()));
```

---

## Policy → RBAC traceability

| Policy | RBAC row | Role / condition |
|---|---|---|
| `submissions_select_own` | Submit assignment | student (own rows) |
| `submissions_select_instructor` | Grade submission | `courses.instructor_id = auth.uid()` |
| `submissions_select_club_leader` | View all progress (own club) | club_leader, vice_leader, tech_coord |
| `submissions_select_admin` | Admin bypass | admin |
| `submissions_insert_own` | Submit assignment | student (enrolled only) |
| `submissions_update_own` | Submit assignment | student (before graded) |
| `submissions_update_instructor` | Grade submission | `courses.instructor_id = auth.uid()` |
| `github_accounts_select_own` | Connect GitHub account | all authenticated |
| `github_accounts_select_admin` | Admin bypass | admin |
| `github_accounts_insert_own` | Connect GitHub account | all authenticated |
| `github_accounts_update_own` | Connect GitHub account | all authenticated |
| `github_accounts_delete_own` | Connect GitHub account | all authenticated |
| `knowledge_select_public` | View knowledge docs | all authenticated |
| `knowledge_select_club_members` | View knowledge docs | club members |
| `knowledge_select_leaders` | View knowledge docs | leaders + coordinators |
| `knowledge_select_admin` | Admin bypass | admin |
| `knowledge_insert_leaders` | Manage knowledge docs | leaders + coordinators |
| `knowledge_update_uploader_or_leader` | Manage knowledge docs | uploader OR leaders |
| `knowledge_delete_leader` | Manage knowledge docs | leaders |
| `enrollments_select_own` | Enroll in course | student (own rows) |
| `enrollments_select_instructor` | View enrollments | instructor |
| `enrollments_select_club_leader` | View enrollments | leaders + coordinators |
| `enrollments_select_admin` | Admin bypass | admin |
| `enrollments_insert_club_member` | Enroll in course | student + club member + published |
| `enrollments_delete_own` | Unenroll | student (own rows) |
| `enrollments_delete_admin` | Admin bypass | admin |
| `club_members_select_authenticated` | View club members | all authenticated |
| `club_members_self_join` | Join club | student (self) |
| `club_members_insert_leaders` | Manage club members | leaders + admins |
| `club_members_update_leaders` | Manage club members | leaders + admins |
| `club_members_leave_own` | Leave club | student (own row) |
| `club_members_delete_leaders` | Manage club members | leaders + admins |
| `courses_select_student` | View course | student (club member + published) |
| `courses_insert_leaders` | Create course | leaders + coordinators + admin |
| `courses_update_instructor_or_admin` | Edit own course | instructor + admin + leaders |
| `courses_delete_admin` | Delete/archive course | admin |

---

## Notes

- **RLS is row-level, not column-level.** Column protection for `access_token` is handled by moving it to `github_tokens`.
- **`auth.role() = 'authenticated'`** — blocks anonymous access even on `public` visibility.
- **Service role bypasses RLS.** All admin tooling and the GitHub OAuth callback run server-side with service role. Never expose the service role key to the client.
- **Helper functions** (`is_admin`, `is_club_member`, `has_club_role`) must be created **before** the policies that reference them.
- **Instructor = course-level assignment.** No `instructor` role exists. RLS checks `courses.instructor_id = auth.uid()`.
- **Club membership + publish status** — Student can view/enroll only published courses in their clubs.
- **Self-join** — Student can insert own `club_members` row with student role.

---

## Changelog

| Date | Change | Author |
|---|---|---|
| 20 Dec 2026 | Initial v1 | Nes |
| 20 Dec 2026 | Removed `instructor` role; added `WITH CHECK` to instructor grade + knowledge update policies; added Day 4 migration notes | Nes |
| 28 Dec 2026 | Added `course_enrollments` (club membership enrollment), `club_members` (self-join), `courses` (publish status) policies | Nes |

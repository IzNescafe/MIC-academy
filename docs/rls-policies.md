# MIC Academy — RLS Policy Drafts (v1)

**Date:** 20 Dec 2026
**Author:** Shon Lei Zaw (Nes)
**Status:** Draft — to be converted to SQL migrations on Day 4 (22 Dec 2026)
**Scope:** 3 sensitive tables: `submissions`, `github_accounts`, `knowledge_documents`
**Roles:** 6 — `admin`, `club_leader`, `vice_leader`, `technical_coordinator`, `event_coordinator`, `student`
**Instructor:** NOT a role — course-level assignment via `courses.instructor_id`

> These are **drafts**. Real migrations written on Day 4.
> Every policy must trace to a row in `docs/rbac-matrix.md`.

---

## Day 4 Migration Notes (read before converting)

1. **Enable RLS** on every table before policies take effect:
   ```sql
   ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
   ALTER TABLE github_accounts ENABLE ROW LEVEL SECURITY;
   ALTER TABLE knowledge_documents ENABLE ROW LEVEL SECURITY;
   ALTER TABLE github_tokens ENABLE ROW LEVEL SECURITY;
   ```
2. **`github_tokens` CREATE TABLE** moves to the **schema migration** (`0001_initial_schema.sql`). The RLS migration (`0002_rls_policies.sql`) keeps only `ALTER TABLE github_tokens ENABLE ROW LEVEL SECURITY;` with **no policies** (service role only).
3. **Helper functions** (`is_admin`, `is_club_member`, `has_club_role`) must be created **before** the policies that reference them — put them at the top of `0002_rls_policies.sql`.
4. **`is_course_instructor` helper is intentionally omitted.** Inline `c.instructor_id = auth.uid()` is used in two policies for clarity. Add the helper later if a third usage appears.
5. **`auth.role() = 'authenticated'`** — Supabase helper; returns `'authenticated'`, `'anon'`, or `'service_role'`.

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

**Schema migration note (Day 4):**
```sql
-- Move this CREATE TABLE to 0001_initial_schema.sql
CREATE TABLE github_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid UNIQUE REFERENCES profiles(id) ON DELETE CASCADE,
  access_token text NOT NULL,  -- encrypted at app level
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz
);
-- In 0002_rls_policies.sql:
ALTER TABLE github_tokens ENABLE ROW LEVEL SECURITY;
-- No policies → service role only.
```

### SELECT

```sql
-- Users: read own GitHub connection metadata
CREATE POLICY "github_accounts_select_own"
ON github_accounts FOR SELECT
USING (auth.uid() = user_id);

-- Admins: read all (support)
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
-- Public docs: any authenticated user
CREATE POLICY "knowledge_select_public"
ON knowledge_documents FOR SELECT
USING (visibility = 'public' AND auth.role() = 'authenticated');

-- Club members: club_members visibility
CREATE POLICY "knowledge_select_club_members"
ON knowledge_documents FOR SELECT
USING (
  visibility = 'club_members'
  AND is_club_member(auth.uid(), club_id)
);

-- Leaders/coordinators: leaders_only visibility
CREATE POLICY "knowledge_select_leaders"
ON knowledge_documents FOR SELECT
USING (
  visibility = 'leaders_only'
  AND has_club_role(auth.uid(), club_id,
      ARRAY['club_leader','vice_leader','technical_coordinator','event_coordinator'])
);

-- Admins: read all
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

---

## Notes

- **RLS is row-level, not column-level.** Column protection for `access_token` is handled by moving it to `github_tokens` (Option A).
- **`auth.role() = 'authenticated'`** — blocks anonymous access even on `public` visibility.
- **Service role bypasses RLS.** All admin tooling and the GitHub OAuth callback run server-side with service role. Never expose the service role key to the client.
- **Helper functions** (`is_admin`, `is_club_member`, `has_club_role`) must be created **before** the policies that reference them.
- **Instructor = course-level assignment.** No `instructor` role exists. RLS checks `courses.instructor_id = auth.uid()`.

---

## Changelog

| Date | Change | Author |
|---|---|---|
| 20 Dec 2026 | Initial v1 | Nes |
| 20 Dec 2026 | Removed `instructor` role; added `WITH CHECK` to instructor grade + knowledge update policies; added Day 4 migration notes | Nes |
```
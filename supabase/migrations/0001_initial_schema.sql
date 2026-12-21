-- MIC Academy — Initial Schema
-- Tables: roles, profiles, clubs, club_members

CREATE TABLE roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar UNIQUE NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name varchar NOT NULL,
  email varchar UNIQUE NOT NULL,
  avatar_url text,
  roll_number varchar,
  role_id uuid REFERENCES roles(id) ON DELETE RESTRICT,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz
);

CREATE TABLE clubs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar UNIQUE NOT NULL,
  slug varchar UNIQUE,
  description text,
  logo_url text,
  created_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz
);

CREATE TABLE club_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid REFERENCES clubs(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  role_id uuid REFERENCES roles(id) ON DELETE RESTRICT,
  joined_at timestamptz DEFAULT now(),
  is_active boolean DEFAULT true,
  UNIQUE (club_id, user_id)
);

INSERT INTO roles (name, description) VALUES
  ('admin', 'Global administrator'),
  ('club_leader', 'Club leader — full club control, can instruct own courses'),
  ('vice_leader', 'Vice leader — same as leader except delete club / assign leaders'),
  ('technical_coordinator', 'Manages courses, lectures, assignments'),
  ('event_coordinator', 'Manages events, notifications, knowledge docs'),
  ('student', 'Enrolled in courses, submits assignments');
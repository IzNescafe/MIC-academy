export type Profile = {
  id: string
  full_name: string
  email: string
  avatar_url: string | null
  roll_number: string | null
  role_id: string
  is_active: boolean
  created_at: string
  updated_at: string | null
}

export type Role = {
  id: string
  name: string
  description: string | null
  created_at: string
}

export type Club = {
  id: string
  name: string
  slug: string
  description: string | null
  logo_url: string | null
  created_by: string | null
  is_active: boolean
  created_at: string
  updated_at: string | null
}

export type ClubMember = {
  id: string
  club_id: string
  user_id: string
  role_id: string
  joined_at: string
  is_active: boolean
}

export type Course = {
  id: string
  club_id: string
  title: string
  slug: string
  description: string | null
  thumbnail_url: string | null
  instructor_id: string | null
  is_published: boolean
  created_at: string
  updated_at: string | null
}

export type Lecture = {
  id: string
  course_id: string
  title: string
  description: string | null
  sequence: number
  video_url: string | null
  file_url: string | null
  file_urls: string[] | null
  file_type: string | null
  max_files: number | null
  is_published: boolean
  created_at: string
  updated_at: string | null
}

export type Assignment = {
  id: string
  course_id: string
  title: string
  description: string | null
  instructions: string | null
  due_date: string | null
  max_score: number | null
  requires_github: boolean
  file_url: string | null
  file_urls: string[] | null
  max_files: number | null
  is_published: boolean
  created_at: string
  updated_at: string | null
}
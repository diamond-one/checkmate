-- CzechMate draft schema for future sync/accounts.
create table if not exists learner_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  display_name text,
  city text default 'Prague',
  main_goal text,
  coach_mode text default 'balanced',
  daily_goal_minutes int default 5,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists progress_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  event_type text not null,
  event_payload jsonb not null default '{}'::jsonb,
  client_created_at timestamptz not null,
  server_created_at timestamptz default now()
);

create table if not exists phrase_memory (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  phrase_cz text not null,
  phrase_en text,
  track text,
  lesson_id text,
  strength int default 0,
  attempts int default 0,
  correct int default 0,
  lapses int default 0,
  last_seen date,
  due date,
  modes jsonb not null default '{}'::jsonb,
  unique(user_id, phrase_cz)
);

create table if not exists completed_lessons (
  user_id uuid not null,
  lesson_id text not null,
  completed_at timestamptz default now(),
  minutes int,
  primary key(user_id, lesson_id)
);

create table if not exists milestones (
  user_id uuid not null,
  milestone_day int not null,
  completed boolean default false,
  updated_at timestamptz default now(),
  primary key(user_id, milestone_day)
);


-- 0.11.0 sync table used by api/progress.ts
create table if not exists public.user_progress (
  user_id text primary key,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists user_progress_updated_at_idx on public.user_progress(updated_at desc);

-- Content audit tables for future admin/editor workflows.
create table if not exists public.content_reviews (
  id uuid primary key default gen_random_uuid(),
  content_type text not null check (content_type in ('lesson','phrase','roleplay','fuzzy','audio')),
  content_id text not null,
  reviewer text,
  status text not null default 'needs_review' check (status in ('needs_review','approved','changes_requested','deprecated')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists content_reviews_lookup_idx on public.content_reviews(content_type, content_id, status);

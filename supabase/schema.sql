-- NEARHub Supabase Schema
-- Run this in your Supabase SQL editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users
create table if not exists users (
  id uuid primary key default uuid_generate_v4(),
  wallet_address text unique,
  email text unique,
  username text not null,
  avatar_url text,
  bio text,
  interests text[] default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Projects
create table if not exists projects (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  description text not null,
  logo_url text,
  category text not null check (category in ('DeFi', 'AI', 'Gaming', 'NFTs', 'Infra', 'Social', 'Memecoins')),
  stage text not null check (stage in ('Early', 'Live', 'Scaling')),
  tags text[] default '{}',
  website text,
  twitter text,
  status text default 'active' check (status in ('active', 'beta', 'archived')),
  upvotes int default 0,
  featured boolean default false,
  submitted_by uuid references users(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Builders
create table if not exists builders (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  username text not null,
  avatar_url text,
  skills text[] default '{}',
  contributions_count int default 0,
  linked_projects text[] default '{}',
  twitter text,
  github text,
  rank_score int default 0,
  weekly_rank int,
  created_at timestamptz default now()
);

-- Artists
create table if not exists artists (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  username text not null,
  avatar_url text,
  specialty text[] default '{}',
  portfolio_preview text,
  featured_work text,
  twitter text,
  website text,
  created_at timestamptz default now()
);

-- Events
create table if not exists events (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  type text not null check (type in ('Hackathon', 'Twitter Space', 'Meetup', 'Workshop')),
  date timestamptz not null,
  description text not null,
  registration_url text not null,
  location text,
  created_at timestamptz default now()
);

-- Jobs
create table if not exists jobs (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  company text not null,
  role_type text not null check (role_type in ('Remote', 'Full-time', 'Contract')),
  category text not null check (category in ('Engineering', 'Design', 'Community', 'Marketing')),
  skills text[] default '{}',
  description text not null,
  apply_url text not null,
  posted_at timestamptz default now(),
  created_at timestamptz default now()
);

-- Contributions
create table if not exists contributions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  project_id uuid references projects(id) on delete cascade,
  type text not null,
  description text,
  created_at timestamptz default now()
);

-- Bookmarks
create table if not exists bookmarks (
  user_id uuid references users(id) on delete cascade,
  project_id uuid references projects(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, project_id)
);

-- Project upvotes (one per user per project)
create table if not exists project_upvotes (
  user_id uuid references users(id) on delete cascade,
  project_id uuid references projects(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, project_id)
);

-- Indexes
create index if not exists idx_projects_category on projects(category);
create index if not exists idx_projects_stage on projects(stage);
create index if not exists idx_projects_upvotes on projects(upvotes desc);
create index if not exists idx_builders_rank on builders(rank_score desc);
create index if not exists idx_jobs_category on jobs(category);
create index if not exists idx_events_date on events(date);

-- RLS policies (enable after setup)
alter table users enable row level security;
alter table projects enable row level security;
alter table builders enable row level security;
alter table artists enable row level security;
alter table events enable row level security;
alter table jobs enable row level security;
alter table contributions enable row level security;
alter table bookmarks enable row level security;
alter table project_upvotes enable row level security;

-- Public read for discovery tables
create policy "Public read projects" on projects for select using (true);
create policy "Public read builders" on builders for select using (true);
create policy "Public read artists" on artists for select using (true);
create policy "Public read events" on events for select using (true);
create policy "Public read jobs" on jobs for select using (true);

-- Users can manage own bookmarks
create policy "Users manage own bookmarks" on bookmarks
  for all using (auth.uid()::text = user_id::text);

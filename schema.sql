-- GSOOQ Production Database Schema (PostgreSQL / Supabase)
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (char_length(username) between 3 and 24),
  avatar_url text,
  is_public boolean not null default true,
  xp integer not null default 0 check (xp >= 0),
  level integer not null default 1 check (level >= 1),
  created_at timestamptz not null default now()
);

create table if not exists public.admin_roles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  role text not null check (role in ('moderator', 'admin', 'super_admin')),
  granted_at timestamptz not null default now()
);

create table if not exists public.games (
  id text primary key,
  title text not null,
  description text not null,
  category text not null,
  mode text not null check (mode in ('single-player', 'multiplayer')),
  publisher text not null default 'GSOOQ Studio',
  instructions text not null,
  thumbnail_url text not null,
  embed_url text not null,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.favourites (
  user_id uuid references public.profiles(id) on delete cascade,
  game_id text references public.games(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, game_id)
);

create table if not exists public.scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  game_id text not null references public.games(id) on delete cascade,
  score bigint not null check (score >= 0),
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  game_id text not null references public.games(id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(body) <= 1000),
  created_at timestamptz not null default now(),
  unique (user_id, game_id)
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles(id) on delete set null,
  target_type text not null check (target_type in ('game', 'review', 'user')),
  target_id text not null,
  reason text not null,
  status text not null default 'open' check (status in ('open', 'resolved', 'dismissed')),
  created_at timestamptz not null default now()
);

-- Enable Row-Level Security
alter table public.profiles enable row level security;
alter table public.admin_roles enable row level security;
alter table public.games enable row level security;
alter table public.favourites enable row level security;
alter table public.scores enable row level security;
alter table public.reviews enable row level security;
alter table public.reports enable row level security;

-- Public read policies
create policy "Public profiles viewable" on public.profiles
  for select using (is_public = true or auth.uid() = id);

create policy "Users update own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "Published games viewable" on public.games
  for select using (is_published = true);

create policy "Admins manage games" on public.games
  for all using (exists (select 1 from public.admin_roles where user_id = auth.uid()));

create policy "Users manage own favourites" on public.favourites
  for all using (auth.uid() = user_id);

create policy "Verified scores public" on public.scores
  for select using (verified = true);

create policy "Reviews public read" on public.reviews
  for select using (true);

create policy "Users manage own reviews" on public.reviews
  for all using (auth.uid() = user_id);

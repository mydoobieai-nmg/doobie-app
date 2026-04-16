-- Doobie waitlist table
-- Run this in your Supabase SQL editor

create table if not exists waitlist (
  id         uuid        primary key default gen_random_uuid(),
  email      text        unique not null,
  created_at timestamptz not null default now(),
  source     text        not null default 'hero'
);

-- Optional: enable row-level security
alter table waitlist enable row level security;

-- Allow the anon key to insert (waitlist signups from the frontend)
create policy "Allow anon insert"
  on waitlist
  for insert
  to anon
  with check (true);

-- Only authenticated users (your dashboard) can read the list
create policy "Allow authenticated read"
  on waitlist
  for select
  to authenticated
  using (true);

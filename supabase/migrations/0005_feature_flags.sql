-- 0005: feature access control (live / hidden / coming_soon) + admin allowlist
-- Additive only. Public can read flags; only allowlisted admins can write them.

create table if not exists public.feature_flags (
  key text primary key,
  label text not null,
  area text not null,
  where_it_appears text,
  status text not null default 'live' check (status in ('live', 'hidden', 'coming_soon')),
  order_num int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_emails (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.feature_flags enable row level security;
alter table public.admin_emails enable row level security;

drop policy if exists "flags are public read" on public.feature_flags;
create policy "flags are public read" on public.feature_flags for select using (true);

drop policy if exists "flags admin insert" on public.feature_flags;
create policy "flags admin insert" on public.feature_flags for insert
  with check (exists (select 1 from public.admin_emails a where lower(a.email) = lower(auth.jwt() ->> 'email')));

drop policy if exists "flags admin update" on public.feature_flags;
create policy "flags admin update" on public.feature_flags for update
  using (exists (select 1 from public.admin_emails a where lower(a.email) = lower(auth.jwt() ->> 'email')));

-- the allowlist is readable by signed-in users only (the admin panel needs it)
drop policy if exists "admin emails signed-in read" on public.admin_emails;
create policy "admin emails signed-in read" on public.admin_emails for select
  using (auth.uid() is not null);

create or replace function public.touch_feature_flag() returns trigger as $$
begin
  new.updated_at := now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists feature_flags_touch on public.feature_flags;
create trigger feature_flags_touch before update on public.feature_flags
  for each row execute function public.touch_feature_flag();

create index if not exists feature_flags_area_idx on public.feature_flags (area, order_num);

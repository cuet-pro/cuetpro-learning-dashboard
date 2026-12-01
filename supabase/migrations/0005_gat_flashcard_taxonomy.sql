-- 0005: General Test flashcard taxonomy (books → chapters → topics) + card metadata + progress
-- Additive only: no column renames, no data rewrites.

create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  key text not null,
  name text not null,
  order_num int not null default 0,
  description text,
  unique (subject_id, key)
);

alter table public.sections
  add column if not exists book_id uuid references public.books(id) on delete set null;

alter table public.flashcards
  add column if not exists card_type text,
  add column if not exists concept_tags text[] default '{}',
  add column if not exists difficulty text,
  add column if not exists difficulty_source text;

create table if not exists public.flashcard_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  card_id uuid not null references public.flashcards(id) on delete cascade,
  status text not null check (status in ('known','revision')),
  review_count int not null default 1,
  first_seen_at timestamptz not null default now(),
  last_reviewed_at timestamptz not null default now(),
  primary key (user_id, card_id)
);

alter table public.books enable row level security;
alter table public.flashcard_progress enable row level security;

drop policy if exists "books are public read" on public.books;
create policy "books are public read" on public.books for select using (true);

drop policy if exists "own progress read" on public.flashcard_progress;
create policy "own progress read" on public.flashcard_progress for select using (auth.uid() = user_id);

drop policy if exists "own progress write" on public.flashcard_progress;
create policy "own progress write" on public.flashcard_progress for insert with check (auth.uid() = user_id);

drop policy if exists "own progress update" on public.flashcard_progress;
create policy "own progress update" on public.flashcard_progress for update using (auth.uid() = user_id);

drop policy if exists "own progress delete" on public.flashcard_progress;
create policy "own progress delete" on public.flashcard_progress for delete using (auth.uid() = user_id);

create index if not exists flashcard_progress_user_idx on public.flashcard_progress (user_id);

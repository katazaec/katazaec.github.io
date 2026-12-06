-- Схема для облачных сейвов и таблицы лидеров.
-- Запусти целиком в Supabase: SQL Editor -> New query -> Run.

create table if not exists public.saves (
  uid uuid primary key references auth.users(id) on delete cascade,
  save jsonb not null,
  best_altitude int not null default 0,
  level int not null default 1,
  coins int not null default 0,
  name text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.leaderboard (
  uid uuid primary key references auth.users(id) on delete cascade,
  name text not null default '',
  best_altitude int not null default 0,
  level int not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.saves enable row level security;
alter table public.leaderboard enable row level security;

-- Доступ ролям (анонимный вход выдаёт роль authenticated)
grant select, insert, update on public.saves to authenticated;
grant select on public.leaderboard to anon, authenticated;
grant insert, update on public.leaderboard to authenticated;

-- saves: только владелец
drop policy if exists saves_select_own on public.saves;
drop policy if exists saves_insert_own on public.saves;
drop policy if exists saves_update_own on public.saves;

create policy saves_select_own on public.saves
  for select using (auth.uid() = uid);
create policy saves_insert_own on public.saves
  for insert with check (auth.uid() = uid);
create policy saves_update_own on public.saves
  for update using (auth.uid() = uid) with check (auth.uid() = uid);

-- leaderboard: читают все, пишет каждый только свою строку
drop policy if exists lb_select_all on public.leaderboard;
drop policy if exists lb_insert_own on public.leaderboard;
drop policy if exists lb_update_own on public.leaderboard;

create policy lb_select_all on public.leaderboard
  for select using (true);
create policy lb_insert_own on public.leaderboard
  for insert with check (auth.uid() = uid);
create policy lb_update_own on public.leaderboard
  for update using (auth.uid() = uid) with check (auth.uid() = uid);

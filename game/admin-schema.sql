-- ============================================================
--  Админ-панель «Прыг-Скок Котозаяц»
--  1) Выполни весь файл в Supabase: SQL Editor -> New query -> Run.
--  2) Задай пароль ОТДЕЛЬНОЙ строкой:
--        select public.admin_set_password('ТВОЙ_ПАРОЛЬ');
--  3) Открой https://katazaec.github.io/game/admin.html
--  Пароль хранится хешем в БД, в коде страницы его нет.
-- ============================================================

create extension if not exists pgcrypto with schema extensions;

-- журнал визитов: создаём, если ещё нет (панель самодостаточна)
create table if not exists public.visits (
  id bigserial primary key,
  uid uuid not null,
  name text not null default '',
  email text not null default '',
  event text not null default 'login',
  created_at timestamptz not null default now()
);
alter table public.visits enable row level security;
grant usage, select on all sequences in schema public to anon, authenticated;
grant select, insert on public.visits to authenticated;
drop policy if exists visits_select_auth on public.visits;
drop policy if exists visits_insert_own on public.visits;
create policy visits_select_auth on public.visits
  for select using (auth.uid() is not null);
create policy visits_insert_own on public.visits
  for insert with check (auth.uid() = uid);
create index if not exists visits_created_idx on public.visits (created_at desc);

-- скрытые комментарии
alter table public.comments add column if not exists hidden boolean not null default false;

drop policy if exists comments_select_all on public.comments;
drop policy if exists comments_select_visible on public.comments;
create policy comments_select_visible on public.comments
  for select using (not hidden);

-- конфиг с хешем пароля (никому из клиентов не доступен)
create table if not exists public.admin_config (
  id int primary key default 1,
  secret_hash text not null default ''
);
insert into public.admin_config (id) values (1) on conflict (id) do nothing;
alter table public.admin_config enable row level security;
revoke all on public.admin_config from anon, authenticated;

-- ---------- служебные ----------

create or replace function public._admin_ok(pw text) returns boolean
language plpgsql security definer set search_path = public, extensions as $$
declare h text;
begin
  select secret_hash into h from public.admin_config where id = 1;
  if h is null or h = '' then return false; end if;
  return crypt(pw, h) = h;
end $$;
revoke execute on function public._admin_ok(text) from public, anon, authenticated;

create or replace function public._admin_assert(pw text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public._admin_ok(pw) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
end $$;
revoke execute on function public._admin_assert(text) from public, anon, authenticated;

-- задаётся только из SQL Editor (недоступно клиентам)
create or replace function public.admin_set_password(pw text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if pw is null or length(pw) < 4 then
    raise exception 'пароль слишком короткий (минимум 4 символа)';
  end if;
  update public.admin_config set secret_hash = crypt(pw, gen_salt('bf')) where id = 1;
end $$;
revoke execute on function public.admin_set_password(text) from public, anon, authenticated;

-- проверка пароля из панели
create or replace function public.admin_check(pw text) returns boolean
language sql security definer set search_path = public, extensions as $$
  select public._admin_ok(pw);
$$;
grant execute on function public.admin_check(text) to anon, authenticated;

-- ---------- комментарии ----------

create or replace function public.admin_list_comments(pw text)
returns setof public.comments
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform public._admin_assert(pw);
  return query select * from public.comments order by created_at desc;
end $$;
grant execute on function public.admin_list_comments(text) to anon, authenticated;

create or replace function public.admin_delete_comments(pw text, ids bigint[])
returns int
language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  perform public._admin_assert(pw);
  delete from public.comments where id = any(ids);
  get diagnostics n = row_count;
  return n;
end $$;
grant execute on function public.admin_delete_comments(text, bigint[]) to anon, authenticated;

create or replace function public.admin_delete_all_comments(pw text)
returns int
language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  perform public._admin_assert(pw);
  delete from public.comments where true;
  get diagnostics n = row_count;
  return n;
end $$;
grant execute on function public.admin_delete_all_comments(text) to anon, authenticated;

create or replace function public.admin_set_hidden(pw text, ids bigint[], hidden boolean)
returns int
language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  perform public._admin_assert(pw);
  update public.comments set hidden = $3 where id = any(ids);
  get diagnostics n = row_count;
  return n;
end $$;
grant execute on function public.admin_set_hidden(text, bigint[], boolean) to anon, authenticated;

create or replace function public.admin_post_comment(
  pw text, p_profile_uid uuid, p_author_name text, p_body text
) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform public._admin_assert(pw);
  if p_body is null or length(btrim(p_body)) < 1 then
    raise exception 'пустой комментарий';
  end if;
  insert into public.comments (profile_uid, author_uid, author_name, body)
  values (
    p_profile_uid,
    p_profile_uid,
    left(coalesce(p_author_name, ''), 24),
    btrim(p_body)
  );
end $$;
grant execute on function public.admin_post_comment(text, uuid, text, text) to anon, authenticated;

-- ---------- визиты ----------

create or replace function public.admin_list_visits(pw text)
returns setof public.visits
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform public._admin_assert(pw);
  return query select * from public.visits order by created_at desc limit 500;
end $$;
grant execute on function public.admin_list_visits(text) to anon, authenticated;

create or replace function public.admin_clear_visits(pw text)
returns int
language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  perform public._admin_assert(pw);
  delete from public.visits where true;
  get diagnostics n = row_count;
  return n;
end $$;
grant execute on function public.admin_clear_visits(text) to anon, authenticated;

-- ---------- лидерборд ----------

create or replace function public.admin_list_leaderboard(pw text)
returns setof public.leaderboard
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform public._admin_assert(pw);
  return query select * from public.leaderboard order by best_altitude desc nulls last;
end $$;
grant execute on function public.admin_list_leaderboard(text) to anon, authenticated;

create or replace function public.admin_delete_leaderboard(pw text, p_uid uuid)
returns int
language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  perform public._admin_assert(pw);
  delete from public.leaderboard where uid = p_uid;
  get diagnostics n = row_count;
  return n;
end $$;
grant execute on function public.admin_delete_leaderboard(text, uuid) to anon, authenticated;

-- ---------- профили ----------

create or replace function public.admin_list_profiles(pw text)
returns setof public.profiles
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform public._admin_assert(pw);
  return query select * from public.profiles order by created_at desc;
end $$;
grant execute on function public.admin_list_profiles(text) to anon, authenticated;

create or replace function public.admin_delete_profile(pw text, p_uid uuid)
returns int
language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  perform public._admin_assert(pw);
  delete from public.profiles where uid = p_uid;
  get diagnostics n = row_count;
  return n;
end $$;
grant execute on function public.admin_delete_profile(text, uuid) to anon, authenticated;

create or replace function public.admin_rename(pw text, p_uid uuid, new_name text)
returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform public._admin_assert(pw);
  update public.profiles set name = left(coalesce(new_name, ''), 24), updated_at = now()
    where uid = p_uid;
  update public.leaderboard set name = left(coalesce(new_name, ''), 24)
    where uid = p_uid;
end $$;
grant execute on function public.admin_rename(text, uuid, text) to anon, authenticated;

-- ---------- сводка и экспорт ----------

create or replace function public.admin_counts(pw text)
returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform public._admin_assert(pw);
  return (
    select jsonb_build_object(
      'comments',  (select count(*) from public.comments),
      'hidden',    (select count(*) from public.comments where hidden),
      'visits',    (select count(*) from public.visits),
      'profiles',  (select count(*) from public.profiles),
      'leaderboard', (select count(*) from public.leaderboard)
    )
  );
end $$;
grant execute on function public.admin_counts(text) to anon, authenticated;

create or replace function public.admin_export(pw text)
returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform public._admin_assert(pw);
  return jsonb_build_object(
    'comments', (select coalesce(jsonb_agg(to_jsonb(c) order by c.created_at desc), '[]'::jsonb) from public.comments c),
    'visits', (select coalesce(jsonb_agg(to_jsonb(v) order by v.created_at desc), '[]'::jsonb) from public.visits v),
    'profiles', (select coalesce(jsonb_agg(to_jsonb(p) order by p.created_at desc), '[]'::jsonb) from public.profiles p),
    'leaderboard', (select coalesce(jsonb_agg(to_jsonb(l) order by l.best_altitude desc nulls last), '[]'::jsonb) from public.leaderboard l)
  );
end $$;
grant execute on function public.admin_export(text) to anon, authenticated;

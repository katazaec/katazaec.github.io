-- ============================================================
--  Ежедневные котозайцы — картинки хранятся в БД (base64), не на диске.
--  Выполни весь файл в Supabase: SQL Editor -> New query -> Run.
--  Если ещё не делал админку — этот файл самодостаточен (пароль тоже здесь).
--  Пароль: select public.admin_set_password('ТВОЙ_ПАРОЛЬ');
--  Страница: https://katazaec.github.io/daily/
-- ============================================================

create extension if not exists pgcrypto with schema extensions;

-- зависимость админки (идемпотентно)
create table if not exists public.admin_config (
  id int primary key default 1,
  secret_hash text not null default ''
);
insert into public.admin_config (id) values (1) on conflict (id) do nothing;
alter table public.admin_config enable row level security;
revoke all on public.admin_config from anon, authenticated;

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

create or replace function public.admin_set_password(pw text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if pw is null or length(pw) < 4 then
    raise exception 'пароль слишком короткий (минимум 4 символа)';
  end if;
  update public.admin_config set secret_hash = crypt(pw, gen_salt('bf')) where id = 1;
end $$;
revoke execute on function public.admin_set_password(text) from public, anon, authenticated;

create or replace function public.admin_check(pw text) returns boolean
language sql security definer set search_path = public, extensions as $$
  select public._admin_ok(pw);
$$;
grant execute on function public.admin_check(text) to anon, authenticated;

-- ---------- таблица ----------

create table if not exists public.daily_catbunnies (
  id bigserial primary key,
  day date not null unique,
  title text not null default '',
  caption text not null default '',
  mime text not null default 'image/jpeg',
  image_b64 text not null,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint daily_img_size check (char_length(image_b64) between 1 and 2000000)
);

alter table public.daily_catbunnies enable row level security;

grant select on public.daily_catbunnies to anon, authenticated;

drop policy if exists daily_select_visible on public.daily_catbunnies;
create policy daily_select_visible on public.daily_catbunnies
  for select using (visible);

create index if not exists daily_day_idx on public.daily_catbunnies (day desc);

-- ---------- админ-RPC ----------

create or replace function public.admin_daily_list(pw text)
returns setof public.daily_catbunnies
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform public._admin_assert(pw);
  return query select * from public.daily_catbunnies order by day desc limit 60;
end $$;
grant execute on function public.admin_daily_list(text) to anon, authenticated;

create or replace function public.admin_daily_save(
  pw text, p_day date, p_title text, p_caption text, p_mime text, p_image_b64 text
) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform public._admin_assert(pw);
  if p_day is null then
    raise exception 'не указана дата';
  end if;
  if p_image_b64 is null or length(p_image_b64) < 100 then
    raise exception 'картинка пустая';
  end if;
  if length(p_image_b64) > 2000000 then
    raise exception 'картинка слишком большая — сожми сильнее';
  end if;
  insert into public.daily_catbunnies (day, title, caption, mime, image_b64, updated_at)
  values (p_day, coalesce(p_title, ''), coalesce(p_caption, ''), coalesce(p_mime, 'image/jpeg'), p_image_b64, now())
  on conflict (day) do update set
    title = excluded.title,
    caption = excluded.caption,
    mime = excluded.mime,
    image_b64 = excluded.image_b64,
    updated_at = now();
end $$;
grant execute on function public.admin_daily_save(text, date, text, text, text, text) to anon, authenticated;

create or replace function public.admin_daily_delete(pw text, ids bigint[])
returns int
language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  perform public._admin_assert(pw);
  delete from public.daily_catbunnies where id = any(ids);
  get diagnostics n = row_count;
  return n;
end $$;
grant execute on function public.admin_daily_delete(text, bigint[]) to anon, authenticated;

create or replace function public.admin_daily_visible(pw text, ids bigint[], p_visible boolean)
returns int
language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  perform public._admin_assert(pw);
  update public.daily_catbunnies set visible = p_visible where id = any(ids);
  get diagnostics n = row_count;
  return n;
end $$;
grant execute on function public.admin_daily_visible(text, bigint[], boolean) to anon, authenticated;

create or replace function public.admin_daily_count(pw text)
returns int
language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  perform public._admin_assert(pw);
  select count(*) into n from public.daily_catbunnies;
  return n;
end $$;
grant execute on function public.admin_daily_count(text) to anon, authenticated;

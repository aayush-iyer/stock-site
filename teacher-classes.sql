-- =====================================================================================================
-- The Trading Room: teacher / class mode (run once in the Supabase SQL editor, project "trading-room")
-- Written 6 Dec 2026.
--
-- What it adds
--   * public.classes        a class a teacher (any logged-in user) creates, with a 6-character join code
--   * public.class_members  which students joined which class
--
-- How it stays safe
--   * Row-level security is ON for both tables with NO policies, and all table rights are revoked, so nobody can
--     read or change these tables directly, not even their own rows.
--   * Everything goes through the functions below. Each one checks auth.uid() (who is asking) first:
--       - only the class owner sees the join code, the student list and students' learning progress
--       - students see only the classes they joined, the teacher's display name, and a class leaderboard
--       - classmates never see each other's user ids, portfolios or lesson progress
--   * The functions run as "security definer" with an empty search_path and fully named tables, the safe pattern
--     Supabase recommends. Only logged-in users ("authenticated") can call them; logged-out visitors can't.
--   * Join codes come from gen_random_uuid() (cryptographically random), use letters and numbers that can't be
--     confused (no I, O, 0, 1) and can be replaced by the teacher at any time.
--   * Limits: 10 classes per teacher, 200 students per class, 20 classes per student.
--   * Deleting an account removes its classes and memberships automatically (on delete cascade).
-- =====================================================================================================

-- ---------- Tables ----------
create table public.classes (
  id          uuid primary key default gen_random_uuid(),
  owner       uuid not null references auth.users (id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 60),
  join_code   text not null unique check (join_code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  created_at  timestamptz not null default now()
);
create index classes_owner_idx on public.classes (owner);

create table public.class_members (
  class_id   uuid not null references public.classes (id) on delete cascade,
  user_id    uuid not null references auth.users (id) on delete cascade,
  joined_at  timestamptz not null default now(),
  primary key (class_id, user_id)
);
create index class_members_user_idx on public.class_members (user_id);

alter table public.classes enable row level security;
alter table public.class_members enable row level security;
revoke all on public.classes, public.class_members from public, anon, authenticated;


-- ---------- Helper: a fresh, unused join code (not callable from the website) ----------
create or replace function public.new_class_code()
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   -- 32 characters
  raw bytea;
  code text;
  tries int := 0;
begin
  loop
    raw := uuid_send(gen_random_uuid());
    code := '';
    for i in 0..5 loop
      code := code || substr(alphabet, (get_byte(raw, i) % 32) + 1, 1);
    end loop;
    exit when not exists (select 1 from public.classes c where c.join_code = code);
    tries := tries + 1;
    if tries > 20 then raise exception 'Could not make a join code. Please try again.'; end if;
  end loop;
  return code;
end;
$$;


-- ---------- Teacher: create a class ----------
create or replace function public.create_class(p_name text)
returns table (class_id uuid, join_code text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  clean text := btrim(coalesce(p_name, ''));
  new_id uuid;
  new_code text;
begin
  if me is null then raise exception 'Please log in first.'; end if;
  if char_length(clean) < 1 or char_length(clean) > 60 then
    raise exception 'Class name must be 1 to 60 characters.';
  end if;
  if (select count(*) from public.classes c where c.owner = me) >= 10 then
    raise exception 'You can have up to 10 classes. Delete one to make another.';
  end if;
  new_code := public.new_class_code();
  insert into public.classes (owner, name, join_code)
  values (me, clean, new_code)
  returning id into new_id;
  return query select new_id, new_code;
end;
$$;


-- ---------- Teacher: replace a class's join code (e.g. if it was shared too widely) ----------
create or replace function public.new_join_code(p_class_id uuid)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  new_code text;
begin
  if me is null then raise exception 'Please log in first.'; end if;
  if not exists (select 1 from public.classes c where c.id = p_class_id and c.owner = me) then
    raise exception 'Class not found.';
  end if;
  new_code := public.new_class_code();
  update public.classes c set join_code = new_code where c.id = p_class_id and c.owner = me;
  return new_code;
end;
$$;


-- ---------- Teacher: delete a class (removes all its memberships too) ----------
create or replace function public.delete_class(p_class_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Please log in first.'; end if;
  delete from public.classes c where c.id = p_class_id and c.owner = auth.uid();
end;
$$;


-- ---------- Teacher: remove a student from one of your classes ----------
create or replace function public.remove_student(p_class_id uuid, p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Please log in first.'; end if;
  delete from public.class_members m
  where m.class_id = p_class_id
    and m.user_id = p_user_id
    and exists (select 1 from public.classes c where c.id = p_class_id and c.owner = auth.uid());
end;
$$;


-- ---------- Teacher: see your students' learning progress ----------
-- Returns display name, lesson progress (same shape as learnProgress), when they last synced, and this month's
-- practice Steadiness score. Never returns portfolios, pins or email addresses.
create or replace function public.get_class_students(p_class_id uuid)
returns table (
  user_id uuid,
  display_name text,
  progress jsonb,
  lb_score numeric,
  lb_return numeric,
  last_active timestamptz,
  joined_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  this_month constant text := to_char(now() at time zone 'Asia/Singapore', 'YYYY-MM');
begin
  if auth.uid() is null then raise exception 'Please log in first.'; end if;
  if not exists (select 1 from public.classes c where c.id = p_class_id and c.owner = auth.uid()) then
    raise exception 'Class not found.';
  end if;
  return query
    select m.user_id,
           p.display_name,
           coalesce(p.progress, '{}'::jsonb),
           case when p.lb_month = this_month then p.lb_score::numeric end,
           case when p.lb_month = this_month then p.lb_return::numeric end,
           p.updated_at,
           m.joined_at
    from public.class_members m
    left join public.profiles p on p.id = m.user_id
    where m.class_id = p_class_id
    order by lower(coalesce(p.display_name, '')), m.joined_at;
end;
$$;


-- ---------- Student: join a class with its code ----------
create or replace function public.join_class(p_code text)
returns table (class_id uuid, class_name text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  clean text := upper(regexp_replace(coalesce(p_code, ''), '\s', '', 'g'));
  cls public.classes%rowtype;
begin
  if me is null then raise exception 'Please log in first.'; end if;
  select * into cls from public.classes c where c.join_code = clean;
  if cls.id is null then raise exception 'No class has that code. Check it with your teacher.'; end if;
  if cls.owner = me then raise exception 'That''s your own class.'; end if;
  if not exists (select 1 from public.class_members m where m.class_id = cls.id and m.user_id = me) then
    if (select count(*) from public.class_members m where m.class_id = cls.id) >= 200 then
      raise exception 'That class is full.';
    end if;
    if (select count(*) from public.class_members m where m.user_id = me) >= 20 then
      raise exception 'You can be in up to 20 classes. Leave one to join another.';
    end if;
    insert into public.class_members (class_id, user_id) values (cls.id, me);
  end if;
  return query select cls.id, cls.name;
end;
$$;


-- ---------- Student: leave a class ----------
create or replace function public.leave_class(p_class_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Please log in first.'; end if;
  delete from public.class_members m where m.class_id = p_class_id and m.user_id = auth.uid();
end;
$$;


-- ---------- Everyone: the classes you teach and the classes you're in ----------
-- join_code is only filled in for classes you own.
create or replace function public.get_my_classes()
returns table (
  class_id uuid,
  class_name text,
  role text,             -- 'teacher' or 'student'
  join_code text,
  teacher_name text,
  students int,
  created_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Please log in first.'; end if;
  return query
    select c.id, c.name, 'teacher'::text, c.join_code, null::text,
           (select count(*)::int from public.class_members m where m.class_id = c.id),
           c.created_at
    from public.classes c
    where c.owner = auth.uid()
    union all
    select c.id, c.name, 'student'::text, null::text, p.display_name,
           (select count(*)::int from public.class_members m2 where m2.class_id = c.id),
           c.created_at
    from public.class_members m
    join public.classes c on c.id = m.class_id
    left join public.profiles p on p.id = c.owner
    where m.user_id = auth.uid()
    order by 3, 7;
end;
$$;


-- ---------- Teacher and students: this month's class leaderboard ----------
-- Same Steadiness score as the public leaderboard, but only for this class, and it includes everyone in the class
-- who qualifies (joining a class means agreeing to this; the page says so before you join).
-- Shows display names and scores only; is_me marks your own row.
create or replace function public.get_class_leaderboard(p_class_id uuid)
returns table (
  place bigint,
  display_name text,
  lb_score numeric,
  lb_return numeric,
  lb_swing numeric,
  is_me boolean
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  this_month constant text := to_char(now() at time zone 'Asia/Singapore', 'YYYY-MM');
begin
  if auth.uid() is null then raise exception 'Please log in first.'; end if;
  if not exists (
    select 1 from public.classes c where c.id = p_class_id and c.owner = auth.uid()
    union all
    select 1 from public.class_members m where m.class_id = p_class_id and m.user_id = auth.uid()
  ) then
    raise exception 'Class not found.';
  end if;
  return query
    select rank() over (order by p.lb_score desc),
           p.display_name,
           p.lb_score::numeric,
           p.lb_return::numeric,
           p.lb_swing::numeric,
           (m.user_id = auth.uid())
    from public.class_members m
    join public.profiles p on p.id = m.user_id
    where m.class_id = p_class_id
      and p.lb_month = this_month
      and p.lb_score is not null
    order by p.lb_score desc
    limit 200;
end;
$$;


-- ---------- Who can call what ----------
revoke all on function public.new_class_code() from public, anon, authenticated;
revoke all on function public.create_class(text), public.new_join_code(uuid), public.delete_class(uuid),
  public.remove_student(uuid, uuid), public.get_class_students(uuid), public.join_class(text),
  public.leave_class(uuid), public.get_my_classes(), public.get_class_leaderboard(uuid)
  from public, anon;
grant execute on function public.create_class(text), public.new_join_code(uuid), public.delete_class(uuid),
  public.remove_student(uuid, uuid), public.get_class_students(uuid), public.join_class(text),
  public.leave_class(uuid), public.get_my_classes(), public.get_class_leaderboard(uuid)
  to authenticated;

-- =====================================================================
-- Lexi · esquema inicial
-- Princípio de segurança: o navegador só LÊ os próprios dados (RLS).
-- Toda escrita que afeta XP, progresso ou conquistas passa pelo servidor
-- (service role), que recalcula tudo a partir do conteúdo — o cliente não
-- consegue "se dar" XP chamando a API do Supabase diretamente.
-- =====================================================================

create table public.profiles (
  id               uuid primary key references auth.users (id) on delete cascade,
  name             text not null check (char_length(name) between 1 and 60),
  timezone         text not null default 'America/Sao_Paulo',
  purpose          text check (purpose in ('exam', 'career', 'study')),
  track_id         text not null default 'toles',
  level_id         text,
  exam_date        date,
  minutes_per_day  int not null default 20 check (minutes_per_day between 5 and 120),
  reminder_time    time,
  focus            text[] not null default array['vocab', 'gram'],
  onboarded        boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- Registro de consentimentos (LGPD): só acrescenta, nunca sobrescreve.
create table public.consents (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users (id) on delete cascade,
  kind        text not null check (kind in ('terms', 'privacy', 'marketing')),
  version     text not null,
  granted     boolean not null,
  created_at  timestamptz not null default now()
);
create index on public.consents (user_id, kind, created_at desc);

-- XP como eventos (auditável; o total é uma soma).
create table public.xp_events (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users (id) on delete cascade,
  amount      int not null check (amount between 0 and 500),
  reason      text not null check (reason in ('lesson', 'card')),
  day         date not null,
  created_at  timestamptz not null default now()
);
create index on public.xp_events (user_id, day);

create table public.lesson_results (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users (id) on delete cascade,
  track_id    text not null,
  level_id    text not null,
  skill       text not null check (skill in ('vocab', 'gram', 'read', 'listen')),
  correct     int not null check (correct >= 0),
  total       int not null check (total > 0 and correct <= total),
  created_at  timestamptz not null default now()
);
create index on public.lesson_results (user_id, track_id, level_id, skill);

create table public.stages (
  user_id       uuid not null references auth.users (id) on delete cascade,
  track_id      text not null,
  level_id      text not null,
  skill         text not null,
  completed_on  date not null,
  primary key (user_id, track_id, level_id, skill)
);

create table public.srs_cards (
  user_id     uuid not null references auth.users (id) on delete cascade,
  track_id    text not null,
  level_id    text not null,
  card_index  int not null check (card_index >= 0),
  ease        numeric(4, 2) not null,
  interval    int not null,
  reps        int not null,
  due         date not null,
  primary key (user_id, track_id, level_id, card_index)
);

create table public.user_badges (
  user_id    uuid not null references auth.users (id) on delete cascade,
  badge_id   text not null,
  earned_on  date not null,
  primary key (user_id, badge_id)
);

-- ---------- RLS: cada usuário só lê o que é seu; nenhuma escrita pelo cliente ----------
do $$
declare t text;
begin
  foreach t in array array['profiles', 'consents', 'xp_events', 'lesson_results', 'stages', 'srs_cards', 'user_badges'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('alter table public.%I force row level security', t);
  end loop;
end $$;

create policy "ler próprio perfil" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "ler próprios consentimentos" on public.consents for select to authenticated using ((select auth.uid()) = user_id);
create policy "ler próprio xp" on public.xp_events for select to authenticated using ((select auth.uid()) = user_id);
create policy "ler próprias lições" on public.lesson_results for select to authenticated using ((select auth.uid()) = user_id);
create policy "ler próprias etapas" on public.stages for select to authenticated using ((select auth.uid()) = user_id);
create policy "ler próprios cards" on public.srs_cards for select to authenticated using ((select auth.uid()) = user_id);
create policy "ler próprias conquistas" on public.user_badges for select to authenticated using ((select auth.uid()) = user_id);

-- Anônimos não acessam nada.
revoke all on all tables in schema public from anon;

-- ---------- Perfil criado junto com a conta ----------
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, name)
  values (new.id, left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'name'), ''), 'Estudante'), 60));
  insert into public.consents (user_id, kind, version, granted)
  select new.id, k, coalesce(new.raw_user_meta_data ->> 'terms_version', 'desconhecida'), true
  from unnest(array['terms', 'privacy']) as k
  where (new.raw_user_meta_data ->> 'terms_version') is not null;
  insert into public.consents (user_id, kind, version, granted)
  select new.id, 'marketing', new.raw_user_meta_data ->> 'terms_version', coalesce((new.raw_user_meta_data ->> 'marketing')::boolean, false)
  where (new.raw_user_meta_data ->> 'terms_version') is not null;
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create function public.touch_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();

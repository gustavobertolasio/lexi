-- Escrita livre corrigida por rubrica e histórico de nivelamento.
-- Mesma política do resto do banco: o cliente só LÊ o que é seu; toda escrita passa pelo servidor.

create table public.writing_submissions (
  id              bigint generated always as identity primary key,
  user_id         uuid not null references auth.users (id) on delete cascade,
  track_id        text not null,
  level_id        text not null,
  task_id         text not null,
  body            text not null check (char_length(body) between 1 and 5000),
  score           int not null check (score between 0 and 100),
  passed          boolean not null,
  -- Resultado completo da correção (critérios, descontos, confiança) para reexibir e auditar.
  feedback        jsonb not null,
  -- Permite reavaliar respostas antigas quando a rubrica ou o motor mudarem.
  grader_version  text not null,
  created_at      timestamptz not null default now()
);
create index on public.writing_submissions (user_id, created_at desc);

create table public.placement_results (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users (id) on delete cascade,
  track_id    text not null,
  level_id    text not null,
  correct     int not null check (correct >= 0),
  total       int not null check (total > 0 and correct <= total),
  bands       jsonb not null,
  created_at  timestamptz not null default now()
);
create index on public.placement_results (user_id, created_at desc);

alter table public.writing_submissions enable row level security;
alter table public.writing_submissions force row level security;
alter table public.placement_results enable row level security;
alter table public.placement_results force row level security;

create policy "ler próprias redações" on public.writing_submissions for select to authenticated using ((select auth.uid()) = user_id);
create policy "ler próprios nivelamentos" on public.placement_results for select to authenticated using ((select auth.uid()) = user_id);

revoke all on public.writing_submissions, public.placement_results from anon;

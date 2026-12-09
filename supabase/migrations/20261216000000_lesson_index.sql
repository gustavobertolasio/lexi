-- Várias lições por habilidade (nível Base): guarda qual lição foi feita.
-- Níveis antigos têm uma lição só, então o padrão 0 mantém o histórico correto.
alter table public.lesson_results
  add column lesson smallint not null default 0 check (lesson between 0 and 199);

drop index if exists public.lesson_results_user_id_track_id_level_id_skill_idx;
create index on public.lesson_results (user_id, track_id, level_id, skill, lesson);

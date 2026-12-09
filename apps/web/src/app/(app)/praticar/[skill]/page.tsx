import { getLevel, lessonPassage, lessonQuestions, lessonTitle, SkillId, skills, writingTask } from '@lexi/content';
import type { Metadata } from 'next';
import { randomInt } from 'node:crypto';
import { notFound, redirect } from 'next/navigation';
import { loadProgress } from '@/lib/data';
import { Lesson } from './lesson';
import { Writing } from './writing';

export const metadata: Metadata = { title: 'Lição' };

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ skill: string }>;
  searchParams: Promise<{ nivel?: string; licao?: string }>;
}) {
  const parsed = SkillId.safeParse((await params).skill);
  if (!parsed.success) notFound();
  const skill = parsed.data;
  const p = await loadProgress();
  const sp = await searchParams;
  const level = getLevel(p.track, sp.nivel ?? p.level.id);
  // Lição pedida na URL (1, 2, …) ou a próxima ainda não aprovada.
  const progress = p.lessons(level.id, skill);
  const asked = Number(sp.licao);
  // Com várias lições, a URL fixa a lição: ao recarregar depois do resultado, ela não muda sozinha.
  if (progress.total > 1 && !(Number.isInteger(asked) && asked >= 1 && asked <= progress.total))
    redirect(`/praticar/${skill}?nivel=${level.id}&licao=${progress.next + 1}`);
  const lesson = progress.total > 1 ? asked - 1 : 0;
  const part =
    progress.total > 1
      ? { index: lesson, total: progress.total, passed: progress.passed, title: lessonTitle(level, skill, lesson), levelId: level.id }
      : null;

  if (skill === 'write') {
    const task = writingTask(level, lesson);
    if (!task) notFound();
    // Rubrica, modelo e calibração ficam no servidor.
    return (
      <Writing
        key={`${level.id}-${task.id}`}
        ref_={{ trackId: p.track.id, levelId: level.id, taskId: task.id }}
        levelName={level.name}
        title={task.title}
        prompt={task.prompt}
        guidance={task.guidance}
        minWords={task.rubric.minWords}
        maxWords={task.rubric.maxWords}
        part={part}
      />
    );
  }

  const seed = randomInt(1, 2 ** 31);
  // As respostas NÃO vão para o cliente: a correção acontece no servidor.
  const questions = lessonQuestions(level, skill, seed, lesson).map(({ q, options }) => ({ q, options }));
  return (
    <Lesson
      key={`${level.id}-${skill}-${lesson}`}
      ref_={{ trackId: p.track.id, levelId: level.id, skill, seed, lesson }}
      skillName={skills.find((s) => s.id === skill)!.name}
      levelName={level.name}
      questions={questions}
      passage={skill === 'read' ? lessonPassage(level, 'read', lesson)!.text : null}
      listening={skill === 'listen' ? { text: lessonPassage(level, 'listen', lesson)!.text, lang: p.track.speechLang } : null}
      part={part}
    />
  );
}

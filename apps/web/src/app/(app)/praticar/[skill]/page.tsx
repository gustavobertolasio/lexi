import { getLevel, lessonQuestions, SkillId, skills, writingTask } from '@lexi/content';
import type { Metadata } from 'next';
import { randomInt } from 'node:crypto';
import { notFound } from 'next/navigation';
import { loadProgress } from '@/lib/data';
import { Lesson } from './lesson';
import { Writing } from './writing';

export const metadata: Metadata = { title: 'Lição' };

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ skill: string }>;
  searchParams: Promise<{ nivel?: string }>;
}) {
  const parsed = SkillId.safeParse((await params).skill);
  if (!parsed.success) notFound();
  const skill = parsed.data;
  const p = await loadProgress();
  const level = getLevel(p.track, (await searchParams).nivel ?? p.level.id);

  if (skill === 'write') {
    const task = writingTask(level);
    if (!task) notFound();
    // Rubrica, modelo e calibração ficam no servidor.
    return (
      <Writing
        ref_={{ trackId: p.track.id, levelId: level.id, taskId: task.id }}
        levelName={level.name}
        title={task.title}
        prompt={task.prompt}
        guidance={task.guidance}
        minWords={task.rubric.minWords}
        maxWords={task.rubric.maxWords}
      />
    );
  }

  const seed = randomInt(1, 2 ** 31);
  // As respostas NÃO vão para o cliente: a correção acontece no servidor.
  const questions = lessonQuestions(level, skill, seed).map(({ q, options }) => ({ q, options }));
  return (
    <Lesson
      ref_={{ trackId: p.track.id, levelId: level.id, skill, seed }}
      skillName={skills.find((s) => s.id === skill)!.name}
      levelName={level.name}
      questions={questions}
      passage={skill === 'read' ? level.reading.text : null}
      listening={skill === 'listen' ? { text: level.listening.text, lang: p.track.speechLang } : null}
    />
  );
}

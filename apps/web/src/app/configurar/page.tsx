import { purposes, skills, tracks } from '@lexi/content';
import type { Metadata } from 'next';
import { requireProfile } from '@/lib/data';
import { Stepper } from './stepper';

export const metadata: Metadata = { title: 'Configurar plano' };

export default async function Page() {
  const { profile } = await requireProfile({ onboarded: false });
  // Só o necessário para o cliente (sem respostas de lições, exceto as do nivelamento).
  const trackOptions = tracks.map((t) => ({
    id: t.id,
    title: t.title,
    description: t.description,
    soon: t.status !== 'published',
    levels: t.levels.map((l) => ({ id: l.id, name: l.name, cefr: l.cefr })),
    placement: t.levels.map((l) => l.grammar[l.grammar.length - 1]!),
  }));
  return (
    <Stepper
      firstName={profile.name.split(/\s+/)[0] ?? profile.name}
      tracks={trackOptions}
      purposes={purposes.map((p) => ({ ...p }))}
      skills={skills}
      initial={{
        purpose: profile.purpose,
        trackId: profile.track_id,
        levelId: profile.level_id,
        examDate: profile.exam_date,
        minutes: profile.minutes_per_day,
        reminder: profile.reminder_time?.slice(0, 5) ?? null,
        focus: profile.focus,
      }}
    />
  );
}

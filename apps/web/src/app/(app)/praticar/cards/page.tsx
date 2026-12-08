import type { Metadata } from 'next';
import { loadProgress } from '@/lib/data';
import { supabaseServer } from '@/lib/supabase/server';
import { Flashcards } from './flashcards';

export const metadata: Metadata = { title: 'Flashcards' };

export default async function Page() {
  const p = await loadProgress();
  const supabase = await supabaseServer();
  const { data } = await supabase
    .from('srs_cards')
    .select('card_index, due')
    .eq('user_id', p.user.id)
    .eq('track_id', p.track.id)
    .eq('level_id', p.level.id);
  const seen = new Map((data ?? []).map((c) => [c.card_index as number, c.due as string]));
  const due = [...seen].filter(([, d]) => d <= p.today).map(([i]) => i);
  const fresh = p.level.cards.map((_, i) => i).filter((i) => !seen.has(i)).slice(0, 6);
  const queue = [...due, ...fresh];
  return (
    <Flashcards
      levelName={p.level.name}
      lang={p.track.speechLang}
      cards={queue.map((i) => ({ index: i, ...p.level.cards[i]! }))}
    />
  );
}

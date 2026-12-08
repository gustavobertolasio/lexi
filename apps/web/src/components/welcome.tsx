'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { CelebrationQueue } from './celebrate';

/** Mostra a celebração de "plano criado" logo após o onboarding (?boasvindas=1). */
export function WelcomeSheet() {
  const params = useSearchParams();
  const router = useRouter();
  if (params.get('boasvindas') !== '1') return null;
  return (
    <CelebrationQueue
      items={[{ seal: 'Plano criado', title: 'Tudo pronto', text: 'Sua trilha está montada. Ganhe XP, mantenha a sequência e desbloqueie conquistas.' }]}
      onDone={() => router.replace('/inicio')}
    />
  );
}

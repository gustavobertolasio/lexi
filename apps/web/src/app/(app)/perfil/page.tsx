import { BlockHeader } from '@lexi/ui';
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';
import { TopBar } from '@/components/nav';
import { loadProgress } from '@/lib/data';
import { supabaseServer } from '@/lib/supabase/server';
import { DeleteAccount, MarketingToggle, ThemePicker } from './client';
import { SubmitButton } from '@/components/submit-button';

export const metadata: Metadata = { title: 'Perfil' };
const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('pt-BR');

export default async function Page() {
  const p = await loadProgress();
  const supabase = await supabaseServer();
  const { data: consents } = await supabase
    .from('consents')
    .select('kind, version, granted, created_at')
    .order('created_at', { ascending: false });
  const marketing = consents?.find((c) => c.kind === 'marketing');
  const terms = consents?.find((c) => c.kind === 'terms');
  const theme = (await cookies()).get('theme')?.value ?? 'auto';
  const { profile } = p;

  return (
    <>
      <TopBar title="Perfil" initial={profile.name[0]!.toUpperCase()} />
      <main className="page">
        <div className="split">
          <section className="stack">
            <div className="row" style={{ gap: 16 }}>
              <div className="avatar" style={{ width: 56, height: 56, fontSize: 22 }} aria-hidden="true">
                {profile.name[0]!.toUpperCase()}
              </div>
              <div className="grow">
                <h2>{profile.name}</h2>
                <p className="mu">{p.user.email}</p>
                <p className="xs">Membro desde {new Date(profile.created_at).toLocaleDateString('pt-BR')}</p>
              </div>
            </div>
            <div>
              <BlockHeader title="Meu plano" />
              {[
                ['Trilha', p.track.title],
                ['Nível', `${p.level.name} · ${p.level.cefr}`],
                ['Ritmo', `${profile.minutes_per_day} min/dia`],
                ['Prova', profile.exam_date ? fmt(profile.exam_date) : '—'],
                ['Lembrete', profile.reminder_time?.slice(0, 5) ?? '—'],
              ].map(([k, v], i) => (
                <div key={k} className="item">
                  <span className="n">§ {i + 1}</span>
                  {k}
                  <em>{v}</em>
                </div>
              ))}
              <Link href="/configurar" className="btn btn--block" style={{ marginTop: 16 }}>
                Refazer configuração de objetivos
              </Link>
            </div>
            <div>
              <BlockHeader title="Aparência" />
              <ThemePicker current={theme} />
            </div>
          </section>
          <section className="stack">
            <div>
              <BlockHeader title="Privacidade e dados" aside="LGPD" />
              <div className="stack" style={{ marginTop: 14 }}>
                <MarketingToggle initial={!!marketing?.granted} />
                {terms && (
                  <p className="xs">
                    Termos aceitos (versão {terms.version}) em {new Date(terms.created_at).toLocaleString('pt-BR')}.
                  </p>
                )}
                <a href="/api/me/export" className="btn btn--block btn--go" download>
                  Baixar meus dados (JSON) <span aria-hidden="true">→</span>
                </a>
                <Link href="/privacidade" className="btn btn--block btn--go btn--quiet">
                  Política de Privacidade <span aria-hidden="true">→</span>
                </Link>
                <DeleteAccount />
              </div>
            </div>
            <form action={signOut}>
              <SubmitButton className="btn btn--ghost" pendingText="Saindo…">
                Sair da conta
              </SubmitButton>
            </form>
          </section>
        </div>
      </main>
    </>
  );
}

import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';

/** Portabilidade (LGPD art. 18, V): todos os dados do titular em JSON. Lê com RLS (só os próprios). */
export async function GET() {
  const supabase = await supabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'não autenticado' }, { status: 401 });

  const tables = ['profiles', 'consents', 'xp_events', 'lesson_results', 'stages', 'srs_cards', 'user_badges', 'writing_submissions', 'placement_results'] as const;
  const rows = await Promise.all(tables.map((t) => supabase.from(t).select('*')));
  const body = {
    exportadoEm: new Date().toISOString(),
    conta: { id: user.id, email: user.email, criadaEm: user.created_at },
    ...Object.fromEntries(tables.map((t, i) => [t, rows[i]!.data ?? []])),
  };
  return new NextResponse(JSON.stringify(body, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': 'attachment; filename="meus-dados-lexi.json"',
      'Cache-Control': 'no-store',
    },
  });
}

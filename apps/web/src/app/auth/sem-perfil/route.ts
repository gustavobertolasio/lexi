import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';
import { publicEnv } from '@/lib/env';

/**
 * Sessão válida mas sem linha em `profiles` (ex.: banco sem as migrations).
 * Encerra a sessão para quebrar o laço /inicio ↔ /entrar e explica o problema.
 */
export async function GET() {
  const supabase = await supabaseServer();
  await supabase.auth.signOut();
  return NextResponse.redirect(new URL('/entrar?erro=perfil', publicEnv.NEXT_PUBLIC_SITE_URL));
}

import { NextResponse, type NextRequest } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';

/**
 * Sessão válida mas sem linha em `profiles` (ex.: banco sem as migrations).
 * Encerra a sessão para quebrar o laço /inicio ↔ /entrar e explica o problema.
 */
export async function GET(request: NextRequest) {
  const supabase = await supabaseServer();
  await supabase.auth.signOut();
  return NextResponse.redirect(new URL('/entrar?erro=perfil', request.url));
}

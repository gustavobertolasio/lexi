import type { EmailOtpType } from '@supabase/supabase-js';
import { NextResponse, type NextRequest } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';
import { publicEnv } from '@/lib/env';

/** Link de confirmação de e-mail (produção). Só redireciona para caminhos internos. */
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const tokenHash = url.searchParams.get('token_hash');
  const type = url.searchParams.get('type') as EmailOtpType | null;
  const code = url.searchParams.get('code');
  const supabase = await supabaseServer();
  const ok = code
    ? !(await supabase.auth.exchangeCodeForSession(code)).error
    : tokenHash && type
      ? !(await supabase.auth.verifyOtp({ token_hash: tokenHash, type })).error
      : false;
  return NextResponse.redirect(new URL(ok ? '/configurar' : '/entrar', publicEnv.NEXT_PUBLIC_SITE_URL));
}

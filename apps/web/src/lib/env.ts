import { z } from 'zod';

/** Variáveis públicas, validadas na inicialização (falha cedo se faltar algo). */
export const publicEnv = z
  .object({
    NEXT_PUBLIC_SUPABASE_URL: z.url(),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(20),
    NEXT_PUBLIC_SITE_URL: z.url().default('http://localhost:3000'),
  })
  .parse({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    // Vazio conta como ausente; no Render, RENDER_EXTERNAL_URL já traz o endereço público.
    NEXT_PUBLIC_SITE_URL: blank(process.env.NEXT_PUBLIC_SITE_URL) ?? blank(process.env.RENDER_EXTERNAL_URL),
  });

function blank(v: string | undefined) {
  const t = v?.trim().replace(/\/+$/, '');
  return t ? t : undefined;
}

# Lexi — inglês jurídico (TOLES)

Monorepo pnpm: `apps/web` (Next.js 16), `packages/core` (regras de XP/nível/SRS), `packages/content` (conteúdo validado por Zod), `packages/ui` (design system), `supabase/` (migrations + RLS).

## Rodar localmente
```powershell
pnpm install
npx supabase@latest start          # Docker necessário; aplica as migrations
# copie as chaves de `npx supabase status` para apps/web/.env.local (ver .env.example)
pnpm dev                            # http://localhost:3000
```

## Testes
- `pnpm test` — unitários (Vitest, 100% no core)
- `pnpm lint && pnpm typecheck`
- `pnpm --filter @lexi/web build && pnpm --filter @lexi/web e2e` — Playwright (mobile + desktop), axe (WCAG 2.1 AA), cabeçalhos/CSP e RLS

## Adicionar conteúdo
Edite `packages/content/src/tracks/*.ts`. O schema Zod recusa questões inválidas no `pnpm test`. (Fase 3: Payload CMS para editar pelo navegador, no mesmo formato.)

## Deploy (Render)
1. Crie um projeto no Supabase Cloud e rode `npx supabase db push`.
2. No Render: New → Blueprint → este repositório (usa `render.yaml`).
3. Preencha as variáveis `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
4. No Supabase → Auth → URL Configuration, adicione `https://SEU-DOMINIO/auth/confirmar`.

## Segurança e LGPD
RLS só-leitura do próprio usuário; toda escrita via server actions com service role; XP recalculado no servidor (teto diário). CSP com nonce, HSTS, sem `X-Powered-By`. Consentimentos versionados, exportação em `/api/me/export`, exclusão definitiva no Perfil.

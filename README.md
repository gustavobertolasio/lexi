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

## Agentes de conteúdo e correção
Dois agentes do Claude Code (`.claude/agents/`) preparam o conteúdo; a plataforma executa:
- `legal-english-author`: nivelamento, trilhas, questões, textos, tarefas de escrita e o briefing de cada nível.
- `legal-english-grader`: rubricas e calibração da escrita livre, explicações das questões e o motor de correção (`packages/core/src/grading.ts`).

Fluxo, contratos e limites em [docs/agentes.md](docs/agentes.md).

## Deploy (Render)
1. Crie um projeto no Supabase Cloud e rode `npx supabase db push`.
2. No Render: New → Blueprint → este repositório (usa `render.yaml`).
3. Preencha as variáveis `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
4. No Supabase → Auth → URL Configuration, adicione `https://SEU-DOMINIO/auth/confirmar`.

## CI/CD
Em todo push/PR: lint, tipos, unitários, auditoria, E2E (com Supabase próprio), Gitleaks e CodeQL.
No `main`, com tudo verde, o job `deploy` aplica as migrations no Supabase (`supabase db push`) e só então dispara o deploy no Render.

Segredos em GitHub → Settings → Environments → `production`:
- `SUPABASE_ACCESS_TOKEN` — supabase.com/dashboard/account/tokens
- `SUPABASE_PROJECT_REF` — o id do projeto (o trecho `xxxx` de `https://xxxx.supabase.co`)
- `SUPABASE_DB_PASSWORD` — a senha do banco (Project Settings → Database)
- `RENDER_DEPLOY_HOOK_URL` — Render → serviço → Settings → Deploy Hook

Migrations novas: `npx supabase migration new nome`, edite o SQL em `supabase/migrations/`, teste com `npx supabase db reset` e faça o commit.

## Segurança e LGPD
RLS só-leitura do próprio usuário; toda escrita via server actions com service role; XP recalculado no servidor (teto diário). CSP com nonce, HSTS, sem `X-Powered-By`. Consentimentos versionados, exportação em `/api/me/export`, exclusão definitiva no Perfil.

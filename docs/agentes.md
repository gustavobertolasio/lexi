# Agentes de conteúdo e correção

Os agentes preparam conteúdo e regras; a plataforma executa. Nenhum agente roda em produção: o que eles produzem vira código versionado, testado no CI e publicado pelo deploy.

```
 legal-english-author ──► legal-english-grader ──► pnpm test (schema + calibração) ──► PR ──► CI ──► deploy
   conteúdo, briefing,      rubricas, calibração,      recusa conteúdo inválido e
   nivelamento, tarefas     explicações, motor         rubricas descalibradas
```

| Agente | Arquivo | Responsável por |
|---|---|---|
| `legal-english-author` | `.claude/agents/legal-english-author.md` | Nivelamento, trilhas, questões, cards, textos, tarefas de escrita, briefing pré-trilha |
| `legal-english-grader` | `.claude/agents/legal-english-grader.md` | Rubricas, calibração, `explain` das questões, motor de correção |

## Como usar (Claude Code, na raiz do repositório)
- "Use o legal-english-author para criar 2 tarefas de escrita de carta de cobrança no nível Higher."
- "Use o legal-english-grader para calibrar as tarefas novas e escrever as explicações."
- Ou os dois em sequência: "Crie com o author e depois calibre com o grader um bloco de 10 itens de nivelamento sobre contratos."

## Contratos
- **Formato**: `packages/content/src/schema.ts`. Conteúdo fora do formato não passa no teste.
- **Correção**: `packages/core/src/grading.ts` (`gradeText`, `placeLevel`). Determinística: mesma resposta, mesma nota.
- **Calibração**: cada tarefa de escrita tem respostas de referência com faixa de nota esperada; `packages/content/test` verifica todas.

## O que a plataforma faz com isso
- **Nivelamento** (`/configurar`): itens servidos sem gabarito, corrigidos no servidor por `placeLevel` (o primeiro bloco não dominado define o nível) e salvos em `placement_results`.
- **Briefing** (`/trilha/[nível]`): o "antes de começar" de cada nível.
- **Escrita** (`/praticar/write`): texto livre corrigido por `gradeText`, com feedback por critério, descontos explicados, modelo de resposta e confiança; salvo em `writing_submissions`.

## Limites conhecidos (e o próximo passo)
A correção por rubrica verifica ideias, registro e forma, mas não entende argumentação fina. Quando houver correção por IA, ela entra como segunda opinião: as rubricas e calibrações daqui continuam sendo o gabarito de avaliação.

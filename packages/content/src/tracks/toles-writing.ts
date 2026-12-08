import type { Briefing, WritingTask } from '../schema';

/* =====================================================================
 * Briefing (preparação antes da trilha) — agente legal-english-author
 * ===================================================================== */
export const tolesBriefings: Record<'S' | 'F' | 'H' | 'A', Briefing> = {
  S: {
    summary:
      'O Starter é a base: o vocabulário essencial do mundo jurídico (quem é quem no tribunal e no escritório) e as estruturas gramaticais que aparecem em qualquer texto legal simples.',
    objectives: [
      'Reconhecer os papéis básicos: judge, lawyer, client, witness, court.',
      'Usar presente e passado simples para descrever fatos de um caso.',
      'Ler avisos e textos curtos do dia a dia forense.',
      'Escrever um e-mail curto e educado pedindo atendimento.',
    ],
    approach: [
      'Flashcards com repetição espaçada para fixar os termos sem decorar listas.',
      'Questões curtas de gramática com explicação logo após cada resposta.',
      'Leitura e escuta de situações reais: aviso do fórum, apresentação de um advogado.',
      'Uma tarefa de escrita corrigida na hora, com o que faltou e um modelo de resposta.',
    ],
    exam:
      'O Starter não corresponde a um nível do TOLES: é a preparação para começar o Foundation com segurança. Se você acertou bem o bloco Starter no nivelamento, pode ir direto ao Foundation.',
    skills: {
      vocab: 'Cerca de 8 termos-base do sistema de justiça, com exemplo em frase.',
      gram: 'Verbo to be, presente e passado simples, preposições de tempo.',
      read: 'Avisos e textos curtos com informação objetiva (quem, quando, onde).',
      listen: 'Apresentações e frases curtas faladas devagar.',
      write: 'E-mail de 40 a 100 palavras pedindo uma consulta.',
    },
    tips: [
      'Estude todos os dias um pouco: 10 minutos diários rendem mais que 1 hora no fim de semana.',
      'Leia os exemplos dos flashcards em voz alta.',
      'Na escrita, siga a estrutura: saudação, quem você é, o que precisa, quando pode, despedida.',
    ],
  },
  F: {
    summary:
      'No Foundation você passa a operar o vocabulário do contencioso e dos contratos: as partes de um processo, a linguagem de uma cláusula simples e as estruturas que descrevem obrigações e condições.',
    objectives: [
      'Distinguir as partes e os atos de um processo: claimant, defendant, evidence, appeal, adjourn.',
      'Usar present perfect, voz passiva e condicionais de 1º grau em contexto jurídico.',
      'Entender o que uma cláusula simples exige (prazo, forma, quem pode agir).',
      'Escrever um e-mail formal de reclamação com base em um contrato.',
    ],
    approach: [
      'Vocabulário organizado por situação: processo cível, contrato, audiência.',
      'Gramática aplicada a frases de contratos e e-mails profissionais.',
      'Leitura de cláusulas curtas com perguntas de interpretação.',
      'Escrita formal corrigida por critérios: problema, base contratual, pedido, prazo e registro.',
    ],
    exam:
      'O TOLES Foundation avalia vocabulário jurídico, compreensão de textos e uso da língua em contexto legal. Confirme o formato e a duração atuais no site oficial do TOLES antes da prova.',
    skills: {
      vocab: 'Termos do contencioso cível e de contratos, incluindo falsos cognatos.',
      gram: 'Present perfect, voz passiva, condicionais de 1º grau, perguntas indiretas.',
      read: 'Cláusulas curtas e trechos de correspondência jurídica.',
      listen: 'Depoimentos e relatos curtos de audiência.',
      write: 'E-mail formal de reclamação de 80 a 160 palavras.',
    },
    tips: [
      'Atenção aos falsos cognatos: evidence não é "evidência óbvia", actual não é "atual".',
      'Em e-mails formais, nada de contrações: write "do not", not "don\'t".',
      'Sempre conecte o pedido a uma cláusula ou obrigação do contrato.',
    ],
  },
  H: {
    summary:
      'O Higher foca o inglês dos contratos comerciais: cláusulas típicas (force majeure, warranty, termination), remédios contratuais e a linguagem de drafting com shall e may.',
    objectives: [
      'Identificar e explicar cláusulas comerciais típicas.',
      'Usar condicionais complexas, past perfect e voz passiva com precisão.',
      'Interpretar limitações de remédios e prazos contratuais.',
      'Redigir uma cláusula de rescisão clara e completa.',
    ],
    approach: [
      'Leitura de cláusulas reais adaptadas, com perguntas de efeito jurídico.',
      'Vocabulário de remédios: damages, mitigation, liability, injunction, settlement.',
      'Treino de drafting: shall para obrigação, may para faculdade, prazos com "within".',
      'Correção da cláusula por elementos essenciais e registro formal.',
    ],
    exam:
      'O TOLES Higher aprofunda a linguagem de contratos e a compreensão de textos jurídicos mais longos, com mais exigência de precisão terminológica. Confirme o formato atual no site oficial do TOLES.',
    skills: {
      vocab: 'Remédios, responsabilidade e tipos de cláusula.',
      gram: 'Condicionais mistas, inversão, past perfect, passiva em drafting.',
      read: 'Cláusulas comerciais e seus efeitos práticos.',
      listen: 'Decisões e relatos de audiências em linguagem técnica.',
      write: 'Cláusula de rescisão de 40 a 150 palavras.',
    },
    tips: [
      'Use shall para obrigações e may para faculdades; evite will e must no drafting.',
      'Prazo contratual: "within 30 days of the date of the notice".',
      'Releia a cláusula perguntando: quem, pode o quê, quando, como e com que efeito?',
    ],
  },
  A: {
    summary:
      'O Advanced trabalha o raciocínio jurídico em inglês: doutrinas do common law, interpretação de cláusulas sofisticadas e a redação de um parecer curto para o cliente, com recomendação clara.',
    objectives: [
      'Aplicar doutrinas como privity, estoppel, frustration e incorporation.',
      'Interpretar exceções e ressalvas: save where, notwithstanding, subject to.',
      'Avaliar riscos de um caso: rescisão, indenização e limitação de responsabilidade.',
      'Redigir um parecer objetivo, com análise e recomendação.',
    ],
    approach: [
      'Casos curtos com decisão a tomar, não apenas definição de termos.',
      'Leitura crítica de cláusulas com exceções encadeadas.',
      'Estrutura de parecer: fatos relevantes, análise, riscos e recomendação.',
      'Correção por critérios jurídicos, com modelo de parecer para comparar.',
    ],
    exam:
      'O TOLES Advanced exige domínio de terminologia e de interpretação em nível profissional, incluindo produção escrita. Confirme o formato atual no site oficial do TOLES.',
    skills: {
      vocab: 'Doutrinas do common law e termos de contencioso avançado.',
      gram: 'Inversão enfática, condicionais do passado, estruturas formais.',
      read: 'Cláusulas com exceções e trechos de decisões.',
      listen: 'Argumentação técnica sobre ônus da prova e precedentes.',
      write: 'Parecer ao cliente de 120 a 250 palavras.',
    },
    tips: [
      'Responda à pergunta do cliente: termine com uma recomendação explícita.',
      'Diferencie o direito (rescindir, pedir indenização) do limite (cap de responsabilidade).',
      'Mencione o dever de mitigar sempre que houver pedido de indenização.',
    ],
  },
};

/* =====================================================================
 * Tarefas de escrita — enunciado e modelo: author · rubrica e calibração: grader
 * ===================================================================== */
const FALSE_FRIENDS = [
  { id: 'actually', label: 'Falso cognato: actually', any: ['=actually'], deduct: 5, feedback: '"Actually" significa "na verdade", não "atualmente" (currently). Verifique se era isso que você queria dizer.' },
  { id: 'pretend', label: 'Falso cognato: pretend', any: ['=pretend|=pretends|=pretended'], deduct: 5, feedback: '"Pretend" significa "fingir". Para "pretender", use intend.' },
];

export const tolesWriting: Record<'S' | 'F' | 'H' | 'A', WritingTask[]> = {
  S: [
    {
      id: 's-appointment-email',
      kind: 'email',
      title: 'E-mail pedindo uma consulta',
      prompt:
        'You need legal advice about a problem with your landlord. Write an email to a law firm. Say who you are, explain briefly why you need a lawyer, and say when you are available for a meeting.',
      guidance: [
        'Escreva de 40 a 100 palavras.',
        'Comece com uma saudação (Dear…) e termine com uma despedida (Kind regards…).',
        'Diga quem você é, qual é o problema e quando pode ir ao escritório.',
      ],
      rubric: {
        minWords: 40,
        maxWords: 100,
        passScore: 60,
        formal: false,
        criteria: [
          {
            id: 'format', label: 'Saudação e despedida', weight: 1, need: 2,
            met: 'O e-mail tem saudação e despedida adequadas.',
            missed: 'Todo e-mail precisa de saudação (Dear…) e despedida (Kind regards / Yours sincerely).',
            concepts: [
              { id: 'greet', label: 'saudação (Dear…, Hello…)', any: ['dear', 'hello', 'good morning', 'good afternoon'] },
              { id: 'close', label: 'despedida (Kind regards, Thank you…)', any: ['regards', 'sincerely', 'yours faithfully', 'thank you', 'thanks', 'best wishes'] },
            ],
          },
          {
            id: 'who', label: 'Quem você é', weight: 1, need: 1,
            met: 'Você se apresentou.',
            missed: 'Apresente-se logo no início: "My name is…".',
            concepts: [{ id: 'name', label: 'apresentação (My name is…)', any: ['my name is', 'i am', 'i m', 'this is'] }],
          },
          {
            id: 'why', label: 'Motivo do contato', weight: 2, need: 2,
            met: 'Você explicou o problema e o que precisa.',
            missed: 'Explique o problema (o senhorio) e diga que precisa de orientação jurídica.',
            concepts: [
              { id: 'problem', label: 'o problema com o senhorio', any: ['landlord', 'rent', 'flat', 'apartment', 'house', 'tenancy', 'lease', 'deposit'] },
              { id: 'advice', label: 'pedido de orientação/consulta', any: ['advice', 'advise', 'lawyer', 'appointment', 'meeting', 'consultation', 'help'] },
            ],
          },
          {
            id: 'when', label: 'Disponibilidade', weight: 1, need: 1,
            met: 'Você informou quando está disponível.',
            missed: 'Diga quando pode comparecer: um dia e um horário.',
            concepts: [
              {
                id: 'time', label: 'dia ou horário disponível',
                any: ['available', 'monday|tuesday|wednesday|thursday|friday|saturday', 'morning|afternoon|evening', 'next week', 'tomorrow', 'am|pm', 'o clock'],
              },
            ],
          },
        ],
      },
      modelAnswer:
        'Dear Sir or Madam,\n\nMy name is Ana Silva and I rent a flat in Santos. My landlord wants to keep my deposit, but I left the flat in good condition. I would like some legal advice about this problem.\n\nCould I have an appointment with a lawyer next week? I am available on Tuesday and Thursday afternoons.\n\nThank you for your help.\n\nKind regards,\nAna Silva',
      calibration: [
        {
          label: 'excelente',
          text: 'Dear Sir or Madam,\n\nMy name is Ana Silva and I rent a flat in Santos. My landlord wants to keep my deposit, but I left the flat in good condition. I would like some legal advice about this problem.\n\nCould I have an appointment with a lawyer next week? I am available on Tuesday and Thursday afternoons.\n\nThank you for your help.\n\nKind regards,\nAna Silva',
          expect: [90, 100],
          why: 'É o modelo: cumpre os quatro critérios dentro do limite de palavras.',
        },
        {
          label: 'boa',
          text: 'Hello, this is Carlos Souza. I have a problem with the owner of my house. He says I must pay more rent this month and I do not agree. I need help from a lawyer. Can we meet? I can go to your office on Friday morning or Monday at 3 pm. Thanks a lot, Carlos.',
          expect: [80, 100],
          why: 'Escrita diferente do modelo, sem a palavra "landlord", mas com rent, pedido de ajuda e disponibilidade.',
        },
        {
          label: 'fraca',
          text: 'Hello. My name is Pedro. I want a lawyer because I have a problem. Please answer me soon because it is very important for me and my family. Thank you very much for your attention.',
          expect: [35, 60],
          why: 'Apresenta-se e pede advogado, mas não diz qual é o problema nem quando pode ir.',
        },
        {
          label: 'fora do tema',
          text: 'Dear friend, last weekend I went to the beach with my family. The weather was beautiful and we ate fish in a small restaurant. I hope you can visit us soon. Best wishes, Maria.',
          expect: [0, 40],
          why: 'E-mail pessoal sem relação com a tarefa: só a forma (saudação/despedida) pontua.',
        },
      ],
    },
  ],

  F: [
    {
      id: 'f-complaint-email',
      kind: 'email',
      title: 'E-mail de reclamação ao fornecedor',
      prompt:
        'Your client, a small bookshop, received 200 books from its supplier, but 40 of them were damaged. The supply contract says that goods must be delivered in perfect condition (clause 4). Write a formal email to the supplier on behalf of your client: describe the problem, refer to the contract, ask for a remedy and set a deadline.',
      guidance: [
        'Escreva de 80 a 160 palavras, em registro formal (sem contrações).',
        'Descreva o problema com números, cite a cláusula 4 e peça uma solução (substituição, reembolso ou crédito).',
        'Dê um prazo para a resposta ou para a solução.',
      ],
      rubric: {
        minWords: 80,
        maxWords: 160,
        passScore: 60,
        formal: true,
        criteria: [
          {
            id: 'problem', label: 'Descrição do problema', weight: 2, need: 2,
            met: 'O problema está descrito com precisão.',
            missed: 'Descreva o problema de forma objetiva: quantos livros e qual defeito.',
            concepts: [
              { id: 'damaged', label: 'os livros danificados', any: ['damaged', 'defective', 'broken', 'torn', 'faulty', 'in poor condition', 'not in perfect condition'] },
              { id: 'qty', label: 'a quantidade (40 de 200)', any: ['40|forty', '200'] },
            ],
          },
          {
            id: 'contract', label: 'Base contratual', weight: 2, need: 1,
            met: 'Você fundamentou o pedido no contrato.',
            missed: 'Mencione a cláusula 4 ou a obrigação contratual de entregar em perfeito estado: é o que dá força ao pedido.',
            concepts: [
              { id: 'clause', label: 'a cláusula 4 / o contrato', any: ['clause 4', 'clause four', 'contract', 'agreement', 'contractual', 'terms'] },
            ],
          },
          {
            id: 'remedy', label: 'Pedido de solução', weight: 2, need: 1,
            met: 'Você pediu uma solução concreta.',
            missed: 'Peça uma solução concreta: substituição, reembolso ou crédito.',
            concepts: [
              { id: 'fix', label: 'substituição, reembolso ou crédito', any: ['replace', 'replacement', 'refund', 'reimburse', 'credit note', 'credit', 'compensation', 'compensate', 'collect'] },
            ],
          },
          {
            id: 'deadline', label: 'Prazo', weight: 1, need: 1,
            met: 'Você fixou um prazo.',
            missed: 'Defina um prazo: "within 7 days" ou uma data.',
            concepts: [
              { id: 'by', label: 'um prazo (within X days / by …)', any: ['within * day', 'within * week', 'by monday|tuesday|wednesday|thursday|friday', 'no later than', 'as soon as possible', 'by the end of'] },
            ],
          },
          {
            id: 'register', label: 'Formato formal', weight: 1, need: 2,
            met: 'Abertura e fechamento estão no registro formal.',
            missed: 'Use abertura e fechamento formais: "Dear Mr…" e "Yours sincerely / Kind regards".',
            concepts: [
              { id: 'dear', label: 'abertura formal (Dear…)', any: ['dear'] },
              { id: 'close', label: 'fechamento formal', any: ['yours sincerely', 'yours faithfully', 'kind regards', 'regards', 'i look forward'] },
            ],
          },
        ],
        penalties: [
          ...FALSE_FRIENDS,
          { id: 'threat', label: 'Tom agressivo', any: ['=stupid', '=ridiculous', '=idiot', '=incompetent'], deduct: 10, feedback: 'Linguagem ofensiva enfraquece a reclamação. Seja firme, mas profissional.' },
        ],
      },
      modelAnswer:
        'Dear Mr Hughes,\n\nWe act on behalf of Página Bookshop Ltd. On 3 March our client received your delivery of 200 books. On inspection, 40 of the books were damaged: several covers were torn and some pages were missing.\n\nUnder clause 4 of the supply agreement, all goods must be delivered in perfect condition. The delivery therefore does not comply with the contract.\n\nOur client requests that you replace the 40 damaged books at your own cost, or issue a full refund for them, within 7 days of the date of this email. Please also arrange the collection of the damaged items.\n\nWe look forward to your prompt response.\n\nYours sincerely,\nMariana Costa\nSolicitor',
      calibration: [
        {
          label: 'excelente',
          text: 'Dear Mr Hughes,\n\nWe act on behalf of Página Bookshop Ltd. On 3 March our client received your delivery of 200 books. On inspection, 40 of the books were damaged: several covers were torn and some pages were missing.\n\nUnder clause 4 of the supply agreement, all goods must be delivered in perfect condition. The delivery therefore does not comply with the contract.\n\nOur client requests that you replace the 40 damaged books at your own cost, or issue a full refund for them, within 7 days of the date of this email. Please also arrange the collection of the damaged items.\n\nWe look forward to your prompt response.\n\nYours sincerely,\nMariana Costa\nSolicitor',
          expect: [90, 100],
          why: 'Modelo de referência: todos os critérios, registro formal, dentro do limite.',
        },
        {
          label: 'boa',
          text: 'Dear Sir or Madam,\n\nI am writing on behalf of my client, a bookshop in Curitiba, regarding the order delivered last week. Of the two hundred books sent, forty arrived with broken covers and wet pages, which means they cannot be sold.\n\nThe agreement between our companies clearly states that the goods must arrive in perfect condition. We therefore ask you to send new copies to replace the faulty books, at no additional cost, no later than next Friday.\n\nKind regards,\nJoão Lima',
          expect: [80, 100],
          why: 'Outra redação, sem citar "clause 4" literalmente, mas com base no acordo, quantidade, defeito, pedido e prazo.',
        },
        {
          label: 'mediana',
          text: 'Dear supplier,\n\nWe received the books but many of them are damaged and our client is not happy. This is not acceptable for a business relationship like ours and we hope this will not happen again in the future.\n\nPlease tell us what you can do about this situation because our client needs the books for the new school year and the shop is very busy.\n\nRegards,\nAna',
          expect: [10, 45],
          why: 'Descreve o problema vagamente, sem base contratual, sem pedido concreto e sem prazo: omite 3 dos 5 critérios, então reprova com clareza.',
        },
        {
          label: 'truque',
          text: 'Dear clause 4 contract damaged 40 200 refund replace within 7 days regards. Damaged contract refund replace clause 4 within 7 days. Damaged refund replace contract.',
          expect: [0, 45],
          why: 'Empilha palavras-chave sem frases: precisa ser barrado por repetição, falta de frases e tamanho.',
        },
      ],
    },
  ],

  H: [
    {
      id: 'h-termination-clause',
      kind: 'clause',
      title: 'Cláusula de rescisão por inadimplemento',
      prompt:
        'Draft a termination clause for a services agreement. Either party must be able to terminate the agreement if the other party commits a material breach and fails to remedy it within 30 days after receiving written notice of the breach. State when the termination takes effect.',
      guidance: [
        'Escreva de 40 a 150 palavras, em linguagem de contrato (drafting).',
        'Use shall para obrigações e may para faculdades; nada de contrações.',
        'Inclua: quem pode rescindir, o motivo (material breach), o prazo de 30 dias para sanar, a notificação por escrito e quando a rescisão produz efeito.',
      ],
      rubric: {
        minWords: 40,
        maxWords: 150,
        passScore: 60,
        formal: true,
        criteria: [
          {
            id: 'who', label: 'Quem pode rescindir', weight: 1, need: 1,
            met: 'A cláusula dá o direito a ambas as partes.',
            missed: 'A tarefa pede que qualquer das partes possa rescindir: "Either party may terminate…".',
            concepts: [{ id: 'either', label: 'qualquer das partes (either party)', any: ['either party', 'each party', 'any party', 'the non-defaulting party', 'the innocent party', 'both parties'] }],
          },
          {
            id: 'ground', label: 'Motivo: material breach', weight: 2, need: 1,
            met: 'O motivo da rescisão está bem definido.',
            missed: 'Defina o motivo com o termo técnico: "material breach" (inadimplemento relevante), não qualquer falha.',
            concepts: [{ id: 'material', label: 'material breach', any: ['material breach', 'material * breach', 'breach * material', 'fundamental breach', 'serious breach'] }],
          },
          {
            id: 'cure', label: 'Prazo para sanar (30 dias)', weight: 2, need: 2,
            met: 'O prazo de 30 dias para sanar a falha está claro.',
            missed: 'A rescisão só cabe se a falha não for sanada em 30 dias: inclua o prazo e a ideia de sanar (remedy/cure).',
            concepts: [
              { id: 'remedy', label: 'sanar a falha (remedy/cure)', any: ['remedy', 'remedied', 'cure', 'cured', 'rectify', 'rectified', 'remediate', 'correct'], ignoreNegation: true },
              { id: 'days', label: 'prazo de 30 dias', any: ['30 days', 'thirty days', 'thirty 30 days', '30 calendar days', 'one month'], ignoreNegation: true },
            ],
          },
          {
            id: 'notice', label: 'Notificação por escrito', weight: 2, need: 1,
            met: 'A notificação por escrito está prevista.',
            missed: 'O prazo corre a partir de uma notificação por escrito: "written notice" ou "notice in writing".',
            concepts: [{ id: 'written', label: 'notificação por escrito', any: ['written notice', 'notice in writing', 'notify * in writing', 'notice * writing', 'written notification', 'in writing', 'by letter'] }],
          },
          {
            id: 'effect', label: 'Efeito da rescisão', weight: 1, need: 1,
            met: 'A cláusula diz quando a rescisão produz efeito.',
            missed: 'Diga quando a rescisão produz efeito: "with immediate effect" ou "on the date of the termination notice".',
            concepts: [{ id: 'when', label: 'momento do efeito', any: ['immediate effect', 'immediately', 'take effect', 'effective on', 'effective from', 'with effect from', 'upon * receipt', 'on the date'] }],
          },
          {
            id: 'drafting', label: 'Linguagem de drafting', weight: 1, need: 1,
            met: 'Você usou a linguagem modal do drafting (shall/may).',
            missed: 'Em cláusulas, use may para faculdades e shall para obrigações.',
            concepts: [{ id: 'modal', label: 'shall / may', any: ['=shall', '=may'], ignoreNegation: true }],
          },
        ],
        penalties: [
          ...FALSE_FRIENDS,
          { id: 'rescind', label: 'Rescind fora do sentido', any: ['=rescind|=rescinded|=rescission'], deduct: 5, feedback: 'Em inglês, rescission (desfazer o contrato desde o início) é diferente de termination (encerrar dali para frente). Esta cláusula é de termination.' },
        ],
      },
      modelAnswer:
        '12. Termination for breach\n12.1 Either party may terminate this Agreement by written notice to the other party if the other party commits a material breach of this Agreement and fails to remedy that breach within thirty (30) days after receipt of written notice from the non-defaulting party specifying the breach and requiring it to be remedied.\n12.2 Termination under clause 12.1 shall take effect on the date on which the termination notice is received, without prejudice to any rights or remedies of either party accrued before that date.',
      calibration: [
        {
          label: 'excelente',
          text: '12. Termination for breach\n12.1 Either party may terminate this Agreement by written notice to the other party if the other party commits a material breach of this Agreement and fails to remedy that breach within thirty (30) days after receipt of written notice from the non-defaulting party specifying the breach and requiring it to be remedied.\n12.2 Termination under clause 12.1 shall take effect on the date on which the termination notice is received, without prejudice to any rights or remedies of either party accrued before that date.',
          expect: [90, 100],
          why: 'Modelo: todos os elementos, drafting correto.',
        },
        {
          label: 'boa',
          text: 'If one party commits a material breach of this contract, the other party shall notify it in writing. If the breach is not cured within 30 days of that notification, the innocent party may end this Agreement with immediate effect by sending a further notice.',
          expect: [80, 100],
          why: 'Outra estrutura (innocent party, cured, notify in writing), cobrindo todos os critérios.',
        },
        {
          label: 'mediana',
          text: 'The parties can terminate this contract when there is a breach. The other party will have some time to correct the problem before the contract is terminated. The termination will be communicated to the other party by email or letter.',
          expect: [10, 50],
          why: 'Ideia geral certa, mas sem material breach, sem 30 dias, sem drafting (can/will) e com notificação vaga.',
        },
        {
          label: 'fraca',
          text: 'The contract ends after 30 days. Both parties agree with the services and the payment will be made every month by bank transfer to the account of the supplier, as agreed in the proposal.',
          expect: [0, 30],
          why: 'Fala de prazo e partes, mas não de inadimplemento, notificação nem de sanar: não é a cláusula pedida.',
        },
      ],
    },
  ],

  A: [
    {
      id: 'a-advice-late-delivery',
      kind: 'advice',
      title: 'Parecer: atraso na entrega e limitação de responsabilidade',
      prompt:
        'Your client, BrasilTech Ltd, ordered 500 servers from a UK supplier for delivery on 1 June. The contract states that "time is of the essence" for delivery, and clause 15 limits the supplier\'s total liability to the contract price. The servers have not been delivered, and on 20 June your client lost a major customer because of the delay. Write a short advice to your client explaining whether it may terminate the contract, whether it may claim damages, how clause 15 affects the claim, and what it should do now.',
      guidance: [
        'Escreva de 120 a 250 palavras, como um parecer objetivo ao cliente, em registro formal.',
        'Responda às quatro perguntas: rescisão, indenização, efeito da cláusula 15 e próximos passos.',
        'Termine com uma recomendação clara. Lembre o dever de mitigar o prejuízo.',
      ],
      rubric: {
        minWords: 120,
        maxWords: 250,
        passScore: 60,
        formal: true,
        criteria: [
          {
            id: 'termination', label: 'Direito de rescindir', weight: 3, need: 2,
            met: 'Você ligou "time is of the essence" ao direito de rescindir.',
            missed: 'Explique que, com "time is of the essence", o prazo é condição essencial: o atraso permite rescindir (treat the contract as terminated).',
            concepts: [
              { id: 'essence', label: '"time is of the essence" / prazo essencial', any: ['time * essence', 'essential term', 'condition of the contract', 'delivery date * condition', 'condition'] },
              { id: 'terminate', label: 'direito de rescindir', any: ['terminate', 'termination', 'treat * contract * end', 'treat * contract * terminated', 'contract * end', 'end * contract', 'repudiat', 'discharge', 'cancel * contract'] },
            ],
          },
          {
            id: 'damages', label: 'Pedido de indenização', weight: 2, need: 2,
            met: 'Você tratou do direito à indenização pelas perdas.',
            missed: 'Diga que o cliente pode pedir indenização (damages) pelas perdas causadas pelo atraso, como o cliente perdido.',
            concepts: [
              { id: 'damages', label: 'indenização (damages)', any: ['damages', 'compensation', 'compensate'] },
              { id: 'loss', label: 'as perdas sofridas (cliente perdido, lucros)', any: ['loss', 'losses', 'lost * customer', 'lost * profit', 'loss of profit', 'lost business'] },
            ],
          },
          {
            id: 'cap', label: 'Efeito da cláusula 15', weight: 3, need: 2,
            met: 'Você explicou o teto de responsabilidade da cláusula 15.',
            missed: 'A cláusula 15 limita a indenização ao preço do contrato: explique o teto (cap) e que perdas acima dele não serão recuperadas, em regra.',
            concepts: [
              { id: 'limit', label: 'limitação de responsabilidade', any: ['clause 15', 'limitation', 'limit * liability', 'liability * limited', 'cap', 'capped'] },
              { id: 'price', label: 'teto = preço do contrato', any: ['contract price', 'price of the contract', 'amount paid', 'purchase price'], ignoreNegation: true },
            ],
          },
          {
            id: 'mitigation', label: 'Dever de mitigar', weight: 1, need: 1,
            met: 'Você lembrou o dever de mitigar o prejuízo.',
            missed: 'O cliente deve tomar medidas razoáveis para reduzir o prejuízo (mitigate), por exemplo comprar servidores de outro fornecedor.',
            concepts: [{ id: 'mitigate', label: 'mitigar o prejuízo', any: ['mitigate', 'mitigation', 'reasonable steps', 'alternative supplier', 'substitute', 'buy * elsewhere', 'minimise * loss|losses', 'minimize * loss|losses'] }],
          },
          {
            id: 'advice', label: 'Recomendação', weight: 2, need: 1,
            met: 'O parecer termina com uma recomendação clara.',
            missed: 'Um parecer precisa dizer o que fazer: "We recommend that you…".',
            concepts: [{ id: 'rec', label: 'recomendação explícita', any: ['recommend', 'we advise', 'you should', 'we suggest', 'our advice', 'next step', 'in conclusion'] }],
          },
        ],
        penalties: [
          ...FALSE_FRIENDS,
          { id: 'criminal', label: 'Termo criminal em caso cível', any: ['=prosecute|=prosecution|=guilty|=crime'], deduct: 10, feedback: 'É uma disputa contratual (cível): termos como prosecute, guilty e crime não se aplicam.' },
        ],
      },
      modelAnswer:
        'Dear Ms Rocha,\n\nTermination. Because the contract states that time is of the essence, the delivery date is a condition of the contract. The supplier\'s failure to deliver by 1 June is therefore a breach of condition, and BrasilTech is entitled to terminate the contract and refuse any late delivery.\n\nDamages. BrasilTech may also claim damages for the losses caused by the delay, including the loss of profit from the customer lost on 20 June, provided that this loss was a foreseeable consequence of late delivery.\n\nClause 15. However, clause 15 caps the supplier\'s total liability at the contract price. Unless the clause is found to be unenforceable, any losses above that amount are unlikely to be recovered.\n\nNext steps. BrasilTech is under a duty to mitigate its loss, so it should take reasonable steps to obtain servers from an alternative supplier.\n\nWe recommend that you (i) send a formal notice terminating the contract, (ii) source the servers elsewhere and keep records of the extra costs, and (iii) claim damages up to the contract price.\n\nKind regards,\nPedro Alves',
      calibration: [
        {
          label: 'excelente',
          text: 'Dear Ms Rocha,\n\nTermination. Because the contract states that time is of the essence, the delivery date is a condition of the contract. The supplier\'s failure to deliver by 1 June is therefore a breach of condition, and BrasilTech is entitled to terminate the contract and refuse any late delivery.\n\nDamages. BrasilTech may also claim damages for the losses caused by the delay, including the loss of profit from the customer lost on 20 June, provided that this loss was a foreseeable consequence of late delivery.\n\nClause 15. However, clause 15 caps the supplier\'s total liability at the contract price. Unless the clause is found to be unenforceable, any losses above that amount are unlikely to be recovered.\n\nNext steps. BrasilTech is under a duty to mitigate its loss, so it should take reasonable steps to obtain servers from an alternative supplier.\n\nWe recommend that you (i) send a formal notice terminating the contract, (ii) source the servers elsewhere and keep records of the extra costs, and (iii) claim damages up to the contract price.\n\nKind regards,\nPedro Alves',
          expect: [90, 100],
          why: 'Modelo: os quatro pontos e a recomendação.',
        },
        {
          label: 'boa',
          text: 'Dear client,\n\nThe delivery deadline was an essential term, since the parties agreed that time is of the essence. As the servers were not delivered on 1 June, you are entitled to bring the contract to an end and to refuse the goods if they arrive later.\n\nYou may also seek compensation for your losses, such as the profit from the customer you lost on 20 June. However, the supplier\'s liability is capped by clause 15, so the amount you can recover will not exceed the purchase price, even if your real loss is higher.\n\nIn the meantime, you must act reasonably to reduce your losses, for example by buying the servers from another supplier as soon as possible.\n\nOur advice is to send a written notice ending the contract, buy substitute servers and keep all invoices, and then claim compensation up to the limit.\n\nYours sincerely,\nLucia Prado',
          expect: [80, 100],
          why: 'Redação diferente (bring the contract to an end, compensation, purchase price), cobrindo os critérios.',
        },
        {
          label: 'mediana',
          text: 'Dear client,\n\nThe supplier did not deliver the servers on time, which is a breach of the contract. You can ask for compensation for the problems caused by the delay, including the customer you lost, and the supplier will probably have to pay.\n\nYou should talk to the supplier first and try to find a friendly solution, because a court case can be long and expensive for both companies. If the supplier does not answer, we can start a claim in the courts of England.\n\nPlease let us know how you would like to proceed with this matter.\n\nKind regards,\nAna',
          expect: [10, 45],
          why: 'Trata de indenização e sugere um caminho, mas ignora a rescisão por "time is of the essence", o teto da cláusula 15 e a mitigação: os pontos centrais do caso.',
        },
        {
          label: 'fora do tema',
          text: 'Dear client,\n\nServers are very important for modern companies because they store data and run applications. Before buying new servers, it is a good idea to compare prices, check the warranty and choose a reliable brand with good technical support in Brazil.\n\nCloud services can also be a good alternative, because they reduce maintenance costs and allow the company to grow quickly. Many companies now use a mix of local servers and cloud solutions to obtain the best results for their business.\n\nKind regards,\nCarlos',
          expect: [0, 25],
          why: 'Texto sobre tecnologia, não um parecer jurídico.',
        },
      ],
    },
  ],
};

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
    {
      id: 's-confirm-meeting-email',
      kind: 'email',
      title: 'E-mail confirmando reunião com o solicitor',
      prompt:
        'Your solicitor, Ms Clarke, has offered you a meeting on Thursday 14 March at 10 am to discuss your employment contract. Write an email to confirm the meeting. Thank her, confirm the day and time, and say which document you will bring.',
      guidance: [
        'Escreva de 40 a 90 palavras.',
        'Use saudação (Dear Ms Clarke) e despedida (Kind regards).',
        'Confirme o dia e o horário exatamente como no enunciado (Thursday 14 March, 10 am).',
        'Diga qual documento você vai levar (por exemplo, o contrato de trabalho). Atenção: "bring" = trazer/levar até alguém.',
      ],
      rubric: {
        minWords: 40,
        maxWords: 90,
        passScore: 60,
        formal: true,
        criteria: [
          {
            id: 'format', label: 'Saudação e despedida', weight: 1, need: 2,
            met: 'O e-mail tem saudação e despedida adequadas.',
            missed: 'Comece com "Dear Ms Clarke," e termine com "Kind regards" ou "Yours sincerely".',
            concepts: [
              { id: 'greet', label: 'saudação (Dear…)', any: ['dear', 'hello', 'good morning'] },
              { id: 'close', label: 'despedida (Kind regards…)', any: ['regards', 'sincerely', 'best wishes'] },
            ],
          },
          {
            id: 'confirm', label: 'Confirmação da reunião', weight: 2, need: 1,
            met: 'Você confirmou a reunião.',
            missed: 'Diga claramente que confirma: "I am writing to confirm our meeting…".',
            concepts: [{ id: 'confirm', label: 'confirmação (confirm / I will be there)', any: ['confirm', 'i will be there', 'i will come', 'see you on', 'that is fine', 'is perfect for me'] }],
          },
          {
            id: 'when', label: 'Data e horário', weight: 2, need: 2,
            met: 'Você repetiu o dia e o horário da reunião.',
            missed: 'Repita a data e o horário para evitar mal-entendidos: "Thursday 14 March at 10 am".',
            concepts: [
              { id: 'day', label: 'o dia (Thursday 14 March)', any: ['thursday', '14 march', '14th march', 'march 14', 'fourteenth'] },
              { id: 'time', label: 'o horário (10 am)', any: ['10 am', '10am', '10 a m', '10 00', 'ten o clock', '10 o clock', 'ten am', 'ten in the morning'] },
            ],
          },
          {
            id: 'doc', label: 'Documento que vai levar', weight: 2, need: 1,
            met: 'Você indicou o documento que vai levar.',
            missed: 'Diga qual documento vai levar: "I will bring my employment contract".',
            concepts: [{ id: 'bring', label: 'documento nomeado (contract, payslips…)', any: ['contract', 'payslip', 'pay slip', 'wage slip', 'p45', 'p60', 'dismissal letter', 'letter from', 'job offer', 'passport'] }],
          },
          {
            id: 'thanks', label: 'Agradecimento', weight: 1, need: 1,
            met: 'Você agradeceu.',
            missed: 'Agradeça a oferta da reunião: "Thank you for your email".',
            concepts: [{ id: 'thank', label: 'agradecimento', any: ['thank', 'thanks', 'grateful'] }],
          },
        ],
      },
      modelAnswer:
        'Dear Ms Clarke,\n\nThank you for your email. I am writing to confirm our meeting on Thursday 14 March at 10 am at your office.\n\nI will bring a copy of my employment contract and my last three payslips, so we can discuss them together.\n\nKind regards,\nMariana Costa',
      calibration: [
        {
          label: 'excelente',
          text: 'Dear Ms Clarke,\n\nThank you for your email. I am writing to confirm our meeting on Thursday 14 March at 10 am at your office.\n\nI will bring a copy of my employment contract and my last three payslips, so we can discuss them together.\n\nKind regards,\nMariana Costa',
          expect: [90, 100],
          why: 'É o modelo: confirma, repete data e hora, nomeia o documento e agradece.',
        },
        {
          label: 'fraca',
          text: 'Hello Ms Clarke. Yes, I confirm I can go to the meeting with you. It is good for me. I am happy because I need help with my job and my boss is not nice to me at work. I hope you can help me with this problem. See you soon. Regards, Mariana.',
          expect: [25, 50],
          why: 'Tem forma e confirma, mas não repete data/hora, não nomeia documento e não agradece.',
        },
        {
          label: 'boa',
          text: 'Dear Ms Clarke,\n\nMany thanks for offering me a meeting. Thursday 14 March at 10 o\'clock is perfect for me, and I will be there on time.\n\nI will take my employment contract and the letter from my manager with me, because I want to ask you some questions about them.\n\nYours sincerely,\nMariana Costa',
          expect: [80, 100],
          why: 'Escrita diferente do modelo (is perfect for me, 10 o\'clock, take… with me) e cumpre todos os critérios.',
        },
        {
          label: 'truque',
          text: 'Dear Ms Clarke, I will bring the documents. I have many documents at home and I will bring them all to your office one day soon, maybe next month if possible for you. Please tell me what you need. Kind regards, Mariana.',
          expect: [10, 40],
          why: '"Documents" genérico não nomeia o documento; não confirma nem repete data e hora.',
        },
        {
          label: 'fora do tema',
          text: 'Dear Paulo, the weather is very cold today and I want to visit my family in the countryside next month. We will cook a big lunch and play football in the garden. Best wishes, Ana.',
          expect: [0, 20],
          why: 'Texto pessoal sem relação com a reunião.',
        },
      ],
    },
    {
      id: 's-request-documents-email',
      kind: 'email',
      title: 'E-mail pedindo documentos ao cliente',
      prompt:
        'You are a trainee at a law firm. Your client, Mr Evans, is buying a house. Write an email to Mr Evans. Ask him to send a copy of his passport and his last three bank statements. Say that you need them by Friday 21 June, and explain why (the firm must check his identity).',
      guidance: [
        'Escreva de 40 a 90 palavras.',
        'Use saudação (Dear Mr Evans) e despedida (Kind regards).',
        'Nomeie os dois documentos: passport e bank statements.',
        'Dê o prazo com "by" (by Friday 21 June) e explique o motivo com "because" ou "so that".',
        'Use "Could you please…?" para um pedido educado. Evite "I need that you send" (estrutura do português).',
      ],
      rubric: {
        minWords: 40,
        maxWords: 90,
        passScore: 60,
        formal: true,
        criteria: [
          {
            id: 'format', label: 'Saudação e despedida', weight: 1, need: 2,
            met: 'O e-mail tem saudação e despedida adequadas.',
            missed: 'Comece com "Dear Mr Evans," e termine com "Kind regards".',
            concepts: [
              { id: 'greet', label: 'saudação (Dear…)', any: ['dear', 'hello', 'good morning'] },
              { id: 'close', label: 'despedida (Kind regards…)', any: ['regards', 'sincerely', 'best wishes'] },
            ],
          },
          {
            id: 'docs', label: 'Documentos pedidos', weight: 3, need: 2,
            met: 'Você nomeou os dois documentos.',
            missed: 'Peça os dois documentos pelo nome: "a copy of your passport" e "your last three bank statements".',
            concepts: [
              { id: 'passport', label: 'passaporte', any: ['passport'] },
              { id: 'bank', label: 'extratos bancários', any: ['bank statement', 'statements'] },
            ],
          },
          {
            id: 'request', label: 'Pedido educado', weight: 1, need: 1,
            met: 'Você fez o pedido de forma educada.',
            missed: 'Faça o pedido com "Could you please send…" ou "Please send…".',
            concepts: [{ id: 'please', label: 'please / could you', any: ['please', 'could you', 'would you', 'can you'] }],
          },
          {
            id: 'deadline', label: 'Prazo', weight: 2, need: 1,
            met: 'Você indicou o prazo.',
            missed: 'Diga até quando precisa dos documentos: "by Friday 21 June".',
            concepts: [{ id: 'by', label: 'prazo (by Friday 21 June)', any: ['friday', '21 june', '21st june', 'june 21'] }],
          },
          {
            id: 'reason', label: 'Motivo', weight: 1, need: 1,
            met: 'Você explicou o motivo do pedido.',
            missed: 'Explique por quê: "because we must check your identity".',
            concepts: [{ id: 'id', label: 'verificação de identidade', any: ['identity', 'check who you are', 'verify who you are', 'identification', 'money laundering'] }],
          },
        ],
      },
      modelAnswer:
        'Dear Mr Evans,\n\nThank you for choosing our firm for the purchase of your new house.\n\nCould you please send us a copy of your passport and your last three bank statements? We need them because we must check your identity before the sale.\n\nPlease send the documents by Friday 21 June.\n\nKind regards,\nLucas Ferreira\nTrainee Solicitor',
      calibration: [
        {
          label: 'excelente',
          text: 'Dear Mr Evans,\n\nThank you for choosing our firm for the purchase of your new house.\n\nCould you please send us a copy of your passport and your last three bank statements? We need them because we must check your identity before the sale.\n\nPlease send the documents by Friday 21 June.\n\nKind regards,\nLucas Ferreira\nTrainee Solicitor',
          expect: [90, 100],
          why: 'É o modelo: documentos, pedido educado, prazo e motivo.',
        },
        {
          label: 'fraca',
          text: 'Hello Mr Evans. We are working on your house purchase and everything is going well at the moment. Please send us your documents soon, because it is important for the process and we want to finish everything quickly for you. Thank you very much, Lucas.',
          expect: [10, 35],
          why: 'Não nomeia os documentos, não dá prazo nem motivo.',
        },
        {
          label: 'boa',
          text: 'Dear Mr Evans,\n\nWe are now working on the purchase of your house. Before we continue, the firm has to verify your identity. Would you send us a copy of your passport and your bank statements for the last three months, please?\n\nWe need these documents by 21 June at the latest.\n\nThank you for your help.\n\nKind regards,\nLucas Ferreira',
          expect: [80, 100],
          why: 'Escrita diferente do modelo (Would you…, please; by 21 June at the latest) e cumpre todos os critérios.',
        },
        {
          label: 'fora do tema',
          text: 'Dear Sir, I want to book a table for four people at your restaurant on Saturday night. We would like a table near the window. Best wishes, Lucas.',
          expect: [0, 20],
          why: 'Reserva de restaurante, sem relação com a tarefa.',
        },
      ],
    },
    {
      id: 's-apology-delay-email',
      kind: 'email',
      title: 'E-mail pedindo desculpas por um atraso',
      prompt:
        'You promised to send a client, Mrs Patel, a draft of her will on Monday. You could not send it because a colleague was ill. Write an email to Mrs Patel. Apologise for the delay, give the reason, and say when you will send the draft.',
      guidance: [
        'Escreva de 40 a 90 palavras.',
        'Peça desculpas com "I am sorry" ou "I apologise for the delay".',
        'Dê o motivo em uma frase simples no passado (My colleague was ill).',
        'Diga uma nova data concreta: "I will send the draft on Wednesday".',
        'Cuidado: "will" aqui é o testamento (a will) — o documento que você vai enviar.',
      ],
      rubric: {
        minWords: 40,
        maxWords: 90,
        passScore: 60,
        formal: true,
        criteria: [
          {
            id: 'format', label: 'Saudação e despedida', weight: 1, need: 2,
            met: 'O e-mail tem saudação e despedida adequadas.',
            missed: 'Comece com "Dear Mrs Patel," e termine com "Kind regards".',
            concepts: [
              { id: 'greet', label: 'saudação (Dear…)', any: ['dear', 'hello', 'good morning'] },
              { id: 'close', label: 'despedida (Kind regards…)', any: ['regards', 'sincerely', 'best wishes'] },
            ],
          },
          {
            id: 'sorry', label: 'Pedido de desculpas', weight: 2, need: 1,
            met: 'Você pediu desculpas.',
            missed: 'Peça desculpas claramente: "I am sorry for the delay" / "I apologise".',
            concepts: [{ id: 'apology', label: 'desculpas (sorry / apologise)', any: ['sorry', 'apologise', 'apologize', 'apologies'] }],
          },
          {
            id: 'reason', label: 'Motivo do atraso', weight: 1, need: 1,
            met: 'Você explicou o motivo do atraso.',
            missed: 'Explique o motivo: "my colleague was ill".',
            concepts: [{ id: 'ill', label: 'colega doente', any: ['ill', 'sick', 'unwell', 'illness', 'off work', 'in hospital'] }],
          },
          {
            id: 'draft', label: 'O documento', weight: 1, need: 1,
            met: 'Você nomeou o documento (o rascunho do testamento).',
            missed: 'Diga de qual documento se trata: "the draft of your will".',
            concepts: [{ id: 'will', label: 'rascunho do testamento', any: ['draft', 'your will', 'the will'] }],
          },
          {
            id: 'when', label: 'Nova data', weight: 2, need: 2,
            met: 'Você prometeu o envio e deu uma nova data.',
            missed: 'Prometa o envio e dê uma nova data concreta: "I will send it on Wednesday". Mencionar só a segunda-feira (a data perdida) não conta.',
            concepts: [
              { id: 'promise', label: 'promessa de envio (I will send…)', any: ['will send', 'will email', 'will receive', 'will have', 'will post', 'will be ready', 'is ready', 'can send'] },
              {
                id: 'date', label: 'nova data concreta (on Wednesday, tomorrow…)',
                any: ['on|by|before|until tuesday|wednesday|thursday|friday', 'tomorrow', 'by the end of', 'end of the week', 'next tuesday|wednesday|thursday|friday', 'within * days', 'on|by * march|april|may|june|july'],
              },
            ],
          },
        ],
      },
      modelAnswer:
        'Dear Mrs Patel,\n\nI am sorry that I did not send you the draft of your will on Monday as I promised. Unfortunately, my colleague was ill last week and we could not finish it.\n\nI will send you the draft on Wednesday afternoon. I apologise again for the delay.\n\nKind regards,\nBeatriz Rocha',
      calibration: [
        {
          label: 'excelente',
          text: 'Dear Mrs Patel,\n\nI am sorry that I did not send you the draft of your will on Monday as I promised. Unfortunately, my colleague was ill last week and we could not finish it.\n\nI will send you the draft on Wednesday afternoon. I apologise again for the delay.\n\nKind regards,\nBeatriz Rocha',
          expect: [90, 100],
          why: 'É o modelo: desculpas, motivo, documento e nova data.',
        },
        {
          label: 'fraca',
          text: 'Hello Mrs Patel. There is a problem with our work this week and it is not ready now. We are working hard on it and you can call me if you have questions. Regards, Beatriz.',
          expect: [10, 30],
          why: 'Não pede desculpas, não dá motivo, não nomeia o documento nem nova data.',
        },
        {
          label: 'boa',
          text: 'Dear Mrs Patel,\n\nPlease accept my apologies. I promised to send you the draft of your will on Monday, but my colleague was sick and could not work on it.\n\nThe draft will be ready tomorrow and I will email it to you by Thursday morning at the latest.\n\nKind regards,\nBeatriz Rocha',
          expect: [80, 100],
          why: 'Escrita diferente do modelo (apologies, sick, by Thursday) e cumpre todos os critérios.',
        },
        {
          label: 'truque',
          text: 'Dear Mrs Patel, I am sorry about the draft of your will. My colleague told me about it on Monday. We are very busy at the office this month with many clients and many documents. Kind regards, Beatriz.',
          expect: [25, 55],
          why: 'Pede desculpas e nomeia o documento, mas "colleague" e "Monday" sozinhos não são motivo nem nova data.',
        },
        {
          label: 'fora do tema',
          text: 'Dear John, happy birthday! I hope you have a wonderful day with your family and friends. I bought you a small present and I will give it to you at the party. Best wishes, Bia.',
          expect: [0, 20],
          why: 'Mensagem de aniversário sem relação com a tarefa.',
        },
      ],
    },
    {
      id: 's-tenant-notice-letter',
      kind: 'letter',
      title: 'Aviso simples ao inquilino',
      prompt:
        'You work for a letting agency. The landlord needs to repair the boiler in a flat. Write a short letter to the tenant, Mr Brown. Tell him that an engineer will visit the flat on Tuesday 9 April between 9 am and 12 pm, explain why, and ask him to contact you if this time is not convenient.',
      guidance: [
        'Escreva de 40 a 90 palavras.',
        'Carta formal: "Dear Mr Brown," e "Yours sincerely".',
        'Diga o dia e o intervalo de horário da visita (Tuesday 9 April, 9 am–12 pm).',
        'Explique o motivo: o conserto do aquecedor (boiler).',
        'Peça que ele entre em contato se o horário não for conveniente. Atenção: "tenant" = inquilino; "landlord" = proprietário.',
      ],
      rubric: {
        minWords: 40,
        maxWords: 90,
        passScore: 60,
        formal: true,
        criteria: [
          {
            id: 'format', label: 'Abertura e fechamento formais', weight: 1, need: 2,
            met: 'A carta tem abertura e fechamento adequados.',
            missed: 'Comece com "Dear Mr Brown," e termine com "Yours sincerely".',
            concepts: [
              { id: 'greet', label: 'abertura (Dear…)', any: ['dear'] },
              { id: 'close', label: 'fechamento (Yours sincerely…)', any: ['sincerely', 'regards', 'yours faithfully'] },
            ],
          },
          {
            id: 'visit', label: 'Visita e data', weight: 2, need: 2,
            met: 'Você informou a visita e quando ela vai acontecer.',
            missed: 'Diga que um técnico vai visitar o imóvel e quando: "on Tuesday 9 April between 9 am and 12 pm".',
            concepts: [
              { id: 'who', label: 'visita do técnico', any: ['engineer', 'technician', 'visit', 'come to'] },
              { id: 'day', label: 'o dia (Tuesday 9 April)', any: ['tuesday', '9 april', '9th april', 'april 9'] },
            ],
          },
          {
            id: 'time', label: 'Horário', weight: 1, need: 1,
            met: 'Você deu o intervalo de horário.',
            missed: 'Diga o intervalo: "between 9 am and 12 pm".',
            concepts: [{ id: 'slot', label: 'horário (9 am–12 pm)', any: ['9 am', '9am', 'nine am', '9 00', '12 pm', '12pm', 'between 9', 'between nine', 'midday', 'noon'] }],
          },
          {
            id: 'reason', label: 'Motivo', weight: 1, need: 1,
            met: 'Você explicou o motivo da visita.',
            missed: 'Explique o motivo: "to repair the boiler".',
            concepts: [{ id: 'boiler', label: 'conserto do aquecedor (boiler)', any: ['boiler', 'heating', 'hot water', 'water heater'] }],
          },
          {
            id: 'contact', label: 'Pedido de contato', weight: 2, need: 1,
            met: 'Você pediu que o inquilino entre em contato se precisar.',
            missed: 'Peça contato se o horário não servir: "Please contact us if this time is not convenient".',
            concepts: [{ id: 'call', label: 'pedido de contato', any: ['contact', 'call us', 'call me', 'let us know', 'let me know', 'phone', 'email us', 'email me'] }],
          },
        ],
      },
      modelAnswer:
        'Dear Mr Brown,\n\nThe landlord needs to repair the boiler in your flat. An engineer will visit the flat on Tuesday 9 April between 9 am and 12 pm.\n\nIf this time is not convenient for you, please contact our office before Friday and we will arrange another day.\n\nThank you for your help.\n\nYours sincerely,\nCarla Mendes\nCity Lettings',
      calibration: [
        {
          label: 'excelente',
          text: 'Dear Mr Brown,\n\nThe landlord needs to repair the boiler in your flat. An engineer will visit the flat on Tuesday 9 April between 9 am and 12 pm.\n\nIf this time is not convenient for you, please contact our office before Friday and we will arrange another day.\n\nThank you for your help.\n\nYours sincerely,\nCarla Mendes\nCity Lettings',
          expect: [90, 100],
          why: 'É o modelo: visita, data, horário, motivo e pedido de contato.',
        },
        {
          label: 'fraca',
          text: 'Dear Mr Brown, we want to tell you that something in your flat is not good and somebody must look at it soon. We hope you are well and happy in the flat. Yours sincerely, Carla.',
          expect: [10, 30],
          why: 'Forma correta, mas sem data, horário, motivo concreto nem pedido de contato.',
        },
        {
          label: 'boa',
          text: 'Dear Mr Brown,\n\nI am writing to inform you that there is a problem with the heating in your flat, so the landlord has arranged a repair. A technician will come to the flat on Tuesday 9 April between 9 am and midday.\n\nIf you are not free at that time, please let us know and we will find a new date.\n\nYours sincerely,\nCarla Mendes',
          expect: [80, 100],
          why: 'Escrita diferente do modelo (heating, technician, midday, let us know) e cumpre todos os critérios.',
        },
        {
          label: 'fora do tema',
          text: 'Dear Sir, I would like to apply for the job of shop assistant. I have two years of experience and I speak English and Spanish. Yours faithfully, Carla.',
          expect: [0, 20],
          why: 'Carta de candidatura a emprego, sem relação com a tarefa.',
        },
      ],
    },
    {
      id: 's-introduce-new-client-email',
      kind: 'email',
      title: 'E-mail de apresentação a um novo cliente',
      prompt:
        'You are a paralegal and you will work on a new client\'s case. Write an email to the new client, Ms Green. Introduce yourself (name and job), say that you will help her solicitor, Mr Hall, with her case, and give her your phone number so she can contact you.',
      guidance: [
        'Escreva de 40 a 90 palavras.',
        'Use "Dear Ms Green," e "Kind regards".',
        'Apresente-se: nome e cargo (I am a paralegal at…).',
        'Diga que vai ajudar o solicitor, Mr Hall, no caso dela.',
        'Dê um telefone de contato. Lembre: em inglês britânico, "solicitor" é o advogado que atende o cliente; "barrister" atua no tribunal.',
      ],
      rubric: {
        minWords: 40,
        maxWords: 90,
        passScore: 60,
        formal: true,
        criteria: [
          {
            id: 'format', label: 'Saudação e despedida', weight: 1, need: 2,
            met: 'O e-mail tem saudação e despedida adequadas.',
            missed: 'Comece com "Dear Ms Green," e termine com "Kind regards".',
            concepts: [
              { id: 'greet', label: 'saudação (Dear…)', any: ['dear', 'hello', 'good morning'] },
              { id: 'close', label: 'despedida (Kind regards…)', any: ['regards', 'sincerely', 'best wishes'] },
            ],
          },
          {
            id: 'who', label: 'Apresentação (nome e cargo)', weight: 2, need: 2,
            met: 'Você disse seu nome e seu cargo.',
            missed: 'Apresente-se com nome e cargo: "My name is… and I am a paralegal at…".',
            concepts: [
              { id: 'name', label: 'nome (My name is…)', any: ['my name is', 'i am', 'i m', 'this is'] },
              { id: 'job', label: 'cargo (paralegal)', any: ['paralegal', 'legal assistant', 'trainee'] },
            ],
          },
          {
            id: 'role', label: 'Papel no caso', weight: 2, need: 2,
            met: 'Você explicou que vai ajudar o solicitor no caso.',
            missed: 'Diga que vai ajudar Mr Hall, o solicitor, com o caso dela.',
            concepts: [
              { id: 'sol', label: 'o solicitor (Mr Hall)', any: ['mr hall', 'solicitor'] },
              { id: 'help', label: 'ajudar no caso (help / assist / work with)', any: ['help', 'assist', 'support', 'work with', 'work on', 'working with', 'working on'] },
            ],
          },
          {
            id: 'contact', label: 'Telefone', weight: 2, need: 1,
            met: 'Você deu seu telefone para contato.',
            missed: 'Dê seu telefone: "You can call me on 020 7946 0123". "Write to me" não basta: a tarefa pede o número.',
            concepts: [{ id: 'phone', label: 'telefone (call me on… / my number is…)', any: ['phone', 'telephone', 'mobile', 'call me', 'ring me', 'my number', 'phone number'] }],
          },
        ],
      },
      modelAnswer:
        'Dear Ms Green,\n\nMy name is Rafael Nunes and I am a paralegal at Hall & Co. I will help your solicitor, Mr Hall, with your case.\n\nIf you have any questions or need to send us documents, you can call me on 020 7946 0123, from Monday to Friday.\n\nI look forward to working with you.\n\nKind regards,\nRafael Nunes',
      calibration: [
        {
          label: 'excelente',
          text: 'Dear Ms Green,\n\nMy name is Rafael Nunes and I am a paralegal at Hall & Co. I will help your solicitor, Mr Hall, with your case.\n\nIf you have any questions or need to send us documents, you can call me on 020 7946 0123, from Monday to Friday.\n\nI look forward to working with you.\n\nKind regards,\nRafael Nunes',
          expect: [90, 100],
          why: 'É o modelo: nome, cargo, papel no caso e telefone.',
        },
        {
          label: 'fraca',
          text: 'Hello Ms Green. My name is Rafael. I am very happy to know you and I hope everything is good for you. Write to me if you want something. Best wishes, Rafael.',
          expect: [10, 35],
          why: 'Só apresenta o nome: não diz o cargo, não menciona o solicitor nem dá telefone.',
        },
        {
          label: 'boa',
          text: 'Dear Ms Green,\n\nLet me introduce myself. I am Rafael Nunes, a paralegal in the family law team. Mr Hall, your solicitor, asked me to assist him with your divorce.\n\nIf you need anything, my mobile number is 07700 900123. I am in the office every day from 9 am to 5 pm.\n\nKind regards,\nRafael Nunes',
          expect: [80, 100],
          why: 'Escrita diferente do modelo (assist him, my mobile number is…) e cumpre todos os critérios.',
        },
        {
          label: 'truque',
          text: 'Dear Ms Green, my name is Rafael Nunes and I am a paralegal. Your case is very interesting and the case file is on my desk. Mr Hall is your solicitor. Please write to me if you have questions about the case. Kind regards, Rafael.',
          expect: [35, 65],
          why: 'Repete "case" e cita Mr Hall, mas não diz que vai ajudá-lo nem dá telefone: o papel no caso fica pela metade.',
        },
        {
          label: 'fora do tema',
          text: 'Dear team, the office party will be on Friday at 7 pm. Please bring some food and drinks. We will play music and dance. Best wishes, Rafael.',
          expect: [0, 20],
          why: 'Convite de festa, sem relação com a tarefa.',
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

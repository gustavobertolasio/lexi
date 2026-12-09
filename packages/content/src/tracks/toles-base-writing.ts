import type { WritingTask } from '../schema';

/* =====================================================================
 * Nível Base (inglês geral A1–A2) — tarefas de escrita
 * Enunciado e modelo: author · rubrica e calibração: grader
 * ===================================================================== */

/** Falsos cognatos comuns para brasileiros (cópia local de toles-writing.ts, que não exporta a lista). */
const FALSE_FRIENDS = [
  { id: 'actually', label: 'Falso cognato: actually', any: ['=actually'], deduct: 5, feedback: '"Actually" significa "na verdade", não "atualmente" (currently). Verifique se era isso que você queria dizer.' },
  { id: 'pretend', label: 'Falso cognato: pretend', any: ['=pretend|=pretends|=pretended'], deduct: 5, feedback: '"Pretend" significa "fingir". Para "pretender", use intend ou plan.' },
];

const DAYS = 'monday|tuesday|wednesday|thursday|friday|saturday|sunday';
const JOBS =
  'engineer|teacher|nurse|lawyer|doctor|manager|developer|programmer|accountant|salesman|saleswoman|seller|secretary|driver|designer|analyst|student|assistant|cook|chef|receptionist|architect|dentist|journalist|businessman|businesswoman|technician|cashier|waiter|waitress|clerk|consultant|retired|housewife';

export const tolesBaseWriting: WritingTask[] = [
  /* ---------------- 1. Apresentação ---------------- */
  {
    id: 'b-introduce-yourself',
    kind: 'short-answer',
    title: 'Apresente-se',
    prompt:
      'You are starting an online English course. Write a short message to your new classmates. Say your name, what your job is, where you live, and why you are learning English.',
    guidance: [
      'Escreva de 30 a 80 palavras, em frases curtas e completas.',
      'Use o verbo to be (I am…) e o presente simples (I live…, I work…).',
      'Cubra os quatro pontos: nome, trabalho, cidade e motivo para aprender inglês.',
      'Para dar o motivo, use "because…" ou "I want to…".',
    ],
    rubric: {
      minWords: 30,
      maxWords: 80,
      passScore: 55,
      formal: false,
      criteria: [
        {
          id: 'name', label: 'Nome', weight: 1, need: 1,
          met: 'Você disse o seu nome.',
          missed: 'Comece dizendo o seu nome: "My name is…" ou "I am…".',
          concepts: [{ id: 'name', label: 'nome (My name is…)', any: ['my name is', 'name s', 'i am', 'i m', 'call me', 'this is'] }],
        },
        {
          id: 'job', label: 'Trabalho', weight: 1.5, need: 1,
          met: 'Você disse o que faz.',
          missed: 'Diga o seu trabalho: "I am a nurse" / "I work in a bank".',
          concepts: [{ id: 'job', label: 'trabalho (I work… / I am a…)', any: ['work', 'job', 'profession', 'company', 'office', JOBS] }],
        },
        {
          id: 'city', label: 'Cidade', weight: 1, need: 1,
          met: 'Você disse onde mora.',
          missed: 'Diga onde você mora: "I live in Recife".',
          concepts: [{ id: 'city', label: 'onde mora (I live in…)', any: ['live', 'from', 'city', 'town', 'born', 'brazil|brasil'] }],
        },
        {
          id: 'why', label: 'Motivo para aprender inglês', weight: 2, need: 2,
          met: 'Você explicou por que está aprendendo inglês.',
          missed: 'Diga por que estuda inglês: "I am learning English because…" ou "I want to…".',
          concepts: [
            { id: 'english', label: 'menção ao inglês/curso', any: ['english', 'learn', 'course', 'class', 'lesson'] },
            { id: 'reason', label: 'um motivo (because / I want to / I need…)', any: ['because', 'want', 'need', 'would like', 'important', 'so i can', 'help me', 'dream', 'travel', 'for my job', 'for my work', 'for work'] },
          ],
        },
      ],
      penalties: [...FALSE_FRIENDS],
    },
    modelAnswer:
      'Hi everyone! My name is Juliana and I am 34 years old. I am a nurse and I work in a hospital. I live in Curitiba with my husband and our dog. I am learning English because I want to travel to Canada next year, and I also need English for my job. I am happy to meet you all!',
    calibration: [
      {
        label: 'excelente',
        text: 'Hi everyone! My name is Juliana and I am 34 years old. I am a nurse and I work in a hospital. I live in Curitiba with my husband and our dog. I am learning English because I want to travel to Canada next year, and I also need English for my job. I am happy to meet you all!',
        expect: [90, 100],
        why: 'É o modelo: os quatro pontos, frases completas, dentro do limite.',
      },
      {
        label: 'boa',
        text: 'Hello! I am Marcos, I am from Salvador but now I live in São Paulo. I am a salesman in a car company. My English is not good, so I study every night. My boss says English is important for my career. Nice to meet you!',
        expect: [80, 100],
        why: 'Diferente do modelo (sem "because", sem "learning"), mas tem nome, trabalho, cidade e motivo (important for my career).',
      },
      {
        label: 'mediana',
        text: 'Hello, my name is Fernanda. I live in Belo Horizonte with my parents and my sister. I like music, movies and pizza. I study English on Saturdays because I like it. See you in class!',
        expect: [55, 85],
        why: 'Tem nome, cidade e motivo simples, mas não diz o trabalho; "study" conta como ocupação parcial pela leniência do nível.',
      },
      {
        label: 'fraca',
        text: 'Hi. My name is Paulo. I am 40. I have two children and a cat. Bye.',
        expect: [0, 40],
        why: 'Só o nome; sem trabalho, cidade nem motivo, e muito curto (penalidade proporcional).',
      },
      {
        label: 'truque',
        text: 'name job work city live English learn because want need travel course class important name job city English',
        expect: [0, 45],
        why: 'Lista de palavras-chave sem frases: cai na penalidade "sem frases" e não deve passar.',
      },
    ],
  },

  /* ---------------- 2. Rotina ---------------- */
  {
    id: 'b-daily-routine',
    kind: 'short-answer',
    title: 'Meu dia de trabalho',
    prompt:
      'Describe a typical working day in your life. Say what time you get up, how you go to work, what you do at work, and what you do in the evening.',
    guidance: [
      'Escreva de 40 a 90 palavras.',
      'Use o presente simples: I get up, I go, she works (lembre do -s na 3ª pessoa).',
      'Diga horários com "at": at 7 o\'clock, at 6:30, at noon.',
      'Use conectores de sequência: first, then, after that, in the evening.',
    ],
    rubric: {
      minWords: 40,
      maxWords: 90,
      passScore: 55,
      formal: false,
      criteria: [
        {
          id: 'morning', label: 'Manhã e horário', weight: 1.5, need: 2,
          met: 'Você disse a que horas acorda / começa o dia.',
          missed: 'Diga a que horas acorda: "I get up at 6:30".',
          concepts: [
            { id: 'wake', label: 'acordar / começar o dia', any: ['get up', 'wake up', 'woke', 'breakfast', 'shower', 'morning'] },
            { id: 'time', label: 'horário (at 7 o\'clock…)', any: ['o clock', '=pm', '1|2|3|4|5|6|7|8|9|10|11|12 =am', '=10am|=11am|=9am|=8am|=7am|=6am', 'at noon|midnight', 'at * thirty|fifteen|half', 'at one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve', 'at 1|2|3|4|5|6|7|8|9|10|11|12'] },
          ],
        },
        {
          id: 'commute', label: 'Como vai ao trabalho', weight: 1, need: 1,
          met: 'Você disse como vai ao trabalho.',
          missed: 'Diga como vai ao trabalho: "I go to work by bus".',
          concepts: [{ id: 'commute', label: 'transporte (by bus, I drive…)', any: ['by bus', 'by car', 'by train', 'by metro', 'by subway', 'by bike', 'by taxi', 'by uber', 'drive', 'walk', 'bus|car|train|metro|subway|bike|bicycle|motorcycle|taxi|uber', 'take * bus', 'take * train', 'go to work', 'go to the office', 'go to my office', 'from home', 'at home', 'home office'] }],
        },
        {
          id: 'work', label: 'O que faz no trabalho', weight: 1.5, need: 1,
          met: 'Você descreveu o que faz no trabalho.',
          missed: 'Conte o que você faz no trabalho: "I answer emails and talk to clients".',
          concepts: [{ id: 'tasks', label: 'tarefas do trabalho', any: ['email', 'meeting', 'client|customer|patient|student', 'computer', 'phone|call', 'report', 'lunch', 'start work', 'start working', 'finish work', 'finish working', 'work', 'office'] }],
        },
        {
          id: 'evening', label: 'Noite', weight: 1, need: 1,
          met: 'Você contou o que faz à noite.',
          missed: 'Conte o que faz à noite: "In the evening I cook dinner and watch TV".',
          concepts: [{ id: 'evening', label: 'atividade à noite', any: ['evening', 'night', 'dinner', 'go to bed', 'go to sleep', 'watch', 'tv|series|netflix', 'get home', 'go home', 'arrive home', 'come home'] }],
        },
        {
          id: 'grammar', label: 'Presente simples', weight: 1, need: 2,
          met: 'Você usou o presente simples para hábitos.',
          missed: 'Use o presente simples para a rotina: I get up, I go, I work, I have.',
          concepts: [
            { id: 'i-go', label: 'I + verbo no presente', any: ['i =get', 'i =go', 'i =have', 'i =work', 'i =take', 'i =start', 'i =finish', 'i =drive', 'i =wake', 'i =eat', 'i =watch'] },
            { id: 'freq', label: 'advérbio/sequência (usually, then…)', any: ['=usually|=always|=often|=sometimes|=never|=normally|=every', '=then|=after|=first|=later|=finally'] },
          ],
        },
      ],
      penalties: [...FALSE_FRIENDS],
    },
    modelAnswer:
      'On a normal day I get up at 6:30 and have coffee with bread. Then I take the bus to work. It takes forty minutes. I work in an office, so I answer emails, talk to clients on the phone and go to meetings. I have lunch at noon. I finish work at 5 pm and go home. In the evening I cook dinner, watch a series and go to bed at 11.',
    calibration: [
      {
        label: 'excelente',
        text: 'On a normal day I get up at 6:30 and have coffee with bread. Then I take the bus to work. It takes forty minutes. I work in an office, so I answer emails, talk to clients on the phone and go to meetings. I have lunch at noon. I finish work at 5 pm and go home. In the evening I cook dinner, watch a series and go to bed at 11.',
        expect: [90, 100],
        why: 'É o modelo: horários, transporte, tarefas e noite no presente simples.',
      },
      {
        label: 'boa',
        text: 'I wake up very early, at five o clock, because I am a baker. I usually walk to the bakery, it is near my house. I make bread and cakes and I help the customers. After lunch I sleep a little. At night I play with my kids and we eat pizza together on Fridays.',
        expect: [80, 100],
        why: 'Escrita diferente do modelo, mas com horário, transporte (walk), tarefas e noite.',
      },
      {
        label: 'mediana',
        text: 'My day is very busy. I get up at seven and I go to the office by car. I work a lot in the office every day and I am very tired. My boss is nice and my colleagues are friendly. I like my job very much.',
        expect: [60, 85],
        why: 'Cobre manhã, transporte e trabalho, mas não diz nada da noite e as tarefas são vagas.',
      },
      {
        label: 'fraca',
        text: 'I like my city. It is big and beautiful. There are many parks and restaurants. The weather is hot in summer. I have many friends here and we are happy.',
        expect: [0, 40],
        why: 'Fala da cidade, não da rotina: sem horário, transporte, tarefas nem noite; ainda curto.',
      },
      {
        label: 'fora do tema',
        text: 'Last year I traveled to Argentina with my wife. We visited Buenos Aires and we ate a lot of meat. The hotel was good but expensive. We bought souvenirs for our family. It was a wonderful trip and we want to go back.',
        expect: [0, 40],
        why: 'Relato de viagem no passado, sem rotina de trabalho.',
      },
    ],
  },

  /* ---------------- 3. Fim de semana passado ---------------- */
  {
    id: 'b-last-weekend',
    kind: 'short-answer',
    title: 'Meu último fim de semana',
    prompt:
      'Write about your last weekend. Say where you went, who you were with, what you did, and how you felt about it.',
    guidance: [
      'Escreva de 40 a 100 palavras.',
      'Use o passado simples: went, visited, ate, was/were (verbos regulares terminam em -ed).',
      'Marque o tempo: on Saturday, on Sunday morning, last weekend.',
      'Diga como foi: It was great / I was tired / I loved it.',
    ],
    rubric: {
      minWords: 40,
      maxWords: 100,
      passScore: 55,
      formal: false,
      criteria: [
        {
          id: 'past', label: 'Passado simples', weight: 2.5, need: 2,
          met: 'Você usou o passado simples.',
          missed: 'Conte no passado: I went, I visited, I stayed, it was.',
          concepts: [
            { id: 'irregular', label: 'verbos irregulares (went, ate, saw…)', any: ['=went|=ate|=saw|=had|=made|=took|=bought|=met|=slept|=drank|=got|=came|=spent|=read|=swam|=drove|=gave|=left|=ran|=sang|=wrote|=found|=felt|=did'] },
            { id: 'regular', label: 'verbos regulares em -ed', any: ['=visited|=watched|=played|=stayed|=cooked|=walked|=talked|=danced|=traveled|=travelled|=relaxed|=cleaned|=enjoyed|=loved|=liked|=listened|=studied|=tried|=rested|=started|=finished|=decided|=wanted|=needed|=helped|=arrived|=celebrated'] },
            { id: 'was', label: 'was / were', any: ['=was|=were'] },
          ],
        },
        {
          id: 'when', label: 'Quando', weight: 1, need: 1,
          met: 'Você situou os fatos no tempo.',
          missed: 'Diga quando: on Saturday, on Sunday afternoon, last weekend.',
          concepts: [{ id: 'when', label: 'marcador de tempo', any: ['saturday|sunday|friday', 'weekend', 'morning|afternoon|evening|night', 'yesterday'] }],
        },
        {
          id: 'where', label: 'Onde e com quem', weight: 1.5, need: 2,
          met: 'Você disse aonde foi e com quem.',
          missed: 'Diga aonde foi e com quem: "I went to the beach with my sister".',
          concepts: [
            { id: 'where', label: 'lugar (went to…, stayed at home)', any: ['went to', 'go to', 'at home', 'beach|park|mall|restaurant|cinema|movies|church|farm|house|club|bar|party|market|supermarket|stadium|museum|city|countryside|mountain|lake|gym'] },
            { id: 'who', label: 'companhia (with…, alone)', any: ['with', 'alone', 'friend|family|wife|husband|son|daughter|kid|child|children|mother|father|mom|dad|parent|sister|brother|boyfriend|girlfriend|cousin|grandmother|grandfather|neighbor|neighbour'] },
          ],
        },
        {
          id: 'feel', label: 'Como foi', weight: 1, need: 1,
          met: 'Você disse como se sentiu.',
          missed: 'Diga como foi: "It was great" / "I was tired but happy".',
          concepts: [{ id: 'feel', label: 'opinião/sentimento', any: ['fun|great|nice|wonderful|amazing|good|bad|boring|relaxing|beautiful|perfect|terrible|delicious|interesting', 'happy|tired|sad|relaxed|excited', 'loved|liked|enjoyed'] }],
        },
      ],
      penalties: [
        ...FALSE_FRIENDS,
        { id: 'goed', label: 'Passado errado (goed/eated…)', any: ['=goed|=eated|=buyed|=sleeped|=drinked|=maked|=taked|=seed|=haved'], deduct: 5, feedback: 'Verbo irregular no passado: go → went, eat → ate, buy → bought, sleep → slept.' },
        { id: 'future', label: 'Futuro em vez de passado', any: ['=am =going =to', '=are =going =to', '=is =going =to', '=will'], deduct: 15, feedback: 'A tarefa pede o fim de semana PASSADO. Use o passado simples (I went, I visited), não going to / will.' },
      ],
    },
    modelAnswer:
      'Last weekend was great. On Saturday morning I went to the beach with my friends. We swam, played volleyball and ate fried fish in a small restaurant. In the evening I stayed at home and watched a movie with my boyfriend. On Sunday I visited my grandmother and we had lunch together. I was tired on Sunday night, but very happy.',
    calibration: [
      {
        label: 'excelente',
        text: 'Last weekend was great. On Saturday morning I went to the beach with my friends. We swam, played volleyball and ate fried fish in a small restaurant. In the evening I stayed at home and watched a movie with my boyfriend. On Sunday I visited my grandmother and we had lunch together. I was tired on Sunday night, but very happy.',
        expect: [90, 100],
        why: 'É o modelo: passado simples regular e irregular, quando, onde, com quem e como foi.',
      },
      {
        label: 'boa',
        text: 'My weekend was quiet. I did not travel. On Saturday I cleaned my apartment and cooked feijoada for my parents. They came at one o clock and we talked a lot. On Sunday I watched the football game at a bar near my house with my cousin. Our team won! It was a good weekend.',
        expect: [80, 100],
        why: 'Diferente do modelo, com negação correta ("did not travel"), passado, lugar, companhia e opinião.',
      },
      {
        label: 'mediana',
        text: 'On Saturday I go to the mall with my wife. We buy clothes and we eat a hamburger. On Sunday I stay at home and I sleep a lot. It is very good.',
        expect: [40, 70],
        why: 'Cobre lugar, companhia e opinião, mas no presente: perde o critério de passado e é curto. Fica perto do corte, como deve.',
      },
      {
        label: 'fraca',
        text: 'Saturday good. Sunday good. I am happy. My family is good. I like weekend because I no work.',
        expect: [0, 45],
        why: 'Frases soltas no presente, sem passado e sem dizer aonde foi; muito curto.',
      },
      {
        label: 'fora do tema',
        text: 'Next weekend I am going to visit my aunt in Campinas. She has a big house with a garden. We are going to have a barbecue and play cards. I think it will be very nice because I love my aunt and her food.',
        expect: [0, 50],
        why: 'Fala do próximo fim de semana (futuro): pontua lugar/companhia/opinião, mas não tem passado e não deve passar.',
      },
    ],
  },

  /* ---------------- 4. E-mail remarcando reunião ---------------- */
  {
    id: 'b-email-reschedule',
    kind: 'email',
    title: 'E-mail remarcando uma reunião',
    prompt:
      'You have a meeting with your colleague Laura on Tuesday at 10 am, but you cannot go. Write an email to Laura. Apologise, explain why you cannot come, suggest a new day and time, and ask if it is OK for her.',
    guidance: [
      'Escreva de 40 a 100 palavras.',
      'Use saudação (Hi Laura / Dear Laura) e despedida (Best regards / Thanks).',
      'Peça desculpas e dê o motivo com "because": I am sorry, but I cannot come because…',
      'Sugira dia e horário com "Can we meet on… at…?" ou "How about…?" e pergunte se está bom para ela.',
    ],
    rubric: {
      minWords: 40,
      maxWords: 100,
      passScore: 60,
      formal: false,
      criteria: [
        {
          id: 'format', label: 'Saudação e despedida', weight: 1, need: 2,
          met: 'O e-mail tem saudação e despedida.',
          missed: 'Comece com "Hi Laura," ou "Dear Laura," e termine com "Best regards" ou "Thanks".',
          concepts: [
            { id: 'greet', label: 'saudação (Hi / Dear Laura)', any: ['dear', 'hi', 'hello', 'good morning', 'good afternoon'] },
            { id: 'close', label: 'despedida (Best regards…)', any: ['regards', 'best wishes', 'thank', 'thanks', 'see you', 'cheers', 'all the best', 'sincerely'] },
          ],
        },
        {
          id: 'apology', label: 'Desculpas e motivo', weight: 2, need: 2,
          met: 'Você se desculpou e explicou o motivo.',
          missed: 'Peça desculpas (I am sorry) e explique por que não pode ir (because…).',
          concepts: [
            { id: 'sorry', label: 'pedido de desculpas', any: ['sorry', 'apologize|apologise', 'unfortunately'] },
            { id: 'reason', label: 'motivo (because…)', any: ['because', 'have to', 'need to', 'doctor|dentist|appointment|sick|ill|flight|trip|training|course|problem|emergency', 'another meeting'] },
          ],
        },
        {
          id: 'new', label: 'Novo dia e horário', weight: 2, need: 2,
          met: 'Você propôs um novo dia e horário.',
          missed: 'Proponha dia E horário: "Can we meet on Thursday at 2 pm?".',
          concepts: [
            { id: 'day', label: 'novo dia', any: [DAYS, 'tomorrow', 'next week', 'another day'] },
            { id: 'time', label: 'novo horário', any: ['o clock', '=pm', '1|2|3|4|5|6|7|8|9|10|11|12 =am', '=10am|=11am|=9am|=8am|=7am|=6am', 'morning|afternoon', 'at noon', 'at 1|2|3|4|5|8|9|10|11|12', 'at one|two|three|four|five|nine|ten|eleven'] },
          ],
        },
        {
          id: 'ask', label: 'Pergunta se está bom', weight: 1, need: 1,
          met: 'Você perguntou se o novo horário serve para ela.',
          missed: 'Pergunte se está bom: "Is that OK for you?" / "Let me know if this works".',
          concepts: [{ id: 'ask', label: 'pergunta de confirmação', any: ['ok for you', 'okay for you', 'good for you', 'fine for you', 'possible for you', 'convenient', 'is * ok', 'is * okay', 'is * possible', 'is * fine', 'is * good', 'can we', 'could we', 'how about', 'what about', 'let me know', 'are you free', 'are you available', 'works for you', 'work for you'] }],
        },
      ],
      penalties: [...FALSE_FRIENDS],
    },
    modelAnswer:
      'Hi Laura,\n\nI am sorry, but I cannot come to our meeting on Tuesday at 10 am. I have to take my son to the doctor that morning.\n\nCan we meet on Thursday at 2 pm instead? I can bring the sales report and we can talk about the new project. Please let me know if that is OK for you.\n\nThanks for understanding.\n\nBest regards,\nRafael',
    calibration: [
      {
        label: 'excelente',
        text: 'Hi Laura,\n\nI am sorry, but I cannot come to our meeting on Tuesday at 10 am. I have to take my son to the doctor that morning.\n\nCan we meet on Thursday at 2 pm instead? I can bring the sales report and we can talk about the new project. Please let me know if that is OK for you.\n\nThanks for understanding.\n\nBest regards,\nRafael',
        expect: [90, 100],
        why: 'É o modelo: desculpas, motivo, novo dia e horário, pergunta e despedida.',
      },
      {
        label: 'boa',
        text: 'Dear Laura,\n\nUnfortunately I need to change our meeting. My manager asked me to visit a client in Campinas on Tuesday and I will be there all day. How about Wednesday afternoon, at three? If it is not good for you, Friday morning is also possible.\n\nBest wishes,\nCamila',
        expect: [80, 100],
        why: 'Sem "sorry" (usa unfortunately) e com motivo sem "because"; tem dia, horário e pergunta (How about…).',
      },
      {
        label: 'mediana',
        text: 'Hello Laura, I am very sorry but I can not go to the meeting on Tuesday because I am sick. We can talk next week, I think. I will send you a message later. Thank you and have a nice day. Pedro',
        expect: [55, 80],
        why: 'Desculpas e motivo claros, mas sem horário concreto nem pergunta direta: fica na faixa do corte.',
      },
      {
        label: 'fraca',
        text: 'Laura, the meeting on Tuesday is not possible for me. Sorry. We talk later. Bye.',
        expect: [0, 45],
        why: 'Muito curto, sem motivo, sem nova data e sem pergunta.',
      },
      {
        label: 'fora do tema',
        text: 'Hi Laura, how are you? I hope you are well. I want to invite you to my birthday party on Saturday. It is at my house and there is cake and music. Please bring your husband. See you there! Best regards, Ana',
        expect: [0, 50],
        why: 'Convite de aniversário: só a forma e um dia pontuam; não remarca nada.',
      },
    ],
  },

  /* ---------------- 5. Planos para o próximo mês ---------------- */
  {
    id: 'b-plans-next-month',
    kind: 'short-answer',
    title: 'Meus planos para o próximo mês',
    prompt:
      'Write about your plans for next month. Say what you are going to do at work or in your studies, what you are going to do in your free time, and one prediction about the month (what you think will happen).',
    guidance: [
      'Escreva de 50 a 110 palavras.',
      'Para planos já decididos, use "going to": I am going to start a new course.',
      'Para previsões e decisões na hora, use "will": I think it will be a busy month.',
      'Organize: trabalho/estudo, tempo livre, previsão. Diga quando (next week, at the end of the month).',
    ],
    rubric: {
      minWords: 50,
      maxWords: 110,
      passScore: 55,
      formal: false,
      criteria: [
        {
          id: 'future', label: 'Futuro com going to e will', weight: 2, need: 2,
          met: 'Você usou going to para planos e will para previsões.',
          missed: 'Use as duas formas: "I am going to…" (plano) e "I think it will…" (previsão).',
          concepts: [
            { id: 'going', label: 'going to + verbo', any: ['=going to', '=gonna'] },
            { id: 'will', label: 'will + verbo', any: ['=will', 'i ll', 'it ll', 'we ll', 'you ll', 'she ll', 'he ll', 'they ll'] },
          ],
        },
        {
          id: 'work', label: 'Plano de trabalho ou estudo', weight: 1.5, need: 1,
          met: 'Você falou de um plano de trabalho ou estudo.',
          missed: 'Conte um plano para o trabalho ou os estudos: "I am going to start a new project".',
          concepts: [{ id: 'work', label: 'trabalho/estudo', any: ['work', 'job', 'project', 'office', 'company', 'boss|manager|client|team', 'study', 'course|class|exam|test|university|college|school', 'promotion|interview|presentation|meeting'] }],
        },
        {
          id: 'free', label: 'Tempo livre', weight: 1.5, need: 1,
          met: 'Você contou um plano para o tempo livre.',
          missed: 'Conte o que vai fazer no tempo livre: viagem, esporte, família, amigos.',
          concepts: [{ id: 'free', label: 'lazer', any: ['free time', 'weekend', 'holiday|vacation|trip|travel|visit|beach|party|concert|movie|cinema|restaurant|birthday', 'friend|family|parent|kid|children', 'gym|run|swim|football|soccer|yoga|walk|bike|dance|read|book|cook'] }],
        },
        {
          id: 'when', label: 'Referência ao próximo mês', weight: 1, need: 1,
          met: 'Você situou os planos no tempo.',
          missed: 'Diga quando: next month, next week, at the end of the month, in July.',
          concepts: [{ id: 'when', label: 'marcador de futuro', any: ['next month', 'next week', 'next weekend', 'end of the month', 'beginning of the month', 'start of the month', 'january|february|march|april|may|june|july|august|september|october|november|december', 'first week', 'second week', 'last week of', 'soon'] }],
        },
      ],
      penalties: [
        ...FALSE_FRIENDS,
        { id: 'will-to', label: 'Erro: will to / going + verbo sem to', any: ['=will =to', '=going =travel|=work|=study|=visit|=start'], deduct: 5, feedback: 'Depois de will vem o verbo sem "to" (I will travel); com going, use "going to" + verbo (I am going to travel).' },
      ],
    },
    modelAnswer:
      'Next month is going to be very busy. At work, I am going to start a new project with two colleagues, and I am going to take an online Excel course in the evenings. In my free time, I am going to visit my parents in Londrina and run a 5 km race with my sister at the end of the month. I think it will be tiring, but I will learn a lot. I hope the weather will be good for the race!',
    calibration: [
      {
        label: 'excelente',
        text: 'Next month is going to be very busy. At work, I am going to start a new project with two colleagues, and I am going to take an online Excel course in the evenings. In my free time, I am going to visit my parents in Londrina and run a 5 km race with my sister at the end of the month. I think it will be tiring, but I will learn a lot. I hope the weather will be good for the race!',
        expect: [90, 100],
        why: 'É o modelo: going to e will, trabalho, lazer e previsão no tempo certo.',
      },
      {
        label: 'boa',
        text: 'In July I am going to have a job interview at a big bank, so I am going to prepare a lot and practice English every day. I am very nervous, but my friends say I will get the job! On weekends I am going to relax and watch films with my girlfriend. Maybe we will travel to the mountains for two days. I think July will be an important month for me.',
        expect: [80, 100],
        why: 'Escrita diferente do modelo (mês nomeado, entrevista), com going to, will, trabalho e lazer.',
      },
      {
        label: 'mediana',
        text: 'Next month I want to study more English and I want to go to the gym three times a week. I also want to visit my grandmother because she is old and I miss her. My work is the same, nothing new. I hope I can save some money too, for my vacation in December.',
        expect: [45, 75],
        why: 'Fala de estudo, lazer e tempo, mas sem going to nem will (usa want to/hope): perde o critério gramatical e fica perto do corte.',
      },
      {
        label: 'fraca',
        text: 'I work every day. I like my work. On the weekend I play football with my friends. My life is normal and I am happy.',
        expect: [0, 45],
        why: 'Rotina no presente, sem planos nem futuro; curto.',
      },
      {
        label: 'truque',
        text: 'going to going to will will next month work project free time travel friends going to will next month work',
        expect: [0, 45],
        why: 'Só empilha as estruturas-alvo sem frases: penalidades "sem frases"/repetição e texto curto.',
      },
    ],
  },

  /* ---------------- 6. E-mail formal pedindo informações ---------------- */
  {
    id: 'b-formal-request',
    kind: 'email',
    title: 'E-mail formal pedindo informações',
    prompt:
      'You need to renew a document (for example, your passport or a visa) at a government office. Write a formal email to the office. Say who you are and why you are writing, ask about their opening hours, ask which documents you need to bring, and thank them.',
    guidance: [
      'Escreva de 50 a 120 palavras, em registro formal: nada de contrações (I am, não I\'m) nem gírias.',
      'Comece com "Dear Sir or Madam," e termine com "Yours faithfully," ou "Kind regards,".',
      'Diga o motivo: "I am writing to ask for information about…".',
      'Faça perguntas educadas: "Could you tell me…?", "I would like to know…".',
    ],
    rubric: {
      minWords: 50,
      maxWords: 120,
      passScore: 60,
      formal: true,
      criteria: [
        {
          id: 'format', label: 'Saudação e despedida formais', weight: 1, need: 2,
          met: 'O e-mail tem saudação e despedida formais.',
          missed: 'Use "Dear Sir or Madam," no início e "Yours faithfully," ou "Kind regards," no fim.',
          concepts: [
            { id: 'greet', label: 'saudação (Dear…)', any: ['dear', 'good morning', 'good afternoon', 'to whom it may concern'] },
            { id: 'close', label: 'despedida (Yours faithfully…)', any: ['regards', 'sincerely', 'faithfully', 'best wishes'] },
          ],
        },
        {
          id: 'purpose', label: 'Quem é e por que escreve', weight: 1.5, need: 2,
          met: 'Você se apresentou e explicou o motivo do e-mail.',
          missed: 'Diga quem é e o motivo: "My name is… I am writing to ask about renewing my passport".',
          concepts: [
            { id: 'who', label: 'apresentação (My name is…)', any: ['my name is', 'i am'] },
            { id: 'purpose', label: 'motivo (renovar documento)', any: ['renew|renewal', 'passport', 'visa', 'document', 'id card', 'identity card', 'licence', 'license', 'permit', 'certificate', 'i am writing', 'expire'] },
          ],
        },
        {
          id: 'hours', label: 'Pergunta sobre horário', weight: 2, need: 1,
          met: 'Você perguntou o horário de atendimento.',
          missed: 'Pergunte o horário: "Could you tell me your opening hours?".',
          concepts: [{ id: 'hours', label: 'horário de atendimento', any: ['opening hours', 'office hours', 'business hours', 'open|opening', 'what time', 'hours', 'appointment', 'when can i'] }],
        },
        {
          id: 'docs', label: 'Pergunta sobre documentos', weight: 2, need: 1,
          met: 'Você perguntou quais documentos levar.',
          missed: 'Pergunte o que levar: "Which documents do I need to bring?".',
          concepts: [{ id: 'docs', label: 'documentos necessários', any: ['which document', 'what document', 'documents', 'need to bring', 'have to bring', 'should i bring', 'must i bring', 'bring', 'photo|photograph|form|proof|copy|copies|fee'] }],
        },
        {
          id: 'polite', label: 'Pedido educado e agradecimento', weight: 1.5, need: 2,
          met: 'Você pediu com educação e agradeceu.',
          missed: 'Use "Could you…?" / "I would like to know…" e agradeça: "Thank you in advance".',
          concepts: [
            { id: 'polite', label: 'pedido educado (could you / I would like)', any: ['could you', 'would you', 'i would like', 'i would be grateful', 'please', 'can you'] },
            { id: 'thanks', label: 'agradecimento', any: ['thank', 'grateful', 'look forward'] },
          ],
        },
      ],
      penalties: [
        ...FALSE_FRIENDS,
        { id: 'rude', label: 'Tom impositivo', any: ['=tell me now', '=answer me', '=i want to know', '=send me'], deduct: 5, feedback: 'Num pedido formal, prefira "Could you tell me…" / "I would like to know…" a "I want to know" ou "Send me".' },
      ],
    },
    modelAnswer:
      'Dear Sir or Madam,\n\nMy name is Ricardo Alves and I am a Brazilian citizen living in Lisbon. I am writing to ask for information about renewing my passport, which expires in May.\n\nCould you please tell me your opening hours? I would also like to know which documents I need to bring. Do I need a photo and a copy of my old passport?\n\nThank you in advance for your help. I look forward to hearing from you.\n\nYours faithfully,\nRicardo Alves',
    calibration: [
      {
        label: 'excelente',
        text: 'Dear Sir or Madam,\n\nMy name is Ricardo Alves and I am a Brazilian citizen living in Lisbon. I am writing to ask for information about renewing my passport, which expires in May.\n\nCould you please tell me your opening hours? I would also like to know which documents I need to bring. Do I need a photo and a copy of my old passport?\n\nThank you in advance for your help. I look forward to hearing from you.\n\nYours faithfully,\nRicardo Alves',
        expect: [90, 100],
        why: 'É o modelo: formal, motivo, horário, documentos e agradecimento.',
      },
      {
        label: 'boa',
        text: 'Good morning,\n\nI am Beatriz Lima. My work visa finishes next month and I need a new one. Would you be able to tell me what time the office is open on Saturdays? Also, what papers should I bring with me? I have my contract and a letter from my company.\n\nI would be very grateful for your answer.\n\nKind regards,\nBeatriz Lima',
        expect: [80, 100],
        why: 'Diferente do modelo ("papers", "what time… open"), com todos os pontos e registro formal.',
      },
      {
        label: 'mediana',
        text: "Hello,\n\nMy name is Lucas Ferreira. I need to renew my passport because I'm going to travel to Chile in August. What time is the office open during the week? I work all day, so I want to know if you are open on Saturday morning too.\n\nThank you,\nLucas Ferreira",
        expect: [35, 65],
        why: 'Apresentação, motivo e horário, mas não pergunta dos documentos, usa saudação neutra (Hello) e despedida informal; a contração e "I want to know" pesam num e-mail formal. Fica abaixo do corte.',
      },
      {
        label: 'fraca',
        text: 'Hi guys, I need my passport fast. Send me the info please. Thanks!',
        expect: [0, 30],
        why: 'Curto, informal (guys), impositivo e sem as duas perguntas.',
      },
      {
        label: 'fora do tema',
        text: 'Dear Sir or Madam,\n\nI am writing to complain about the hotel room I stayed in last week. The room was dirty and the air conditioning did not work. The staff were not helpful. I would like a partial refund for my stay.\n\nYours faithfully,\nMarta Reis',
        expect: [0, 50],
        why: 'Reclamação de hotel: forma formal e "I am writing" pontuam, mas não pede horário nem documentos.',
      },
    ],
  },
];

import type { Track } from '../schema';
import { tolesBase, tolesBaseBriefing, tolesBasePlacement } from './toles-base';
import { tolesBaseWriting } from './toles-base-writing';
import { tolesPlacement } from './toles-placement';
import { tolesBriefings, tolesWriting } from './toles-writing';

const q = (question: string, options: string[], answer: number, explain?: string) => ({ q: question, options, answer, ...(explain ? { explain } : {}) });
const c = (term: string, meaning: string, example: string) => ({ term, meaning, example });

export const toles: Track = {
  id: 'toles',
  name: 'TOLES',
  title: 'Inglês Jurídico · TOLES',
  description: 'Test of Legal English Skills: Foundation, Higher e Advanced.',
  speechLang: 'en-GB',
  status: 'published',
  // Base vem primeiro: quem domina o bloco de inglês geral pula o módulo (o nivelamento é a prova de proficiência).
  placement: { ...tolesPlacement, minutes: 25, items: [...tolesBasePlacement, ...tolesPlacement.items] },
  levels: [
    { ...tolesBase, briefing: tolesBaseBriefing, writing: tolesBaseWriting },
    {
      id: 'S',
      name: 'Starter',
      cefr: 'A1–A2',
      briefing: tolesBriefings.S,
      writing: tolesWriting.S,
      cards: [
        c('lawyer', 'advogado(a)', 'She is a lawyer.'),
        c('judge', 'juiz / juíza', 'The judge is fair.'),
        c('law', 'lei', 'The law is important.'),
        c('right', 'direito (prerrogativa)', 'Everyone has rights.'),
        c('crime', 'crime', 'Theft is a crime.'),
        c('document', 'documento', 'Please sign the document.'),
        c('client', 'cliente', 'The client is here.'),
        c('court', 'tribunal', 'Where is the court?'),
        c('tenant', 'inquilino(a), locatário(a)', 'The tenant pays the rent every month.'),
        c('landlord', 'proprietário(a), locador(a)', 'The landlord must repair the boiler.'),
        c('deadline', 'prazo final', 'The deadline for the documents is Friday.'),
        c('appointment', 'hora marcada, consulta', 'I have an appointment with my solicitor at 10 am.'),
        c('fee', 'honorários, taxa', "The solicitor's fee is £200 per hour."),
        c('signature', 'assinatura', 'Please put your signature at the end of the contract.'),
      ],
      grammar: [
        q('I ___ a law student.', ['am', 'is', 'are'], 0),
        q('She ___ a judge.', ['am', 'is', 'are'], 1),
        q('They ___ in court.', ['am', 'is', 'are'], 2),
        q('The hearing is ___ Monday.', ['in', 'on', 'at'], 1, 'Com dias da semana usamos "on" (on Monday). Em português dizemos "na segunda", o que leva muitos a usar "in" por engano.'),
        q('The court opens ___ 9 am.', ['at', 'in', 'on'], 0, 'Com horas exatas usamos "at" (at 9 am). "In" vai com meses, anos e partes do dia (in the morning); "on" com dias e datas.'),
        q('The client ___ the contract yesterday.', ['signs', 'signed', 'is signing'], 1, '"Yesterday" indica passado terminado: use o past simple (signed). Presente simples e contínuo não combinam com yesterday.'),
        q('My solicitor ___ in London.', ['work', 'works', 'working'], 1, 'Na 3ª pessoa do singular (he/she/my solicitor) o presente simples leva -s: works. "Working" sozinho não é verbo conjugado.'),
        q('___ the witness in court today?', ['Is', 'Are', 'Does'], 0, 'Em perguntas com o verbo to be, ele vem antes do sujeito: Is the witness…? "Witness" é singular, então não é "Are"; "Does" não se usa com to be.'),
        q('The judge ___ agree with the lawyer.', ["doesn't", "don't", "isn't"], 0, `Negativa no presente simples, 3ª pessoa: doesn't + verbo (doesn't agree). "Don't" é para I/you/we/they; "agree" é verbo, então "isn't agree" está errado (erro comum de quem pensa em "não está de acordo").`),
      ],
      reading: {
        text: 'Anna is a law student. She studies every day. She wants to be a judge. A judge works in a court and decides cases. Her brother Tom is a solicitor. He meets clients in his office and prepares documents. On Fridays he goes to court with a barrister.',
        questions: [
          q('What is Anna?', ['A judge', 'A law student', 'A witness'], 1),
          q('What does a judge do?', ['Decides cases', 'Sells houses', 'Signs contracts'], 0),
          q("What is Tom's job?", ['A barrister', 'A solicitor', 'A judge'], 1, 'O texto diz "Tom is a solicitor". O barrister é quem vai ao tribunal com ele: no Reino Unido são profissões diferentes.'),
          q('When does Tom go to court?', ['On Mondays', 'Every day', 'On Fridays'], 2, 'O texto diz "On Fridays he goes to court". O "s" em Fridays indica hábito (toda sexta); o texto não menciona segundas nem diz que ele vai todos os dias.'),
          q('Who goes to court with Tom?', ['A barrister', 'A client', 'Anna'], 0, 'O texto diz "with a barrister". Anna é estudante e os clientes são atendidos no escritório.'),
        ],
      },
      listening: {
        text: 'Good morning, Mrs Clarke. This is a message from Paulo at Lima Solicitors. I am a lawyer. My office is in Santos. Your appointment is on Wednesday at half past two, not on Tuesday. Please bring your tenancy agreement. You must reply to your landlord by the fifteenth of May. Thank you, and goodbye.',
        questions: [
          q('What is Paulo?', ['A lawyer', 'A judge', 'A student'], 0, 'Paulo diz "I am a lawyer" (sou advogado). "Lawyer" é o termo geral para advogado; juiz seria "judge".'),
          q('Where is his office?', ['In Santos', 'In London', 'In Rome'], 0, 'Paulo diz "My office is in Santos". Com cidades usamos "in" (in Santos). Londres e Roma não aparecem na mensagem.'),
          q("When is Mrs Clarke's appointment?", ['On Tuesday at 2.30', 'On Wednesday at 2.30', 'On Wednesday at 12.30'], 1, '"Half past two" é 2.30 (duas e meia). Paulo diz "on Wednesday… not on Tuesday": terça foi descartada. Cuidado para não confundir half past two com 12.30.'),
          q('What must Mrs Clarke bring?', ['Her tenancy agreement', 'Her passport', 'Her bank statements'], 0, 'Paulo diz "Please bring your tenancy agreement" (o contrato de locação). "Bring" = levar/trazer até alguém. Passaporte e extratos não aparecem na mensagem.'),
          q('What is the deadline?', ['Reply to the landlord by 15 May', 'Pay the rent by 15 May', 'Reply to the landlord by 5 May'], 0, '"By the fifteenth of May" = até 15 de maio. Atenção a fifteenth (15) × fifth (5). A ação é responder ao proprietário (reply to your landlord), não pagar o aluguel.'),
          q('Where does Paulo work?', ['At a court', 'At a firm of solicitors', "At a barristers' chambers"], 1, 'Paulo fala "from Paulo at Lima Solicitors": o nome indica um escritório de solicitors (firm of solicitors), e "lawyer" é o termo geral que inclui o solicitor. Barristers trabalham em chambers e atuam no tribunal; a mensagem não menciona chambers nem court.'),
        ],
      },
    },
    {
      id: 'F',
      name: 'Foundation',
      cefr: 'B1',
      briefing: tolesBriefings.F,
      writing: tolesWriting.F,
      cards: [
        c('claimant', 'autor / requerente', 'The claimant filed a case.'),
        c('defendant', 'réu', 'The defendant denied the claim.'),
        c('contract', 'contrato', 'Both parties signed the contract.'),
        c('witness', 'testemunha', 'The witness gave evidence.'),
        c('solicitor', 'advogado (consultivo)', 'A solicitor advised the client.'),
        c('evidence', 'prova', 'The evidence was clear.'),
        c('guilty', 'culpado', 'The court found him guilty.'),
        c('lawsuit', 'ação judicial', 'They filed a lawsuit.'),
      ],
      grammar: [
        q('The defendant ___ guilty yesterday.', ['pleads', 'pleaded', 'will plead'], 1),
        q('Each party ___ a copy of the contract.', ['have', 'has', 'are having'], 1),
        q('The witness ___ the accident yesterday.', ['see', 'saw', 'sees'], 1),
      ],
      reading: {
        text: 'A contract is a legal agreement between two or more parties. If one party does not do what the contract says, the other party can go to court.',
        questions: [q('What can the other party do?', ['Ignore it', 'Go to court', 'Sign again'], 1)],
      },
      listening: {
        text: 'The witness told the court that she saw the defendant leave the building at nine o’clock.',
        questions: [
          q('Who spoke to the court?', ['The judge', 'The witness', 'The solicitor'], 1),
          q('What time did the defendant leave?', ['Eight', 'Nine', 'Ten'], 1),
        ],
      },
    },
    {
      id: 'H',
      name: 'Higher',
      cefr: 'B2',
      briefing: tolesBriefings.H,
      writing: tolesWriting.H,
      cards: [
        c('breach', 'violação', 'He is in breach of contract.'),
        c('damages', 'indenização', 'The court awarded damages.'),
        c('liability', 'responsabilidade', 'The company accepted liability.'),
        c('injunction', 'liminar', 'The judge granted an injunction.'),
        c('settlement', 'acordo', 'The parties reached a settlement.'),
        c('binding', 'vinculante', 'The agreement is binding.'),
        c('clause', 'cláusula', 'Read the termination clause.'),
        c('enforce', 'fazer cumprir', 'The court will enforce it.'),
      ],
      grammar: [
        q('If the supplier ___ the goods, the buyer would terminate.', ['does not deliver', 'did not deliver', 'will not deliver'], 1),
        q('The agreement ___ by both parties.', ['must sign', 'must be signed', 'must signing'], 1),
      ],
      reading: {
        text: 'Where a party commits a breach of contract, the innocent party may claim damages, intended to put the claimant in the position they would have been in had the contract been performed.',
        questions: [q('What is the purpose of damages?', ['To punish', 'To restore the claimant’s position', 'To end the contract'], 1)],
      },
      listening: {
        text: 'The court granted an injunction preventing the company from selling the product until the full hearing next month.',
        questions: [q('What did the court grant?', ['A verdict', 'An injunction', 'A settlement'], 1)],
      },
    },
    {
      id: 'A',
      name: 'Advanced',
      cefr: 'C1',
      briefing: tolesBriefings.A,
      writing: tolesWriting.A,
      cards: [
        c('tort', 'ilícito civil', 'Negligence is a tort.'),
        c('precedent', 'precedente', 'It sets a binding precedent.'),
        c('jurisdiction', 'jurisdição', 'The court lacks jurisdiction.'),
        c('consideration', 'contraprestação', 'A contract requires consideration.'),
        c('estoppel', 'preclusão', 'Estoppel prevents him from denying it.'),
        c('burden of proof', 'ônus da prova', 'It lies on the claimant.'),
        c('void', 'nulo', 'The contract is void.'),
        c('voidable', 'anulável', 'It is voidable for fraud.'),
      ],
      grammar: [
        q('Had the defendant disclosed the defect, the claimant ___.', ['would not have signed', 'will not sign', 'did not sign'], 0),
        q('Not only ___ the duty, but he also concealed the facts.', ['he breached', 'did he breach', 'he did breach'], 1),
      ],
      reading: {
        text: 'The doctrine of precedent requires lower courts to follow the ratio decidendi of higher courts. Statements made obiter are merely persuasive.',
        questions: [q('Obiter statements are…', ['Binding', 'Persuasive only', 'Void'], 1)],
      },
      listening: {
        text: 'The claimant bears the burden of proof, and must establish negligence on the balance of probabilities.',
        questions: [q('Who bears the burden of proof?', ['The defendant', 'The claimant', 'The jury'], 1)],
      },
    },
  ],
};

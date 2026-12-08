import type { Track } from '../schema';
import { tolesPlacement } from './toles-placement';
import { tolesBriefings, tolesWriting } from './toles-writing';

const q = (question: string, options: string[], answer: number) => ({ q: question, options, answer });
const c = (term: string, meaning: string, example: string) => ({ term, meaning, example });

export const toles: Track = {
  id: 'toles',
  name: 'TOLES',
  title: 'Inglês Jurídico · TOLES',
  description: 'Test of Legal English Skills: Foundation, Higher e Advanced.',
  speechLang: 'en-GB',
  status: 'published',
  placement: tolesPlacement,
  levels: [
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
      ],
      grammar: [
        q('I ___ a law student.', ['am', 'is', 'are'], 0),
        q('She ___ a judge.', ['am', 'is', 'are'], 1),
        q('They ___ in court.', ['am', 'is', 'are'], 2),
      ],
      reading: {
        text: 'Anna is a law student. She studies every day. She wants to be a judge. A judge works in a court and decides cases.',
        questions: [
          q('What is Anna?', ['A judge', 'A law student', 'A witness'], 1),
          q('What does a judge do?', ['Decides cases', 'Sells houses', 'Signs contracts'], 0),
        ],
      },
      listening: {
        text: 'Good morning. My name is Paulo. I am a lawyer. My office is in Santos.',
        questions: [
          q('What is Paulo?', ['A lawyer', 'A judge', 'A student'], 0),
          q('Where is his office?', ['In Santos', 'In London', 'In Rome'], 0),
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

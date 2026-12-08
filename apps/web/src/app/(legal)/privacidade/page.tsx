import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Política de Privacidade' };

export default function Page() {
  return (
    <main className="page narrow stack">
      <Link href="/" className="brand">Lexi</Link>
      <span className="over">Rascunho · revisão jurídica pendente</span>
      <h1>Política de Privacidade</h1>
      <div className="block stack">
        <p><b>Dados coletados.</b> Nome, e-mail e dados de uso de estudo (respostas, progresso, horários de estudo).</p>
        <p><b>Finalidades e bases legais (LGPD).</b> Prestar o serviço contratado (art. 7º, V) e, com seu consentimento, enviar dicas de estudo por e-mail (art. 7º, I).</p>
        <p><b>Armazenamento.</b> Banco de dados hospedado no Brasil (região São Paulo). Senhas são guardadas apenas como hash pelo provedor de autenticação.</p>
        <p><b>Seus direitos.</b> No Perfil você pode baixar todos os seus dados, revogar o consentimento de marketing e excluir sua conta definitivamente.</p>
        <p><b>Encarregado (DPO).</b> A definir antes do lançamento.</p>
      </div>
    </main>
  );
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="auth">
      <div className="auth-side">
        <span className="brand">Lexi</span>
        <div className="auth-copy">
          <h1>Inglês jurídico, um dia de cada vez.</h1>
          <p className="mu">
            Preparação para o TOLES com trilhas curtas, revisão espaçada e metas que cabem na sua rotina.
          </p>
          <ol className="auth-points">
            <li>
              <span>§ 1</span>Trilha por nível: Foundation, Higher e Advanced
            </li>
            <li>
              <span>§ 2</span>Flashcards que voltam na hora certa
            </li>
            <li>
              <span>§ 3</span>Progresso visível até o dia da prova
            </li>
          </ol>
        </div>
      </div>
      <div className="auth-main">{children}</div>
    </main>
  );
}

/** Aparece na hora em que a navegação começa, enquanto o servidor prepara a página. */
export default function Loading() {
  return (
    <main className="page stack" aria-busy="true" aria-label="Carregando">
      <span className="sr-only" role="status">
        Carregando…
      </span>
      <div className="skel" style={{ width: '30%', height: 12 }} />
      <div className="skel" style={{ width: '55%', height: 32 }} />
      <div className="skel" style={{ height: 120 }} />
      <div className="skel" style={{ height: 56 }} />
      <div className="skel" style={{ height: 56 }} />
      <div className="skel" style={{ height: 56 }} />
    </main>
  );
}

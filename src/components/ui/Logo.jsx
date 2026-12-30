/** Um triângulo dentro do outro, os dois apontando para baixo: essa disposição
    é a marca e não muda. Mesmo traçado de public/favicon.svg. */
export default function Logo() {
  return (
    <a href="/#topo" className="logo" aria-label="Veritus Tech, página inicial">
      <svg width="35" height="32" viewBox="4 7 56 51" fill="none" stroke="var(--brand)" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 11h48L32 54.6z" strokeWidth="6" />
        <path d="M22 20h20L32 38.2z" strokeWidth="4" />
      </svg>
      Veritus Tech
    </a>
  );
}

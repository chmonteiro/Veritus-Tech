/** Símbolo dos dois triângulos, em traço sólido. */
export default function Logo() {
  return (
    <a href="#topo" className="logo" aria-label="Veritus Tech, voltar ao início">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 5 L29 5 L16 28 Z" stroke="currentColor" strokeWidth="3.2" />
        <path d="M11 11.5 L21 11.5 L16 20.4 Z" stroke="var(--fiber)" strokeWidth="2.8" />
      </svg>
      Veritus Tech
    </a>
  );
}

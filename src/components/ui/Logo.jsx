/** Os dois triângulos têm a mesma área e formam um V que também é um "certo".
    Mesma geometria de public/favicon.svg: mudou aqui, muda lá. */
export default function Logo() {
  return (
    <a href="/#topo" className="logo" aria-label="Veritus Tech, página inicial">
      <svg width="34" height="32" viewBox="7 9 50 46" fill="var(--brand)" aria-hidden="true">
        <path d="M8 24h20v30zM56 10 36 24v30z" />
      </svg>
      Veritus Tech
    </a>
  );
}

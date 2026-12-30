/**
 * Conector da fibra. O elemento não tem tamanho: o ponto (0,0) dele é
 * exatamente por onde o cabo passa, e o desenho fica centrado nesse ponto.
 * De que lado o cabo chega e sai vem do CSS (--fiber-in / --fiber-out),
 * então cada layout decide isso no próprio breakpoint.
 */
export default function Port({ className = '', branch = false, children }) {
  return (
    <span className={`port ${className}`} data-port={branch ? 'branch' : 'main'} aria-hidden="true">
      {children || <i className="port__body" />}
    </span>
  );
}

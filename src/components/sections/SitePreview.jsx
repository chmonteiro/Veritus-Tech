/**
 * Tela ilustrativa do capítulo de desenvolvimento web, feita em HTML para
 * ficar nítida em qualquer tamanho. É decorativa: o texto ao lado explica.
 */
export default function SitePreview() {
  return (
    <div className="preview" role="img" aria-label="Exemplo ilustrativo de site em computador e celular">
      <div className="preview__browser" aria-hidden="true">
        <div className="preview__bar">
          <i />
          <i />
          <i />
          <span>suaempresa.com.br</span>
        </div>
        <div className="preview__page">
          <div className="preview__hero">
            <b>Seu produto em destaque</b>
            <em>Pedir orçamento</em>
            <img src="/img/laptop.webp" width="957" height="743" alt="" loading="lazy" />
          </div>
          <div className="preview__cards">
            <img src="/img/bandeja.webp" width="1402" height="884" alt="" loading="lazy" />
            <img src="/img/cofre.webp" width="943" height="700" alt="" loading="lazy" />
            <img src="/img/maleta.webp" width="910" height="952" alt="" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="preview__phone" aria-hidden="true">
        <div className="preview__hero">
          <b>Seu produto em destaque</b>
          <em>Contato</em>
        </div>
        <img src="/img/bandeja.webp" width="1402" height="884" alt="" loading="lazy" />
        <img src="/img/cofre.webp" width="943" height="700" alt="" loading="lazy" />
      </div>
    </div>
  );
}

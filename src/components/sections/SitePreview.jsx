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
            <img src="/img/suporte-remoto-notebook-headset-400.webp" width="400" height="311" alt="" loading="lazy" />
          </div>
          <div className="preview__cards">
            <img src="/img/equipamentos-de-rede-sob-medida-400.webp" width="400" height="252" alt="" loading="lazy" />
            <img src="/img/cofre-protecao-de-dados-400.webp" width="400" height="297" alt="" loading="lazy" />
            <img src="/img/maleta-tecnica-suporte-presencial-400.webp" width="400" height="418" alt="" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="preview__phone" aria-hidden="true">
        <div className="preview__hero">
          <b>Seu produto em destaque</b>
          <em>Contato</em>
        </div>
        <img src="/img/equipamentos-de-rede-sob-medida-400.webp" width="400" height="252" alt="" loading="lazy" />
        <img src="/img/cofre-protecao-de-dados-400.webp" width="400" height="297" alt="" loading="lazy" />
      </div>
    </div>
  );
}

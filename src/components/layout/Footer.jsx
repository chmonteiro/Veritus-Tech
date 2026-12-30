import Logo from '../ui/Logo.jsx';
import { site, seo, nav, solutions } from '../../data/content.js';
import { whatsappLink, externalLink } from '../../lib/whatsapp.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo />
          <p>{site.tagline}</p>
          {/* Perfil da empresa: conteúdo real, que também ajuda na busca local */}
          <h2>{seo.heading}</h2>
          <p>{seo.description}</p>
          <p>{seo.coverage}</p>
        </div>

        <nav aria-label="Soluções">
          <h3>Soluções</h3>
          {solutions.items.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.short}
            </a>
          ))}
        </nav>

        <nav aria-label="Links do rodapé">
          <h3>Veritus</h3>
          {nav
            .filter((item) => item.href !== '#solucoes')
            .map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
        </nav>

        <div>
          <h3>Contato</h3>
          <a {...externalLink} href={whatsappLink}>
            {site.whatsappDisplay}
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a {...externalLink} href={`https://instagram.com/${site.instagram}`}>
            @{site.instagram}
          </a>
        </div>
      </div>
    </footer>
  );
}

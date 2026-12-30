import Logo from '../ui/Logo.jsx';
import { site, seo, nav, guides, servicePages } from '../../data/content.js';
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
          <p className="footer__title">{seo.heading}</p>
          <p>{seo.description}</p>
          <p>{seo.coverage}</p>
        </div>

        <nav aria-label="Soluções">
          <p className="footer__title">Soluções</p>
          {servicePages.map((item) => (
            <a key={item.page} href={item.page}>
              {item.short || item.name}
            </a>
          ))}
          <a href="/#treinamento">Treinamento</a>
        </nav>

        <nav aria-label="Links do rodapé">
          <p className="footer__title">Veritus</p>
          {nav
            .filter((item) => item.href !== '/#solucoes')
            .map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
        </nav>

        <nav aria-label="Guias">
          <p className="footer__title">Guias</p>
          {guides.map((guide) => (
            <a key={guide.href} href={guide.href}>
              {guide.label}
            </a>
          ))}
        </nav>

        <div>
          <p className="footer__title">Contato</p>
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

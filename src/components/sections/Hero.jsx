import { hero } from '../../data/content.js';
import { WhatsAppIcon } from '../ui/Icon.jsx';
import Port from '../fiber/Port.jsx';
import { whatsappLink, externalLink } from '../../lib/whatsapp.js';
import { responsive } from '../../lib/image.js';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="topo" data-fiber-block>
      <div className="container hero__inner">
        <h1 className="hero__title">
          <small className="hero__kicker">{hero.kicker}</small> {hero.title} <span>{hero.titleAccent}</span>
        </h1>

        <div className="hero__offer">
          <p className="hero__description">{hero.description}</p>
          <div className="hero__actions">
            <a {...externalLink} href={whatsappLink} className="btn btn--primary btn--lg">
              <WhatsAppIcon size={19} />
              {hero.ctaPrimary}
            </a>
            <a href="#solucoes" className="btn btn--secondary btn--lg">
              {hero.ctaSecondary}
            </a>
          </div>
          <p className="hero__reassure">{hero.reassurance}</p>
          <ul className="hero__trust">
            {hero.trust.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        {/* O cabo nasce aqui: o rack é a origem da luz que percorre a página */}
        <div className="hero__scene" data-fiber-scene>
          <img
            {...responsive(hero.image, '(min-width: 1024px) 27vw, 310px')}
            className="hero__rack"
            fetchpriority="high"
          />
          <Port className="hero__port" />
        </div>
      </div>
    </section>
  );
}

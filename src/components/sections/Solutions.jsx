import { solutions } from '../../data/content.js';
import { WhatsAppIcon } from '../ui/Icon.jsx';
import CheckList from '../ui/CheckList.jsx';
import TechLogo from '../ui/TechLogo.jsx';
import useReveal from '../ui/useReveal.js';
import Port from '../fiber/Port.jsx';
import Scene from '../fiber/Scene.jsx';
import SitePreview from './SitePreview.jsx';
import { whatsappAbout, externalLink } from '../../lib/whatsapp.js';
import './Solutions.css';

/* Composição de cada capítulo. `side` é a coluna do objeto no desktop e
   `flip` alterna o sentido do cabo no celular, para ele serpentear. */
const layouts = {
  ambientes: { side: 'wide' },
  servidores: { side: 'right', flip: true },
  seguranca: { side: 'left' },
  consultoria: { side: 'right', flip: true },
  web: { side: 'left' },
  treinamento: { side: 'right', flip: true },
};

export default function Solutions() {
  return (
    <section id="solucoes" className="solutions">
      <PatchPanel />
      {solutions.items.map((item) =>
        item.modes ? <SupportChapter key={item.id} item={item} /> : <Chapter key={item.id} item={item} />
      )}
    </section>
  );
}

/** Entrada das soluções: cada porta é um problema e leva ao capítulo dele. */
function PatchPanel() {
  const ref = useReveal();

  return (
    <div className="doors" data-fiber-block>
      <div className="container reveal" ref={ref}>
        <div className="doors__head">
          <h2 className="section-title">{solutions.title}</h2>
          <p className="section-lead">{solutions.lead}</p>
        </div>

        <div className="panel" data-fiber-scene>
          <ul className="panel__ports">
            {solutions.items.map((item, index) => (
              <li key={item.id} style={{ '--i': index }}>
                <a href={`#${item.id}`} className="door">
                  <span className="door__socket" aria-hidden="true" />
                  <span>
                    <strong>{item.door}</strong>
                    <small>{item.short}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <Port className="panel__in" />
          <Port className="panel__out" />
        </div>
      </div>
    </div>
  );
}

function Chapter({ item }) {
  const ref = useReveal();
  const layout = layouts[item.id];

  return (
    <article className={`chapter chapter--${layout.side} chapter--${item.id}`} id={item.id} data-fiber-block>
      <div className="container chapter__inner reveal" ref={ref}>
        <header className="chapter__head">
          <h3 className="chapter__name">{item.name}</h3>
          <p className="section-title">{item.title}</p>
          <Point label={solutions.problemLabel}>{item.problem}</Point>
        </header>

        <Scene image={item.image} side={layout.side} flip={layout.flip}>
          {item.id === 'web' && <SitePreview />}
        </Scene>

        <div className="chapter__answer">
          <Point label={item.solutionLabel || solutions.solutionLabel}>{item.solution}</Point>
          {item.benefits && <CheckList items={item.benefits} />}
          {item.stack && (
            <ul className="stack" aria-label="Tecnologias">
              {item.stack.map((tech) => (
                <li key={tech.name}>
                  <TechLogo name={tech.logo} size={18} />
                  {tech.name}
                </li>
              ))}
            </ul>
          )}
          <Cta item={item} />
        </div>
      </div>
    </article>
  );
}

/** Suporte: o cabo chega num divisor e se separa em remoto e presencial. */
function SupportChapter({ item }) {
  const ref = useReveal();

  return (
    <article className="chapter chapter--suporte" id={item.id} data-fiber-block>
      <div className="container support reveal" ref={ref}>
        <header className="support__head">
          <div>
            <h3 className="chapter__name">{item.name}</h3>
            <p className="section-title">{item.title}</p>
          </div>
          <Point label={solutions.problemLabel}>{item.problem}</Point>
        </header>

        <div className="support__modes">
          <Port className="support__splitter">
            <i className="splitter" />
          </Port>
          {item.modes.map((mode, index) => (
            <div className="mode" key={mode.title}>
              <Scene image={mode.image} side="mode" flip={index === 0} className={`scene--mode-${index}`}>
                <Port branch className="mode__branch" />
              </Scene>
              <h4>{mode.title}</h4>
              <p>{mode.text}</p>
            </div>
          ))}
        </div>

        <div className="support__foot">
          <p>{item.solution}</p>
          <Cta item={item} />
        </div>
      </div>
    </article>
  );
}

function Point({ label, children }) {
  return (
    <div className="point">
      <h4>{label}</h4>
      <p>{children}</p>
    </div>
  );
}

function Cta({ item }) {
  return (
    <div className="chapter__actions">
      <a {...externalLink} href={whatsappAbout(item.topic)} className="btn btn--secondary">
        <WhatsAppIcon size={18} />
        {item.cta}
      </a>
      {item.page && (
        <a href={item.page} className="text-link">
          {item.more}
        </a>
      )}
      {item.also && (
        <a href={item.also.page} className="text-link">
          {item.also.name}
        </a>
      )}
    </div>
  );
}

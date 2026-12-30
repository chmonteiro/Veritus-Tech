import { useState } from 'react';
import { about } from '../../data/content.js';
import useReveal from '../ui/useReveal.js';
import CheckList from '../ui/CheckList.jsx';
import './About.css';

export default function About() {
  const ref = useReveal();
  const { founder } = about;

  /* Se public/fundador.jpg faltar, esconde o <img> e o quadro fica vazio
     em vez de mostrar imagem quebrada. */
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section className="about" id="quem-somos">
      <div className="container reveal" ref={ref}>
        <h2 className="section-title about__title">{about.title}</h2>

        <div className="about__grid">
          <figure className="founder">
            <div className="founder__photo">
              {!photoFailed && (
                <img
                  src={founder.photo}
                  alt={founder.photoAlt}
                  width="400"
                  height="400"
                  loading="lazy"
                  style={{ transformOrigin: founder.photoFocus, '--photo-zoom': founder.photoZoom }}
                  onError={() => setPhotoFailed(true)}
                />
              )}
            </div>
            <figcaption>
              <strong>{founder.name}</strong>
              <span>{founder.role}</span>
            </figcaption>
          </figure>

          <div className="about__story">
            <p className="about__statement">{about.statement}</p>
            <p>{about.text}</p>
            <details className="about__more">
              <summary>{founder.more}</summary>
              {founder.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>{founder.infra.join(', ')}.</p>
            </details>
          </div>

          <div className="about__audience" id="para-quem">
            <h3>{about.audience.title}</h3>
            <CheckList items={about.audience.items} />
          </div>

          <dl className="about__pillars">
            {about.pillars.map((pillar) => (
              <div key={pillar.label}>
                <dt>{pillar.label}</dt>
                <dd>{pillar.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

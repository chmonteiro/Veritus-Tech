import { values } from '../../data/content.js';
import useReveal from '../ui/useReveal.js';
import Scene from '../fiber/Scene.jsx';
import './Values.css';

/* Raio de cada camada do corte, do núcleo para fora, na ordem de values.items */
const threads = [
  [236, 36, 0],
  [206, 32, 0.1],
].flatMap(([radius, count, offset]) =>
  Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + offset;
    return [320 + Math.cos(angle) * radius, 320 + Math.sin(angle) * radius];
  })
);

/** Corte transversal de um cabo de fibra: cinco camadas, cinco valores. */
export default function Values() {
  const ref = useReveal();

  return (
    <section className="values" id="diferenciais" data-fiber-block>
      <div className="container values__inner reveal" ref={ref}>
        <div className="values__head">
          <h2 className="section-title">{values.title}</h2>
          <p className="section-lead">{values.lead}</p>
        </div>

        <Scene side="left" className="values__scene">
          <svg className="cut" viewBox="0 0 640 640" role="img" aria-label="Corte de um cabo de fibra óptica com cinco camadas">
            <circle className="cut__jacket" cx="320" cy="320" r="310" />
            <circle className="cut__gap" cx="320" cy="320" r="262" />
            {threads.map(([x, y]) => (
              <circle className="cut__thread" key={`${x}${y}`} cx={x} cy={y} r="13" />
            ))}
            <circle className="cut__coating" cx="320" cy="320" r="182" />
            <circle className="cut__cladding" cx="320" cy="320" r="116" />
            <circle className="cut__core" cx="320" cy="320" r="52" />
          </svg>
        </Scene>

        <ol className="values__list">
          {values.items.map((value, index) => (
            <li key={value.title} className={`value value--${index}`}>
              <h3>{value.title}</h3>
              <span className="value__layer">{value.layer}</span>
              <p>{value.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

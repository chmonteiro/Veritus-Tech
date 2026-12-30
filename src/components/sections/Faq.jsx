import { faq } from '../../data/content.js';
import useReveal from '../ui/useReveal.js';
import './Faq.css';

/**
 * Usa <details>/<summary> nativos: abre e fecha, responde ao teclado e
 * é anunciado corretamente por leitores de tela sem nenhum JavaScript.
 */
export default function Faq({ title = faq.title, lead = faq.lead, items = faq.items }) {
  const ref = useReveal();

  return (
    <section className="faq" id="duvidas">
      <div className="container faq__inner reveal" ref={ref}>
        <div>
          <h2 className="section-title">{title}</h2>
          <p className="section-lead">{lead}</p>
        </div>

        <div className="faq__list">
          {items.map((item, index) => (
            <details className="faq__item" key={item.question} open={index === 0}>
              <summary>
                {item.question}
                <span className="faq__sign" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import { process } from '../../data/content.js';
import useReveal from '../ui/useReveal.js';
import Port from '../fiber/Port.jsx';
import './Process.css';

/** As etapas são emendas do cabo: a luz passa por elas na ordem do serviço. */
export default function Process() {
  const ref = useReveal();

  return (
    <section className="process" id="como-funciona" data-fiber-block>
      <div className="container reveal" ref={ref}>
        <div className="process__head">
          <h2 className="section-title">{process.title}</h2>
          <p className="section-lead">{process.lead}</p>
        </div>

        <ol className="process__steps" data-fiber-scene>
          {process.steps.map((step, index) => (
            <li className="step" key={step.title}>
              <div className="step__node">
                <Port className="step__port">
                  <i className="step__ring">{index + 1}</i>
                </Port>
              </div>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

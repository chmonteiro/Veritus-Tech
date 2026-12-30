import { useEffect, useState } from 'react';
import { gaId, startAnalytics } from '../../lib/analytics.js';
import './Consent.css';

const KEY = 'veritus-medicao';
// localStorage pode lançar erro em navegação privada: sem ele, só pergunta de novo
const read = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

/** Pergunta uma vez se pode medir a visita. Sem GA4 configurado, não existe. */
export default function Consent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!gaId) return;
    const answer = read();
    if (answer === 'sim') startAnalytics();
    else if (!answer) setOpen(true);
  }, []);

  const decide = (answer) => {
    try {
      localStorage.setItem(KEY, answer);
    } catch {
      /* segue sem lembrar */
    }
    if (answer === 'sim') startAnalytics();
    setOpen(false);
  };

  if (!open) return null;

  return (
    <section className="consent" aria-label="Medição de visitas">
      <p>Podemos usar cookies do Google Analytics para entender quais páginas ajudam mais?</p>
      <div>
        <button type="button" className="btn btn--secondary" onClick={() => decide('nao')}>
          Recusar
        </button>
        <button type="button" className="btn btn--secondary" onClick={() => decide('sim')}>
          Aceitar
        </button>
      </div>
    </section>
  );
}

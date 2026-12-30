import { useState } from 'react';
import { contact, site } from '../../data/content.js';
import { WhatsAppIcon } from '../ui/Icon.jsx';
import Port from '../fiber/Port.jsx';
import useReveal from '../ui/useReveal.js';
import { whatsappLink, whatsappWith, externalLink } from '../../lib/whatsapp.js';
import './Contact.css';

const channels = [
  { label: 'WhatsApp', value: site.whatsappDisplay, href: whatsappLink },
  { label: 'E-mail', value: site.email, href: `mailto:${site.email}` },
  { label: 'Instagram', value: `@${site.instagram}`, href: `https://instagram.com/${site.instagram}` },
];

function buildMessage({ needs, mode, details }) {
  return [
    'Olá! Vim pelo site da Veritus Tech.',
    needs.length ? `Preciso de: ${needs.join(', ')}.` : '',
    mode ? `Atendimento: ${mode}.` : '',
    details.trim(),
  ]
    .filter(Boolean)
    .join('\n');
}

/**
 * Pedido sem backend: as escolhas viram a mensagem do WhatsApp.
 * O envio é um link de verdade, então nenhum bloqueador de pop-up atrapalha.
 * `need` já chega marcado nas páginas de solução.
 */
export default function Contact({ need }) {
  const ref = useReveal();
  const [order, setOrder] = useState({ needs: need ? [need] : [], mode: '', details: '' });
  const { form } = contact;

  const toggleNeed = (need) =>
    setOrder((current) => ({
      ...current,
      needs: current.needs.includes(need)
        ? current.needs.filter((item) => item !== need)
        : [...current.needs, need],
    }));

  return (
    <section className="contact" id="contato" data-fiber-block>
      <div className="container contact__inner reveal" ref={ref}>
        <div>
          <h2 className="section-title">{contact.title}</h2>
          <p className="section-lead">{contact.lead}</p>
          <ul className="contact__channels">
            {channels.map((channel) => (
              <li key={channel.label}>
                <span>{channel.label}</span>
                <a {...externalLink} href={channel.href}>
                  {channel.value}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* O cabo termina aqui, plugado no pedido */}
        <form className="order" data-fiber-scene onSubmit={(event) => event.preventDefault()}>
          <Port className="order__plug">
            <img src="/img/conector-fibra-optica-lc.webp" width="620" height="181" alt="" loading="lazy" />
          </Port>
          <span className="order__socket" aria-hidden="true" />

          <fieldset>
            <legend>{form.needs.label}</legend>
            {form.needs.options.map((need) => (
              <label className="chip" key={need}>
                <input type="checkbox" checked={order.needs.includes(need)} onChange={() => toggleNeed(need)} />
                <span>{need}</span>
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>{form.mode.label}</legend>
            {form.mode.options.map((mode) => (
              <label className="chip" key={mode}>
                <input
                  type="radio"
                  name="atendimento"
                  checked={order.mode === mode}
                  onChange={() => setOrder((current) => ({ ...current, mode }))}
                />
                <span>{mode}</span>
              </label>
            ))}
          </fieldset>

          <label className="order__details">
            <span>{form.details.label}</span>
            <textarea
              rows="3"
              maxLength="600"
              placeholder={form.details.placeholder}
              value={order.details}
              onChange={(event) => setOrder((current) => ({ ...current, details: event.target.value }))}
            />
          </label>

          <a {...externalLink} href={whatsappWith(buildMessage(order))} className="btn btn--primary btn--lg order__send">
            <WhatsAppIcon size={20} />
            {form.cta}
          </a>
          <p className="order__note">{form.note}</p>
        </form>
      </div>
    </section>
  );
}

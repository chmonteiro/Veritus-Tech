import { useState, useEffect } from 'react';
import Icon, { WhatsAppIcon } from '../ui/Icon.jsx';
import { site } from '../../data/content.js';
import { whatsappLink, externalLink } from '../../lib/whatsapp.js';
import './StickyCta.css';

/** Contato sempre à mão no celular e no tablet, onde o cabeçalho não tem CTA. */
export default function StickyCta() {
  const [visible, setVisible] = useState(false);

  // Só aparece entre o hero e o formulário, que já têm o próprio botão principal.
  useEffect(() => {
    const form = document.querySelector('.order');
    const onScroll = () =>
      setVisible(window.scrollY > 420 && form.getBoundingClientRect().top > window.innerHeight * 0.7);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`sticky-cta ${visible ? 'is-visible' : ''}`}>
      <a {...externalLink} href={whatsappLink} className="btn btn--primary">
        <WhatsAppIcon size={19} />
        Pedir atendimento
      </a>
      <a href={`tel:+${site.whatsappNumber}`} className="btn btn--secondary" aria-label={`Ligar para a ${site.name}`}>
        <Icon name="phone" size={20} strokeWidth={2} />
      </a>
    </div>
  );
}

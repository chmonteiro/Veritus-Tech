import { useEffect } from 'react';
import { nav, site } from '../../data/content.js';
import { whatsappLink, externalLink } from '../../lib/whatsapp.js';
import './MobileMenu.css';

/**
 * Menu mobile em tela cheia.
 * Renderizado fora do <header> para cobrir a tela inteira por baixo dele.
 */
export default function MobileMenu({ open, onClose }) {
  // Trava o scroll da página enquanto o menu está aberto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Fecha com a tecla Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      className={`mobile-menu ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação"
      aria-hidden={!open}
    >
      <nav className="mobile-menu__nav">
        {nav.map((item) => (
          <a key={item.href} href={item.href} onClick={onClose}>
            {item.label}
          </a>
        ))}

        <a
          {...externalLink}
          href={whatsappLink}
          className="btn btn--primary btn--lg"
          onClick={onClose}
        >
          Falar no WhatsApp
        </a>

        <p className="mobile-menu__foot">{site.whatsappDisplay}</p>
      </nav>
    </div>
  );
}

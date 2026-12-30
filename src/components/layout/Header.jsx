import { useState, useEffect } from 'react';
import Logo from '../ui/Logo.jsx';
import MobileMenu from './MobileMenu.jsx';
import { nav } from '../../data/content.js';
import './Header.css';

export default function Header({ contactHref }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [activeId, setActiveId] = useState('');

  // O CTA do topo só ganha a cor de destaque entre o hero e o contato:
  // assim nunca há dois botões principais disputando o mesmo olhar.
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.75);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Acende na nav a seção que está no meio da tela (scroll-spy). Observa
  // todas as seções, para apagar o link quando a atual não está no menu.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActiveId(current.target.id);
      },
      { rootMargin: '-45% 0px -55% 0px' }
    );

    document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="header">
        <div className="container header__inner">
          <Logo />

          {/* Navegação desktop */}
          <nav className="header__nav" aria-label="Navegação principal">
            {nav.map((item) => {
              const isActive = activeId === item.href.split('#')[1];
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`header__link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href={contactHref}
            className={`btn header__cta ${pastHero && activeId !== 'contato' ? 'btn--primary' : 'btn--secondary'}`}
          >
            Pedir atendimento
          </a>

          {/* Botão hamburguer (só mobile) */}
          <button
            className={`header__burger ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Fora do <header> para cobrir a tela inteira por baixo dele */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

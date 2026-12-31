import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, MapPin, Menu, ShoppingBasket, X } from 'lucide-react';
import { INSTAGRAM_DM } from '../data/content';
import { InstagramIcon } from './Illustrations';

const NAV_ITEMS = [
  { id: 'sabores', label: 'Sabores' },
  { id: 'origem', label: 'Nossa terra' },
  { id: 'processo', label: 'Processo' },
  { id: 'monte-seu-trio', label: 'Monte seu trio' },
  { id: 'galeria', label: 'Galeria' },
];

export function Header({ trioCount }: { trioCount: number }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('inicio');
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 36);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = ['inicio', ...NAV_ITEMS.map((n) => n.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.3] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      document.querySelector<HTMLAnchorElement>('#mobile-navigation .mobile-nav-links a')?.focus();
    }, 60);
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key === 'Tab') {
        const panel = document.getElementById('mobile-navigation');
        if (!panel || !toggleRef.current) return;
        const links = Array.from(panel.querySelectorAll<HTMLElement>('a[href], button'));
        const focusables = [toggleRef.current, ...links];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const activeEl = document.activeElement as HTMLElement | null;
        if (e.shiftKey && activeEl === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && activeEl === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled || menuOpen ? 'header-scrolled' : ''}`}>
      <div className="header-inner container-wide">
        <a href="#inicio" className="brand-lockup" onClick={() => setMenuOpen(false)} aria-label="Celeiro Velho — início">
          <span className="brand-logo-wrap">
            <img src="/images/logo-cream.png" alt="" className="brand-logo-img" />
          </span>
          <span className="brand-wordmark">
            <strong>Celeiro Velho</strong>
            <small>Cachaça artesanal</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'active' : ''}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <span className="header-location">
            <MapPin size={14} />
            Piacatu · SP
          </span>

          <a
            href="#monte-seu-trio"
            className={`header-basket ${trioCount > 0 ? 'has-items' : ''}`}
            aria-label={`Ir para meu trio, ${trioCount} de 3 garrafas escolhidas`}
            title="Meu trio"
          >
            <ShoppingBasket size={19} />
            <span className="basket-count">{trioCount}</span>
          </a>

          <a
            href={INSTAGRAM_DM}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold btn-header"
          >
            <span>Pedir no direct</span>
            <ArrowUpRight size={16} />
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="mobile-navigation"
                className="mobile-nav-panel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
          >
            <nav aria-label="Menu mobile" className="mobile-nav-links">
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <span className="mobile-nav-num">0{i + 1}</span>
                  {item.label}
                  <ArrowUpRight size={20} />
                </motion.a>
              ))}
            </nav>
                <div className="mobile-nav-footer">
                  <p>Sítio Nossa Senhora do Rosário · Piacatu-SP</p>
                  <a
                    href={INSTAGRAM_DM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-block"
                    onClick={() => setMenuOpen(false)}
                  >
                    <InstagramIcon size={18} />
                    <span>Conversar no Instagram</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </header>
  );
}

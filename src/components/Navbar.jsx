import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, site, sections } from '../data/portfolio';
import { scrollToSection } from '../lib/scroll';
import MessengerButton from './MessengerButton';
import SocialLinks from './SocialLinks';

const MENU_INDEX = { about: '01', works: '02', services: '03', contact: '04' };

export default function Navbar({ activeId, introDone }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const toggleRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        setScrolled(y > 32);
        if (!open) {
          const goingDown = y > lastY.current && y > 180;
          setHidden(goingDown);
        }
        lastY.current = y;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    const previous = document.activeElement;
    const { body } = document;
    body.classList.add('is-locked');
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      body.classList.remove('is-locked');
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
      else toggleRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  const go = useCallback(
    (event, id) => {
      event.preventDefault();
      setOpen(false);
      window.setTimeout(() => scrollToSection(id), 30);
    },
    [],
  );

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''}`.trim()}>
        <div className="navbar__inner">
          <a
            className="brand navbar-anim"
            href="#hero"
            aria-label={`${site.firstName} — back to top`}
            onClick={(event) => go(event, 'hero')}
          >
            <span className="brand__mark">{site.monogram}</span>
            <span className="brand__divider" aria-hidden="true" />
            <span className="brand__meta">
              <b>{site.firstName}</b>
              {site.role}
            </span>
          </a>

          <nav className="navbar__links" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                className={`nav-link navbar-anim ${activeId === link.target ? 'is-active' : ''}`.trim()}
                aria-current={activeId === link.target ? 'page' : undefined}
                onClick={(event) => go(event, link.target)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="navbar__aside">
            <span className="navbar__availability navbar-anim">
              <span className="status-dot" aria-hidden="true" />
              Ligao City, PH
            </span>
            <MessengerButton variant="text" label="Book a cut" className="navbar__book navbar-anim" />
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle navbar-anim"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <span>Menu</span>
              <Menu size={16} strokeWidth={1.4} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="mobile-menu__top">
            <a
              className="brand"
              href="#hero"
              onClick={(event) => go(event, 'hero')}
              aria-label={`${site.firstName} — back to top`}
            >
              <span className="brand__mark">{site.monogram}</span>
              <span className="brand__divider" aria-hidden="true" />
              <span className="brand__meta">
                <b>{site.firstName}</b>
                {site.role}
              </span>
            </a>
            <button
              ref={closeRef}
              type="button"
              className="mobile-menu__close"
              onClick={() => setOpen(false)}
            >
              Close <X size={16} strokeWidth={1.4} aria-hidden="true" />
            </button>
          </div>

          <nav className="mobile-menu__links" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                className="mobile-menu__link"
                onClick={(event) => go(event, link.target)}
              >
                <span>{MENU_INDEX[link.target]}</span>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mobile-menu__foot">
            <div>
              <p className="eyebrow eyebrow--plain" style={{ marginBottom: '0.9rem' }}>
                {site.shop} — {site.city}
              </p>
              <SocialLinks />
            </div>
            <MessengerButton variant="btn" label="Book a cut" />
          </div>
        </div>
      ) : null}
    </>
  );
}

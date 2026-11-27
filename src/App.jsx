import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from './lib/gsap';
import useReducedMotion from './hooks/useReducedMotion';
import useScrollSpy from './hooks/useScrollSpy';
import useSectionTransition from './hooks/useSectionTransition';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import SideNavigation from './components/SideNavigation';
import CustomCursor from './components/CustomCursor';
import SocialLinks from './components/SocialLinks';
import MessengerButton from './components/MessengerButton';
import Hero from './sections/Hero';
import { scrollToSection, scrollToTop } from './lib/scroll';
import SelectedWorks from './sections/SelectedWorks';
import TheCraft from './sections/TheCraft';
import About from './sections/About';
import Services from './sections/Services';
import Contact from './sections/Contact';

const SECTION_IDS = ['hero', 'works', 'craft', 'about', 'services', 'contact'];
const SECTION_LABELS = {
  hero: 'Top',
  works: 'Works',
  craft: 'The Craft',
  about: 'About',
  services: 'Services',
  contact: 'Contact',
};
const INTRO_KEY = 'ju-intro-v1';

function introAlreadySeen() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    return window.sessionStorage.getItem(INTRO_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const reduced = useReducedMotion();
  const [introDone, setIntroDone] = useState(introAlreadySeen);
  const activeId = useScrollSpy(SECTION_IDS);
  const transitionPanelsRef = useRef([]);
  const sectionViewportRef = useRef(null);
  useSectionTransition(SECTION_IDS, introDone, transitionPanelsRef, sectionViewportRef);

  useEffect(() => {
    if (reduced) setIntroDone(true);
  }, [reduced]);

  const completeIntro = useCallback(() => {
    setIntroDone(true);
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      /* Storage can be unavailable in private contexts — the intro simply replays. */
    }
  }, []);

  useLayoutEffect(() => {
    if (!introDone) return undefined;

    const context = gsap.context(() => {
      if (reduced) return;

      gsap.from('.navbar-anim', {
        y: -14,
        opacity: 0,
        duration: 0.9,
        stagger: 0.06,
        delay: 0.45,
        ease: 'power3.out',
      });

      gsap.from('.side-nav', {
        x: -10,
        opacity: 0,
        duration: 0.9,
        delay: 0.7,
        ease: 'power3.out',
      });

      gsap.from('.socials--rail', {
        y: 12,
        opacity: 0,
        duration: 0.9,
        delay: 1.05,
        ease: 'power3.out',
      });

      gsap.from('.section-cue', {
        y: 12,
        opacity: 0,
        duration: 1,
        delay: 1.15,
        ease: 'power3.out',
      });
    }, document.body);

    return () => context.revert();
  }, [introDone, reduced]);

  const currentIdx = Math.max(0, SECTION_IDS.indexOf(activeId));
  const isLastSection = currentIdx >= SECTION_IDS.length - 1;
  const nextSectionId = isLastSection ? SECTION_IDS[0] : SECTION_IDS[currentIdx + 1];

  return (
    <div className="site">
      <div className="transition-overlay" aria-hidden="true">
        {['first', 'white', 'final'].map((layer, index) => (
          <div key={layer} className={'section-panel section-panel--' + layer}
            ref={(node) => { transitionPanelsRef.current[index] = node; }} />
        ))}
      </div>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <CustomCursor />
      <Preloader skip={introDone} onComplete={completeIntro} />

      <Navbar activeId={activeId} introDone={introDone} />
      <SideNavigation activeId={activeId} />
      <SocialLinks className="socials--rail" />
      <button
        type="button"
        className={`section-cue ${activeId !== 'hero' ? 'section-cue--with-dock' : ''} ${isLastSection ? 'is-top' : ''}`.trim()}
        aria-label={isLastSection ? 'Back to top' : `Scroll to ${SECTION_LABELS[nextSectionId]}`}
        title={isLastSection ? 'Back to top' : `Next — ${SECTION_LABELS[nextSectionId]}`}
        onClick={() => (isLastSection ? scrollToTop() : scrollToSection(nextSectionId))}
      >
        <svg viewBox="0 0 48 28" fill="none" aria-hidden="true" focusable="false">
          <path d="M5 5L24 23L43 5" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <main id="main" className="site-main" tabIndex={-1}>
        <div className="section-viewport" ref={sectionViewportRef}>
          <div className="section-frame"><Hero introDone={introDone} /></div>
          <div className="section-frame"><SelectedWorks /></div>
          <div className="section-frame"><TheCraft /></div>
          <div className="section-frame"><About /></div>
          <div className="section-frame"><Services /></div>
          <div className="section-frame"><Contact /></div>
        </div>
      </main>

      <div className={`mobile-dock ${activeId === 'hero' ? 'mobile-dock--hidden' : ''}`} aria-label="Quick booking">
        <span className="mobile-dock__label">
          The Urban Cut
          <b>Ligao City, Albay</b>
        </span>
        <MessengerButton variant="dock" label="Book a cut" />
      </div>
    </div>
  );
}

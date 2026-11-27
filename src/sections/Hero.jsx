import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { hero, site } from '../data/portfolio';
import useReducedMotion from '../hooks/useReducedMotion';

import MessengerButton from '../components/MessengerButton';
import Magnetic from '../components/Magnetic';

export default function Hero({ introDone }) {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (!introDone) return undefined;

    const context = gsap.context(() => {
      if (reduced) return;

      const entrance = gsap.timeline({ defaults: { ease: 'power4.out' } });

      entrance
        .from('.hero__word', { yPercent: 32, opacity: 0, duration: 1.7, ease: 'power3.out' }, 0)
        .from('.hero__media', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.35 }, 0)
        .from('.hero__media img', { scale: 1.12, duration: 1.9, ease: 'power3.out' }, 0)
        .from('.hero__kicker', { y: 18, opacity: 0, duration: 0.9 }, 0.3)
        .from('.hero__title .line-inner', { yPercent: 112, duration: 1.15, stagger: 0.12 }, 0.42)
        .from('.hero__intro', { y: 18, opacity: 0, duration: 0.9 }, 0.78)
        .from('.hero__actions > *', { y: 16, opacity: 0, duration: 0.85, stagger: 0.1 }, 0.92)
        .from('.hero__foot', { opacity: 0, duration: 0.8 }, 1.05);




    }, rootRef);

    return () => context.revert();
  }, [introDone, reduced]);

  return (
    <section className="hero" id="hero" ref={rootRef} aria-labelledby="hero-title">
      <div className="hero__word-wrap" aria-hidden="true">
        <span className="hero__word">{hero.word}</span>
      </div>

      <div className="hero__media">
        <picture>
          <source media="(max-width: 767px)" srcSet={hero.image.mobile} />
          <img
            src={hero.image.desktop}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>

      <div className="hero__content">
        <p className="eyebrow hero__kicker">
          {hero.eyebrow}
        </p>

        <h1 className="hero__title" id="hero-title">
          <span className="line-mask">
            <span className="line-inner hero__title-top">{hero.titleTop}</span>
          </span>
          <span className="line-mask">
            <span className="line-inner hero__title-bottom">{hero.titleBottom}</span>
          </span>
        </h1>

        <p className="hero__intro">{hero.intro}</p>

        <div className="hero__actions">
          <Magnetic strength={0.22}>
            <MessengerButton variant="btn" label="Book a cut" />
          </Magnetic>
          <span className="hero__availability">
            <span className="status-dot" aria-hidden="true" />
            {hero.availability}
          </span>
        </div>
      </div>

      <div className="hero__foot" aria-hidden="true">
        <div className="marquee">
          {[0, 1].map((group) => (
            <div className="marquee__group" key={group}>
              {[0, 1].map((copy) =>
                hero.marquee.map((item) => (
                  <span className="marquee__item" key={`${group}-${copy}-${item}`}>
                    {item}
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">
        {site.firstName}, barber at {site.shop}, {site.city}, {site.province}. {hero.tagline || site.tagline}
      </span>
    </section>
  );
}

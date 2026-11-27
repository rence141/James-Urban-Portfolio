import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { about } from '../data/portfolio';
import useReducedMotion from '../hooks/useReducedMotion';

export default function About() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;

    const context = gsap.context(() => {
      gsap.from('.about__media', {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 1.3,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.about__media', start: 'top 82%' },
      });

      gsap.from('.about__content > *', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about__content', start: 'top 78%' },
      });


    }, rootRef);

    return () => context.revert();
  }, [reduced]);

  return (
    <section className="about" id="about" ref={rootRef} aria-labelledby="about-title">
      <span className="about__word" aria-hidden="true">
        PRECISION
      </span>

      <div className="about__grid">
        <figure className="about__media">
          <img
            src={about.image.src}
            alt={about.image.alt}
            width={about.image.width}
            height={about.image.height}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="about__media-caption">
            Behind the chair — {about.facts[0].value}
          </figcaption>
        </figure>

        <div className="about__content">
          <p className="eyebrow">04 — About</p>

          <h2 className="about__title" id="about-title">
            <span>
              <span className="line-mask">
                <span className="line-inner">{about.titleTop}</span>
              </span>
            </span>
            <span>
              <span className="line-mask">
                <span className="line-inner">
                  <em>{about.titleBottom}</em>
                </span>
              </span>
            </span>
          </h2>

          <p className="about__lead">{about.paragraphs[0]}</p>

          <div className="about__body">
            {about.paragraphs.slice(1).map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <blockquote className="about__quote">{about.pullQuote}</blockquote>

          <p className="about__sig">
            {about.signature}
            <span>Barber — The Urban Cut</span>
          </p>

          <div className="about__facts">
            {about.facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <span className="fact__label">{fact.label}</span>
                <span className="fact__value">{fact.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

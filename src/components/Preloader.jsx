import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import { site } from '../data/portfolio';

/**
 * Short, once-per-session opening sequence. Skipped entirely for reduced motion.
 */
export default function Preloader({ skip, onComplete }) {
  const rootRef = useRef(null);
  const fillRef = useRef(null);
  const countRef = useRef(null);
  const [hidden, setHidden] = useState(false);
  const completeRef = useRef(onComplete);
  const finishedRef = useRef(false);

  completeRef.current = onComplete;

  useLayoutEffect(() => {
    if (skip) return undefined;

    const root = rootRef.current;
    if (!root) return undefined;

    document.body.classList.add('is-locked');
    window.scrollTo(0, 0);

    const counter = { value: 0 };
    let safety = 0;
    let timeline;

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      document.body.classList.remove('is-locked');
      completeRef.current?.();
    };

    const ctx = gsap.context(() => {
      gsap.set('.preloader__monogram span > span', { yPercent: 120 });
      gsap.set(fillRef.current, { scaleX: 0 });

      timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          window.clearTimeout(safety);
          setHidden(true);
        },
      });

      timeline
        .from('.preloader__pole-wrap', { opacity: 0, y: 18, duration: 0.8, ease: 'power2.out' }, 0)
        .to('.preloader__monogram span > span', { yPercent: 0, duration: 0.9, stagger: 0.12 }, 0.15)
        .to(fillRef.current, { scaleX: 1, duration: 1.9, ease: 'power2.inOut' }, 0.1)
        .to(
          counter,
          {
            value: 100,
            duration: 1.9,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = String(Math.round(counter.value)).padStart(3, '0');
              }
            },
          },
          0.1,
        )
        .to('.preloader__center', { opacity: 0, y: -14, duration: 0.4, ease: 'power2.in' }, 2.05)
        .add(finish, 2.08)
        .to(
          root,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.95,
            ease: 'power4.inOut',
          },
          2.08,
        );

      safety = window.setTimeout(() => {
        finish();
        setHidden(true);
      }, 6000);
    }, root);

    return () => {
      window.clearTimeout(safety);
      timeline?.kill();
      ctx.revert();
      document.body.classList.remove('is-locked');
    };
  }, [skip]);

  if (skip || hidden) return null;

  return (
    <div className="preloader" ref={rootRef} role="status" aria-label="Loading the portfolio">
      <div className="preloader__grid">
        <span>
          {site.firstName} — {site.shop}
        </span>
        <span>
          {site.city}, {site.province}
        </span>
      </div>

      <div className="preloader__center">
        <div className="preloader__pole-wrap" aria-hidden="true">
          <div
            className="pole"
            style={{ '--pole-w': '3.25rem', '--pole-h': '9.5rem' }}
          >
            <span className="pole__finial" />
            <span className="pole__cap pole__cap--top" />
            <span className="pole__body">
              <span className="pole__stripes" />
              <span className="pole__glass" />
            </span>
            <span className="pole__cap pole__cap--bottom" />
          </div>
        </div>

        <div className="preloader__monogram" aria-hidden="true">
          <span>
            <span>{site.monogram[0]}</span>
          </span>
          <span>
            <span>{site.monogram[1] || '/'}</span>
          </span>
          <em>Barber</em>
        </div>
      </div>

      <div className="preloader__bottom">
        <div className="preloader__bar" aria-hidden="true">
          <span ref={fillRef} />
        </div>
        <div className="preloader__foot">
          <span>Preparing the chair</span>
          <span className="preloader__count" ref={countRef}>
            000
          </span>
        </div>
      </div>
    </div>
  );
}

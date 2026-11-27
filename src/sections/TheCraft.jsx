import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import { craft } from '../data/portfolio';
import useReducedMotion from '../hooks/useReducedMotion';
import useInView from '../hooks/useInView';
import useWebGL from '../hooks/useWebGL';
import StaticPole from '../components/StaticPole';
import CanvasBoundary from '../components/CanvasBoundary';

const Scene = lazy(() => import('../three/Scene'));

export default function TheCraft() {
  const rootRef = useRef(null);
  const [stageRef, stageVisible] = useInView({ rootMargin: '300px' });
  const [seen, setSeen] = useState(false);
  const [focusIndex, setFocusIndex] = useState(null);
  const reduced = useReducedMotion();
  const webgl = useWebGL();

  useEffect(() => {
    if (stageVisible) setSeen(true);
  }, [stageVisible]);

  const showScene = seen && webgl;

  useLayoutEffect(() => {
    if (reduced) return undefined;

    const context = gsap.context(() => {
      gsap.from('.craft__head > *', {
        y: 34,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.craft__head', start: 'top 82%' },
      });

      gsap.from('.tool-row', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.craft__tools', start: 'top 84%' },
      });

      gsap.from('.craft__detail-media', {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.craft__detail', start: 'top 80%' },
      });

    }, rootRef);

    return () => context.revert();
  }, [reduced]);

  return (
    <section className="craft" id="craft" ref={rootRef} aria-labelledby="craft-title">
      <div className="craft__head">
        <div>
          <div className="section-head__top">
            <span className="eyebrow eyebrow--plain">03 — The Craft</span>
            <span className="rule" aria-hidden="true" />
          </div>
          <h2 id="craft-title">
            <span>{craft.titleTop}</span>
            <em>{craft.titleBottom}</em>
          </h2>
        </div>
        <div className="craft__head-aside">
          <p>{craft.note}</p>
        </div>
      </div>

      <div className="craft__grid">
        <div className="craft__info">
          <p className="craft__lead">{craft.intro}</p>
          <p className="craft__note">{craft.note}</p>

          <div className="craft__tools">
            {craft.tools.map((tool, index) => (
              <button
                key={tool.index}
                type="button"
                className={`tool-row ${focusIndex === index ? 'is-active' : ''}`.trim()}
                onMouseEnter={() => setFocusIndex(index)}
                onMouseLeave={() => setFocusIndex(null)}
                onFocus={() => setFocusIndex(index)}
                onBlur={() => setFocusIndex(null)}
                onClick={() => setFocusIndex((current) => (current === index ? null : index))}
                aria-pressed={focusIndex === index}
              >
                <span className="tool-row__index">{tool.index}</span>
                <span className="tool-row__name">{tool.name}</span>
                <span className="tool-row__detail">{tool.detail}</span>
                <span className="tool-row__desc">{tool.description}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="craft__stage" ref={stageRef}>
          {showScene ? (
            <CanvasBoundary
              fallback={
                <div className="craft__stage-fallback">
                  <StaticPole style={{ '--pole-w': '4.5rem', '--pole-h': '19rem' }} />
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="craft__stage-fallback">
                    <StaticPole style={{ '--pole-w': '4.5rem', '--pole-h': '19rem' }} />
                  </div>
                }
              >
                <Scene variant="craft" active={stageVisible} focusIndex={focusIndex ?? -1} />
              </Suspense>
            </CanvasBoundary>
          ) : (
            <div className="craft__stage-fallback">
              <StaticPole style={{ '--pole-w': '4.5rem', '--pole-h': '19rem' }} />
            </div>
          )}

          <span className="craft__stage-vignette" aria-hidden="true" />
          <div className="craft__stage-label" aria-hidden="true">
            <strong>Signature</strong>
            <span>Classic barber pole</span>
          </div>
          <span className="craft__stage-foot" aria-hidden="true">
            Move cursor / scroll
          </span>
        </div>
      </div>

      <div className="craft__detail">
        <div className="craft__detail-media">
          <img
            src={craft.detailImage.src}
            alt={craft.detailImage.alt}
            width={craft.detailImage.width}
            height={craft.detailImage.height}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="craft__detail-copy">
          <div>
            <span className="eyebrow eyebrow--plain" style={{ marginBottom: '1.25rem' }}>
              Detail — 01
            </span>
            <h3>The finish is the proof.</h3>
          </div>
          <p>
            Every line is checked in the mirror before the cape comes off. Balance, weight and
            growth are considered from every angle — because a cut has to work after you leave the
            chair.
          </p>
          <span className="craft__detail-caption">Scissors, comb, patience</span>
        </div>
      </div>
    </section>
  );
}

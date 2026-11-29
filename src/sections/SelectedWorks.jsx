import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import { works } from '../data/portfolio';
import useReducedMotion from '../hooks/useReducedMotion';
import MessengerButton from '../components/MessengerButton';
import Lightbox from '../components/Lightbox';

export default function SelectedWorks() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const currentRef = useRef(null);
  const reduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState(null);

  const closeLightbox = useCallback(() => setOpenIndex(null), []);

  useLayoutEffect(() => {
    if (reduced) return undefined;

    const section = sectionRef.current;
    if (!section) return undefined;

    const context = gsap.context(() => {
      gsap.from('.work-card, .works__end', {
        clipPath: 'inset(0% 0% 100% 0%)',
        y: 48,
        opacity: 0,
        duration: 1.1,
        stagger: 0.07,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          toggleActions: 'play none none none',
        },
      });

    }, section);
    return () => context.revert();
  }, [reduced]);


  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;
    let drag = null;
    let suppressClick = false;

    const scrollCarouselBy = (delta) => {
      if (!delta) return false;
      window.scrollBy({ top: delta, behavior: 'instant' });
      return true;
    };
    const down = (event) => {
      if (event.pointerType === 'touch' || event.button !== 0) return;
      suppressClick = false;
      drag = { id: event.pointerId, x: event.clientX, startX: event.clientX, active: false };
    };
    const move = (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      if (!drag.active && Math.abs(event.clientX - drag.startX) < 6) return;
      if (!drag.active) {
        drag.active = true;
        suppressClick = true;
        viewport.setPointerCapture(event.pointerId);
        viewport.classList.add('is-dragging');
      }
      event.preventDefault();
      scrollCarouselBy(drag.x - event.clientX);
      drag.x = event.clientX;
    };
    const up = (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      drag = null;
      viewport.classList.remove('is-dragging');
      if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    };
    const click = (event) => {
      if (!suppressClick || event.detail === 0) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    };
    const wheel = (event) => {
      if (event.ctrlKey) return;
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      if (!horizontal && !event.shiftKey) return;
      const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientWidth : 1;
      if (scrollCarouselBy((horizontal ? event.deltaX : event.deltaY) * units)) event.preventDefault();
    };
    const onProgress = (event) => {
      const ratio = Math.max(0, Math.min(1, event.detail?.progress ?? 0));
      if (progressRef.current) progressRef.current.style.transform = 'scaleX(' + ratio + ')';
      if (currentRef.current) {
        currentRef.current.textContent = String(
          Math.min(works.length, Math.round(ratio * (works.length - 1)) + 1),
        ).padStart(2, '0');
      }
    };
    viewport.addEventListener('horizontalprogress', onProgress);
    const preventImageDrag = (event) => event.preventDefault();
    viewport.addEventListener('pointerdown', down);
    viewport.addEventListener('pointermove', move);
    viewport.addEventListener('pointerup', up);
    viewport.addEventListener('pointercancel', up);
    viewport.addEventListener('lostpointercapture', up);
    viewport.addEventListener('click', click, true);
    viewport.addEventListener('wheel', wheel, { passive: false });
    viewport.addEventListener('dragstart', preventImageDrag);
    return () => {
      viewport.classList.remove('is-dragging');
      viewport.removeEventListener('pointerdown', down);
      viewport.removeEventListener('pointermove', move);
      viewport.removeEventListener('pointerup', up);
      viewport.removeEventListener('pointercancel', up);
      viewport.removeEventListener('lostpointercapture', up);
      viewport.removeEventListener('click', click, true);
      viewport.removeEventListener('wheel', wheel);
      viewport.removeEventListener('horizontalprogress', onProgress);
      viewport.removeEventListener('dragstart', preventImageDrag);
    };
  }, []);

  return (
    <section className="works" id="works" ref={sectionRef} aria-labelledby="works-title">
      <div className="works__pin" ref={pinRef}>
        <div className="works__head">
          <div>
            <div className="section-head__top">
              <span className="eyebrow eyebrow--plain">02 — Selected Works</span>
              <span className="rule" aria-hidden="true" />
            </div>
            <h2 className="works__title" id="works-title">
              <span>
                SELECTED <em>WORKS.</em>
              </span>
            </h2>
          </div>

          <div className="works__aside">
            <p>
              Fades, texture and classic shapes. Every photograph is a finished cut — no filters,
              no shortcuts.
            </p>
            <span className="mono">Five selected entries / 2026</span>
          </div>
        </div>

        <div className="works__viewport" data-horizontal-viewport ref={viewportRef} tabIndex={0} role="region" aria-label="Haircut gallery. Scroll or drag horizontally to browse." onKeyDown={(event) => {
          if (event.target !== event.currentTarget || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
          event.preventDefault();
          const delta = (event.key === 'ArrowRight' ? 1 : -1) * event.currentTarget.clientWidth * 0.65;
          window.scrollBy({ top: delta, behavior: 'instant' });
        }}>
          <div className="works__track" data-horizontal-track ref={trackRef}>
            {works.map((work, index) => (
              <article
                className={`work-card work-card--${work.size}`}
                key={work.id}
              >
                <button
                  type="button"
                  className="work__media"
                  style={{ '--ar': work.width / work.height, '--crop-zoom': work.cropZoom || 1, '--crop-left': work.cropLeft || '50%', '--crop-top': work.cropTop || '50%' }}
                  onClick={() => setOpenIndex(index)}
                  aria-label={`View ${work.title} — ${work.category} in full screen`}
                  data-cursor="view"
                  data-cursor-label="View"
                >
                  <img
                    src={work.image}
                    alt={work.alt}
                    width={work.width}
                    height={work.height}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <span className="work__tag" aria-hidden="true">
                    {work.id}
                  </span>
                  <span className="work__house" aria-hidden="true">
                    The Urban Cut
                  </span>
                  <span className="work__view" aria-hidden="true">
                    View
                  </span>
                </button>

                <div className="work__meta">
                  <div className="work__name">
                    <span className="work__num">{work.id}</span>
                    <h3>{work.title}</h3>
                  </div>
                  <span className="work__cat">{work.category}</span>
                </div>
              </article>
            ))}

            <div className="works__end">
              <span className="mono">The full archive</span>
              <p>More work lives in the chair.</p>
              <MessengerButton variant="text" label="Request the full portfolio" />
            </div>
          </div>
        </div>

        <div className="works__swipe" aria-hidden="true">
          Swipe to browse <span>→</span>
        </div>

        <div className="works__progress" aria-hidden="true">
          <span className="works__progress-current" ref={currentRef}>
            01
          </span>
          <span>/ {String(works.length).padStart(2, '0')}</span>
          <span className="works__progress-bar">
            <span className="works__progress-fill" ref={progressRef} />
          </span>
          <span>Scroll to browse</span>
        </div>
      </div>

      {openIndex !== null ? (
        <Lightbox
          items={works}
          index={openIndex}
          onClose={closeLightbox}
          onNavigate={setOpenIndex}
        />
      ) : null}
    </section>
  );
}

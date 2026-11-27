import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import useReducedMotion from '../hooks/useReducedMotion';
import useMediaQuery from '../hooks/useMediaQuery';

/**
 * Desktop-only cursor. Purely additive: keyboard and touch users lose nothing.
 */
export default function CustomCursor() {
  const finePointer = useMediaQuery('(pointer: fine)');
  const reduced = useReducedMotion();
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const rootRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useLayoutEffect(() => {
    if (!finePointer || reduced) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const root = rootRef.current;
    if (!dot || !ring || !root) return undefined;

    document.body.classList.add('has-cursor');
    setVisible(true);

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' });

    const onMove = (event) => {
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    };

    const onOver = (event) => {
      const target = event.target instanceof Element ? event.target.closest('[data-cursor], a, button') : null;
      root.classList.remove('is-view', 'is-link');
      if (!target) return;

      const mode = target.getAttribute('data-cursor');
      if (mode === 'view') {
        root.classList.add('is-view');
        if (labelRef.current) {
          labelRef.current.textContent = target.getAttribute('data-cursor-label') || 'View';
        }
        return;
      }

      if (target.matches('a, button') && !target.hasAttribute('disabled')) {
        root.classList.add('is-link');
      }
    };

    const onOut = (event) => {
      const target = event.target instanceof Element ? event.target.closest('[data-cursor], a, button') : null;
      if (!target) return;
      if (event.relatedTarget instanceof Node && target.contains(event.relatedTarget)) return;
      root.classList.remove('is-view', 'is-link');
    };

    const onLeave = () => gsap.to(root, { opacity: 0, duration: 0.2 });
    const onEnter = () => gsap.to(root, { opacity: 1, duration: 0.2 });

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointerout', onOut);
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.documentElement.addEventListener('pointerenter', onEnter);

    return () => {
      document.body.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.removeEventListener('pointerenter', onEnter);
      gsap.killTweensOf([dot, ring, root]);
    };
  }, [finePointer, reduced]);

  if (!finePointer || reduced || !visible) return null;

  return (
    <div className="cursor" ref={rootRef} aria-hidden="true">
      <span className="cursor__dot" ref={dotRef} />
      <span className="cursor__ring" ref={ringRef}>
        <span className="cursor__label" ref={labelRef}>
          View
        </span>
      </span>
    </div>
  );
}

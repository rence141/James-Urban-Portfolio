import { useRef } from 'react';
import { gsap } from '../lib/gsap';
import useReducedMotion from '../hooks/useReducedMotion';

/**
 * Desktop-only magnetic pull. Touch pointers and reduced-motion users get a
 * completely static control.
 */
export default function Magnetic({ children, strength = 0.28, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const handleMove = (event) => {
    if (reduced || event.pointerType === 'touch') return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength;
    gsap.to(node, { x, y, duration: 0.55, ease: 'power3.out', overwrite: 'auto' });
  };

  const handleLeave = () => {
    if (reduced || !ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.9,
      ease: 'elastic.out(1, 0.45)',
      overwrite: 'auto',
    });
  };

  return (
    <span
      ref={ref}
      className={`magnetic ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </span>
  );
}

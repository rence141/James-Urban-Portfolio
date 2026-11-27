import { useEffect, useState } from 'react';

/**
 * Tracks which section currently owns the viewport. Uses scroll position rather
 * than IntersectionObserver so it stays accurate inside pinned sections.
 */
export default function useScrollSpy(ids, offset = 0.42) {
  const [activeId, setActiveId] = useState(ids[0] ?? null);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      // While section transitions are staged, the stacked-on-top frame owns the viewport.
      const staged = document.querySelector('.section-frame.is-current > section[id]');
      if (staged && ids.includes(staged.id)) {
        setActiveId((prev) => (prev === staged.id ? prev : staged.id));
        return;
      }

      const line = window.innerHeight * offset;
      let current = ids[0] ?? null;

      for (const id of ids) {
        const node = document.getElementById(id);
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        if (rect.top <= line) current = id;
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('sectionchange', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('sectionchange', onScroll);
    };
  }, [ids, offset]);

  return activeId;
}

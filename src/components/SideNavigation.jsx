import { useLayoutEffect, useRef } from 'react';
import { sections } from '../data/portfolio';
import { scrollToSection } from '../lib/scroll';

export default function SideNavigation({ activeId }) {
  const listRef = useRef(null);
  const markerRef = useRef(null);
  const itemRefs = useRef([]);
  const activeIndex = sections.findIndex((section) => section.id === activeId);

  useLayoutEffect(() => {
    const positionMarker = () => {
      const list = listRef.current;
      const marker = markerRef.current;
      const item = itemRefs.current[activeIndex];
      if (!list || !marker) return;

      if (!item || activeIndex < 0) {
        marker.style.opacity = '0';
        return;
      }

      marker.style.opacity = '1';
      marker.style.top = `${item.offsetTop + item.offsetHeight / 2}px`;
    };

    positionMarker();
    const frame = window.requestAnimationFrame(positionMarker);
    window.addEventListener('resize', positionMarker);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', positionMarker);
    };
  }, [activeIndex]);

  return (
    <nav className="side-nav" aria-label="Section navigation">
      <span className="side-nav__label" aria-hidden="true">
        Index
      </span>
      <div className="side-nav__list" ref={listRef}>
        <span className="side-nav__line" aria-hidden="true" />
        <span className="side-nav__marker" ref={markerRef} aria-hidden="true" />
        {sections.map((section, index) => (
          <a
            key={section.id}
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            href={`#${section.id}`}
            className={`side-item ${activeId === section.id ? 'is-active' : ''}`.trim()}
            aria-label={`${section.index} — ${section.label}`}
            aria-current={activeId === section.id ? 'true' : undefined}
            onClick={(event) => {
              event.preventDefault();
              scrollToSection(section.id);
            }}
          >
            <span className="side-item__num">{section.index}</span>
            <span className="side-item__label">{section.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}

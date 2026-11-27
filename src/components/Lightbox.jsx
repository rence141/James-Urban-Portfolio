import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({ items, index, onClose, onNavigate }) {
  const overlayRef = useRef(null);
  const closeRef = useRef(null);
  const returnFocusRef = useRef(null);
  const item = items[index];
  const count = items.length;

  useEffect(() => {
    returnFocusRef.current = document.activeElement;
    document.body.classList.add('is-locked');
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate((index + 1) % count);
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate((index - 1 + count) % count);
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = overlayRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('is-locked');
      if (returnFocusRef.current instanceof HTMLElement) {
        returnFocusRef.current.focus({ preventScroll: true });
      }
    };
  }, [count, index, onClose, onNavigate]);

  if (!item) return null;

  return createPortal(
    <div
      className="lightbox"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — full screen preview`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox__top">
        <span>
          Selected Work — {item.category}
        </span>
        <button type="button" className="lightbox__close" ref={closeRef} onClick={onClose}>
          Close <X size={15} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <div className="lightbox__stage">
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={() => onNavigate((index - 1 + count) % count)}
          aria-label="Previous work"
        >
          <ChevronLeft size={18} strokeWidth={1.4} aria-hidden="true" />
        </button>

        <figure className="lightbox__figure">
          <img
            key={item.image}
            className="lightbox__image"
            src={item.image}
            alt={item.alt}
            width={item.width}
            height={item.height}
            decoding="async"
          />
          <figcaption className="lightbox__caption">
            <span>{item.id}</span>
            <strong>{item.title}</strong>
            <span>{item.category}</span>
          </figcaption>
        </figure>

        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          onClick={() => onNavigate((index + 1) % count)}
          aria-label="Next work"
        >
          <ChevronRight size={18} strokeWidth={1.4} aria-hidden="true" />
        </button>
      </div>

      <div className="lightbox__bottom">
        <span>
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} — Use arrow keys to
          browse
        </span>
      </div>
    </div>,
    document.body,
  );
}

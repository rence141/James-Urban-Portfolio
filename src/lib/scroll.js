import { getSectionScrollTop } from './sectionTransition';

/**
 * Scroll to a section's fully revealed position. With transitions enabled the target is
 * the end of that section's pinned transition, so the overlay plays through on the way.
 */
export function scrollToSection(id, options = {}) {
  const node = document.getElementById(id);
  if (!node) return;

  const behavior = options.behavior || 'auto';
  const target = getSectionScrollTop(id);
  const top = target ?? node.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior });

  if (typeof history !== 'undefined') {
    history.replaceState(null, '', `#${id}`);
  }
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'auto' });
  if (typeof history !== 'undefined') {
    history.replaceState(null, '', window.location.pathname);
  }
}

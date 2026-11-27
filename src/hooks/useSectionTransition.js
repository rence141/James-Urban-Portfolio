import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { addPanelCycle, PANEL_IDLE, SECTION_SWAP, setSectionTargets } from '../lib/sectionTransition';

const TRANSITION_CLASS = 'is-section-transitioning';
const CURRENT_CLASS = 'is-current';
const STAGED_CLASS = 'section-viewport--staged';

/**
 * Scroll-driven section transition controller.
 *
 * Pins a single 100svh viewport container (`pin: true`, `scrub: true`) for the full
 * page scroll distance. Every `.section-frame` is positioned absolutely inside that
 * pinned container:
 * - While scrolling within a section taller than the viewport, only that section
 *   translates vertically 1:1 with scroll.
 * - During every section-to-section transition (2.2x viewport height of scroll),
 *   neither the outgoing nor the incoming section moves at all. The fixed root-level
 *   overlay scrubs through black (0-20%) -> white (20-40%) -> full white (40-45%) ->
 *   final black (45-60%) -> hidden section swap (60-70%) -> final black exit (70-100%).
 */
export default function useSectionTransition(sectionIds, enabled, panelsRef, viewportRef) {
  useLayoutEffect(() => {
    if (!enabled) return undefined;
    const viewport = viewportRef.current;
    const panels = panelsRef.current.filter(Boolean);
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!viewport || panels.length !== 3 || sections.length < 2) return undefined;

    const frames = sections.map((section) => section.closest('.section-frame'));
    if (frames.some((frame) => !frame)) return undefined;

    const root = document.documentElement;
    let master = null;
    let trigger = null;
    let cycles = [];
    let currentIndex = -1;
    let rebuildTimer = 0;
    let disposed = false;

    const setCurrent = (index) => {
      if (index === currentIndex) return;
      currentIndex = index;
      frames.forEach((frame, i) => frame.classList.toggle(CURRENT_CLASS, i === index));
      window.dispatchEvent(new CustomEvent('sectionchange', { detail: { id: sections[index].id } }));
    };

    const syncState = () => {
      if (!master) return;
      const time = master.time();
      let index = 0;
      for (let i = 0; i < cycles.length; i += 1) {
        const cycle = cycles[i];
        if (time >= cycle.start + (cycle.end - cycle.start) * SECTION_SWAP) {
          index = i + 1;
        }
      }
      setCurrent(index);
      const transitioning = cycles.some((cycle) => time > cycle.start && time < cycle.end);
      root.classList.toggle(TRANSITION_CLASS, transitioning);
    };

    const build = (preserveScroll = false) => {
      if (disposed) return;
      const savedRatio = preserveScroll && trigger && trigger.end > trigger.start
        ? (window.scrollY - trigger.start) / (trigger.end - trigger.start)
        : null;

      trigger?.kill(true);
      master?.kill();
      trigger = null;
      master = null;

      viewport.classList.add(STAGED_CLASS);
      gsap.set(frames, { y: 0 });
      gsap.set(panels, PANEL_IDLE);

      const vh = Math.max(1, viewport.clientHeight || window.innerHeight);
      const isMobile = window.innerWidth < 768;
      // Shorter transition & carousel travel on mobile so one thumb swipe glides cleanly through each wipe.
      const transitionDistance = Math.round(vh * (isMobile ? 0.55 : 1.35));
      const targets = [];
      cycles = [];

      master = gsap.timeline({ paused: true, onUpdate: syncState });

      let cursor = 0;
      frames.forEach((frame, index) => {
        targets.push([sections[index].id, cursor]);

        // Horizontal carousel sections scrub sideways until the end before transitioning vertically.
        const hViewport = frame.querySelector('[data-horizontal-viewport]');
        const hTrack = frame.querySelector('[data-horizontal-track]');
        if (hViewport && hTrack) {
          gsap.set(hTrack, { x: 0 });
          hViewport.scrollLeft = 0;
          const horizontalScroll = Math.max(0, Math.ceil(hTrack.scrollWidth - hViewport.clientWidth));
          const horizontalDuration = isMobile ? Math.round(horizontalScroll * 0.6) : horizontalScroll;
          if (horizontalScroll > 0) {
            master.fromTo(
              hTrack,
              { x: 0 },
              {
                x: -horizontalScroll,
                duration: horizontalDuration,
                ease: 'none',
                immediateRender: false,
                onUpdate() {
                  hViewport.dispatchEvent(new CustomEvent('horizontalprogress', { detail: { progress: this.progress() } }));
                },
              },
              cursor,
            );
            cursor += horizontalDuration;
          }
        }

        const internalScroll = Math.max(0, Math.ceil(frame.offsetHeight - vh));
        if (internalScroll > 0) {
          master.fromTo(
            frame,
            { y: 0 },
            { y: -internalScroll, duration: internalScroll, ease: 'none', immediateRender: false },
            cursor,
          );
          cursor += internalScroll;
        }

        if (index < frames.length - 1) {
          const start = cursor;
          const end = start + transitionDistance;
          addPanelCycle(master, panels, start, transitionDistance);
          cycles.push({ start, end });
          cursor = end;
        }
      });

      const totalDistance = Math.max(1, cursor);
      // Ensure the timeline spans the exact total scroll distance even if the last section has no internal scroll.
      master.to({ value: 0 }, { value: 1, duration: totalDistance, ease: 'none' }, 0);

      setSectionTargets(targets);

      trigger = ScrollTrigger.create({
        trigger: viewport,
        start: 'top top',
        end: () => `+=${totalDistance}`,
        pin: true,
        pinSpacing: true,
        scrub: isMobile ? 0.35 : 0.75,
        animation: master,
        invalidateOnRefresh: true,
      });

      if (savedRatio !== null) {
        const nextY = Math.round(Math.max(0, Math.min(1, savedRatio)) * totalDistance);
        window.scrollTo({ top: nextY, behavior: 'instant' });
      }

      master.time(Math.max(0, Math.min(window.scrollY, totalDistance)), false);
      syncState();
    };

    build(false);

    // Deep-link hash navigation lands on the fully revealed section.
    const hashId = window.location.hash.slice(1);
    const hashIndex = sections.findIndex((section) => section.id === hashId);
    if (hashIndex > 0 && cycles[hashIndex - 1]) {
      window.scrollTo({ top: cycles[hashIndex - 1].end, behavior: 'instant' });
    }

    const queueRebuild = () => {
      window.clearTimeout(rebuildTimer);
      rebuildTimer = window.setTimeout(() => build(true), 120);
    };

    const heights = frames.map((frame) => frame.offsetHeight);
    const observer = new ResizeObserver(() => {
      let changed = false;
      frames.forEach((frame, index) => {
        const height = frame.offsetHeight;
        if (Math.abs(height - heights[index]) > 1) {
          heights[index] = height;
          changed = true;
        }
      });
      if (changed) queueRebuild();
    });
    frames.forEach((frame) => observer.observe(frame));

    const onResize = () => queueRebuild();
    window.addEventListener('resize', onResize);
    document.fonts?.ready.then(() => { if (!disposed) queueRebuild(); });

    return () => {
      disposed = true;
      window.clearTimeout(rebuildTimer);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      trigger?.kill(true);
      master?.kill();
      root.classList.remove(TRANSITION_CLASS);
      viewport.classList.remove(STAGED_CLASS);
      frames.forEach((frame) => {
        frame.classList.remove(CURRENT_CLASS);
        gsap.set(frame, { clearProps: 'transform' });
        const hTrack = frame.querySelector('[data-horizontal-track]');
        if (hTrack) gsap.set(hTrack, { clearProps: 'transform' });
      });
      setSectionTargets([]);
      gsap.set(panels, PANEL_IDLE);
      ScrollTrigger.refresh();
    };
  }, [sectionIds, enabled, panelsRef, viewportRef]);
}

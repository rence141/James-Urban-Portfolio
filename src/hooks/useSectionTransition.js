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
    let ranges = [];
    let currentIndex = -1;
    let rebuildTimer = 0;
    let disposed = false;
    let mobileTween = null;
    let mobileLockUntil = 0;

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
      // Balanced mobile transition travel: shorter than desktop without feeling rushed.
      const transitionDistance = Math.round(vh * (isMobile ? 0.9 : 1.35));
      const targets = [];
      cycles = [];
      ranges = [];

      master = gsap.timeline({ paused: true, onUpdate: syncState });

      let cursor = 0;
      frames.forEach((frame, index) => {
        const sectionStart = cursor;
        targets.push([sections[index].id, sectionStart]);

        // Horizontal carousel sections scrub sideways 1:1 until the end before transitioning vertically.
        const hViewport = frame.querySelector('[data-horizontal-viewport]');
        const hTrack = frame.querySelector('[data-horizontal-track]');
        if (hViewport && hTrack) {
          gsap.set(hTrack, { x: 0 });
          hViewport.scrollLeft = 0;
          const horizontalScroll = Math.max(0, Math.ceil(hTrack.scrollWidth - hViewport.clientWidth));
          if (horizontalScroll > 0) {
            master.fromTo(
              hTrack,
              { x: 0 },
              {
                x: -horizontalScroll,
                duration: horizontalScroll,
                ease: 'none',
                immediateRender: false,
                onUpdate() {
                  hViewport.dispatchEvent(new CustomEvent('horizontalprogress', { detail: { progress: this.progress() } }));
                },
              },
              cursor,
            );
            cursor += horizontalScroll;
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

        ranges.push({ start: sectionStart, end: cursor });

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
        scrub: isMobile ? 0.6 : 0.75,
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

    // Mobile-only per-section touch controller: prevents a long flick from blowing past
    // multiple sections. Scrolling stays clamped inside the current section, and a
    // deliberate swipe at the boundary steps cleanly to the adjacent section.
    let touchState = null;
    const stepMobileTo = (targetY, duration = 0.78) => {
      mobileTween?.kill();
      const proxy = { y: window.scrollY };
      mobileLockUntil = performance.now() + duration * 1000 + 80;
      mobileTween = gsap.to(proxy, {
        y: targetY,
        duration,
        ease: 'power2.inOut',
        onUpdate: () => window.scrollTo({ top: proxy.y, behavior: 'instant' }),
        onComplete: () => { mobileTween = null; },
      });
    };

    const onTouchStart = (event) => {
      if (window.innerWidth >= 768 || event.touches.length !== 1) return;
      if (document.body.classList.contains('is-locked') || event.target?.closest?.('[role="dialog"]')) return;
      if (performance.now() < mobileLockUntil) return;
      const idx = Math.max(0, Math.min(ranges.length - 1, currentIndex));
      const range = ranges[idx];
      if (!range) return;
      const y = window.scrollY;
      touchState = {
        startX: event.touches[0].clientX,
        startY: event.touches[0].clientY,
        lastY: event.touches[0].clientY,
        scrollStart: y,
        idx,
        range,
        atStart: y <= range.start + 14,
        atEnd: y >= range.end - 14,
        lockedAxis: null,
        triggered: false,
      };
    };

    const onTouchMove = (event) => {
      if (!touchState || window.innerWidth >= 768 || event.touches.length !== 1) return;
      if (performance.now() < mobileLockUntil) {
        if (event.cancelable) event.preventDefault();
        return;
      }
      const t = event.touches[0];
      const totalDx = touchState.startX - t.clientX;
      const totalDy = touchState.startY - t.clientY;
      if (!touchState.lockedAxis) {
        if (Math.abs(totalDx) < 8 && Math.abs(totalDy) < 8) return;
        touchState.lockedAxis = Math.abs(totalDy) >= Math.abs(totalDx) ? 'y' : 'x';
      }
      if (touchState.lockedAxis !== 'y') return;
      if (event.cancelable) event.preventDefault();
      if (touchState.triggered) return;

      const deltaY = touchState.lastY - t.clientY;
      touchState.lastY = t.clientY;

      const { range, idx } = touchState;
      // If the user started at a section boundary and swiped deliberately past it, step one section.
      if (totalDy > 42 && touchState.atEnd && idx < ranges.length - 1) {
        touchState.triggered = true;
        stepMobileTo(ranges[idx + 1].start);
        return;
      }
      if (totalDy < -42 && touchState.atStart && idx > 0) {
        touchState.triggered = true;
        stepMobileTo(ranges[idx - 1].end);
        return;
      }

      // Otherwise scroll smoothly within the current section, speed-capped and clamped to its boundaries.
      if (range.end > range.start) {
        const cappedDelta = Math.sign(deltaY) * Math.min(Math.abs(deltaY), 48);
        const nextY = Math.max(range.start, Math.min(range.end, window.scrollY + cappedDelta));
        window.scrollTo({ top: nextY, behavior: 'instant' });
      }
    };

    const onTouchEnd = () => {
      touchState = null;
    };

    // Also limit sudden wheel/trackpad bursts at mobile viewports (< 768px).
    let mobileWheelAccum = 0;
    let lastMobileWheel = 0;
    const onMobileWheel = (event) => {
      if (window.innerWidth >= 768 || event.ctrlKey || event.shiftKey) return;
      if (document.body.classList.contains('is-locked') || event.target?.closest?.('[role="dialog"]')) return;
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      event.preventDefault();

      const now = performance.now();
      if (now < mobileLockUntil) return;

      const idx = Math.max(0, Math.min(ranges.length - 1, currentIndex));
      const range = ranges[idx];
      if (!range) return;

      const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      const rawDelta = event.deltaY * units;
      // Cap sudden wheel spikes to a controlled speed.
      const cappedDelta = Math.sign(rawDelta) * Math.min(Math.abs(rawDelta), 56);
      const y = window.scrollY;

      if (now - lastMobileWheel > 260) mobileWheelAccum = 0;
      lastMobileWheel = now;

      if (cappedDelta > 0 && y >= range.end - 10 && idx < ranges.length - 1) {
        mobileWheelAccum += cappedDelta;
        if (mobileWheelAccum >= 48) {
          mobileWheelAccum = 0;
          stepMobileTo(ranges[idx + 1].start);
        }
        return;
      }

      if (cappedDelta < 0 && y <= range.start + 10 && idx > 0) {
        mobileWheelAccum += cappedDelta;
        if (mobileWheelAccum <= -48) {
          mobileWheelAccum = 0;
          stepMobileTo(ranges[idx - 1].end);
        }
        return;
      }

      mobileWheelAccum = 0;
      if (range.end > range.start) {
        const nextY = Math.max(range.start, Math.min(range.end, y + cappedDelta));
        window.scrollTo({ top: nextY, behavior: 'instant' });
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    window.addEventListener('wheel', onMobileWheel, { passive: false });

    return () => {
      disposed = true;
      window.clearTimeout(rebuildTimer);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('wheel', onMobileWheel);
      mobileTween?.kill();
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

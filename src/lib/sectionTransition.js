// Normalized timing shared by every section transition (fractions of one pinned cycle).
export const PHASE = {
  firstEnd: 0.2, // 0–20%   only the first black panel slides upward
  firstSettle: 0.45, // first black keeps gliding while white overtakes it mid-screen
  whiteEnd: 0.4, // 20–40%  white panel follows and overtakes the first black panel
  holdEnd: 0.45, // 40–45%  full white coverage
  finalEnd: 0.6, // 45–60%  final black panel overtakes the white panel
  exitStart: 0.7, // 70–100% final black panel exits upward
};

// 60–70% is fully covered by the final black panel; the sections swap in the middle of it.
export const SECTION_SWAP = 0.65;

// Idle state: every panel parked below the viewport and not painted.
export const PANEL_IDLE = { y: 0, yPercent: 100, visibility: 'hidden' };

/**
 * Adds one seamless black → white → black wave to a scrubbed timeline.
 * Panels only ever translate vertically (no opacity, no curves).
 * The first black panel stays in motion past 20% so the faster white panel
 * visibly overtakes its leading edge mid-screen instead of sliding over a static wall.
 */
export function addPanelCycle(timeline, panels, start, distance) {
  const [first, white, final] = panels;
  const at = (progress) => start + progress * distance;
  const span = (from, to) => (to - from) * distance;

  timeline
    .set(panels, { y: 0, yPercent: 100, visibility: 'visible' }, start)
    .fromTo(
      first,
      { yPercent: 100 },
      { yPercent: 0, duration: span(0, PHASE.firstSettle), ease: 'power1.out', immediateRender: false },
      start,
    )
    .fromTo(
      white,
      { yPercent: 100 },
      { yPercent: 0, duration: span(PHASE.firstEnd, PHASE.whiteEnd), ease: 'power2.inOut', immediateRender: false },
      at(PHASE.firstEnd),
    )
    .fromTo(
      final,
      { yPercent: 100 },
      { yPercent: 0, duration: span(PHASE.holdEnd, PHASE.finalEnd), ease: 'power2.inOut', immediateRender: false },
      at(PHASE.holdEnd),
    )
    // Lower layers are fully hidden behind the final black panel from here on.
    .set([first, white], { visibility: 'hidden' }, at(PHASE.finalEnd))
    .fromTo(
      final,
      { yPercent: 0 },
      { yPercent: -100, duration: span(PHASE.exitStart, 1), ease: 'power2.inOut', immediateRender: false },
      at(PHASE.exitStart),
    )
    .set(panels, PANEL_IDLE, start + distance);
  return timeline;
}

// Scroll positions at which each section is fully revealed (used by in-page navigation).
const sectionTargets = new Map();

export function setSectionTargets(entries) {
  sectionTargets.clear();
  entries.forEach(([id, top]) => sectionTargets.set(id, top));
}

export function getSectionScrollTop(id) {
  return sectionTargets.has(id) ? sectionTargets.get(id) : null;
}

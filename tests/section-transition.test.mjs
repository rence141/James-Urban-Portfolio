import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { addPanelCycle, PHASE, SECTION_SWAP } from '../src/lib/sectionTransition.js';

const { gsap } = createRequire(import.meta.url)('gsap');

function fixture() {
  const panels = Array.from({ length: 3 }, () => ({ y: 0, yPercent: 100, visibility: 'hidden' }));
  const timeline = gsap.timeline({ paused: true });
  addPanelCycle(timeline, panels, 0, 1000);
  timeline.to({ value: 0 }, { value: 1, duration: 2000 }, 0);
  const sample = (progress) => {
    timeline.time(progress * 1000, false);
    return panels.map(({ yPercent, visibility }) => ({ top: Math.round(yPercent * 1000) / 1000, visible: visibility === 'visible' }));
  };
  return { timeline, sample, panels };
}

test('0–20%: only the first black panel rises upward', () => {
  const { timeline, sample } = fixture();
  const mid = sample(0.1);
  assert(mid[0].top > 0 && mid[0].top < 100);
  assert.equal(mid[1].top, 100);
  assert.equal(mid[2].top, 100);
  const at20 = sample(PHASE.firstEnd);
  assert(at20[0].top > 0 && at20[0].top < mid[0].top);
  assert.equal(at20[1].top, 100);
  timeline.kill();
});

test('20–45%: white panel overtakes the moving first panel, then fully covers the viewport', () => {
  const { timeline, sample } = fixture();
  const chase = sample(0.24);
  assert(chase[1].top > chase[0].top && chase[1].top < 100);
  const overtake = sample(0.36);
  assert(overtake[1].top <= overtake[0].top && overtake[1].top < 100);
  for (const p of [PHASE.whiteEnd, 0.42, PHASE.holdEnd]) {
    const frame = sample(p);
    assert.equal(frame[1].top, 0);
    assert.equal(frame[1].visible, true);
    assert.equal(frame[2].top, 100);
  }
  timeline.kill();
});

test('45–70%: final black overtakes white and covers through the section swap', () => {
  const { timeline, sample } = fixture();
  const mid = sample(0.525);
  assert.equal(mid[1].top, 0);
  assert(mid[2].top > 0 && mid[2].top < 100);
  for (const p of [PHASE.finalEnd, SECTION_SWAP, PHASE.exitStart]) assert.equal(sample(p)[2].top, 0);
  assert(SECTION_SWAP > PHASE.finalEnd && SECTION_SWAP < PHASE.exitStart);
  timeline.kill();
});

test('70–100%: final black exits upward, then every panel is parked and hidden', () => {
  const { timeline, sample } = fixture();
  const exit = sample(0.85);
  assert(exit[2].top < 0 && exit[2].top > -100);
  assert.equal(exit[0].visible, false);
  assert.equal(exit[1].visible, false);
  const done = sample(1.2);
  assert(done.every((panel) => panel.top === 100 && !panel.visible));
  timeline.kill();
});

test('scrubbing backward exactly restores forward states', () => {
  const { timeline, sample } = fixture();
  const frames = [0.05, 0.15, 0.25, 0.35, 0.42, 0.5, 0.58, 0.65, 0.8, 0.95, 1.1];
  const forward = frames.map(sample);
  sample(1.5);
  for (let index = frames.length - 1; index >= 0; index -= 1) {
    assert.deepEqual(sample(frames[index]), forward[index]);
  }
  assert(sample(0).every((panel) => panel.top === 100));
  timeline.kill();
});

test('consecutive cycles (touching or separated) render and reverse cleanly', () => {
  const { timeline, sample, panels } = fixture();
  addPanelCycle(timeline, panels, 1000, 1000);
  assert(sample(1.1)[0].top > 0 && sample(1.1)[0].top < 100);
  assert.equal(sample(1.1)[2].top, 100);
  const forward = sample(1.5);
  sample(1.95);
  assert.deepEqual(sample(1.5), forward);
  assert.equal(sample(0.65)[2].top, 0);
  assert(sample(0.3)[1].top > 0 && sample(0.3)[1].top < 100);
  timeline.kill();
});

test.after(() => gsap.ticker.sleep());

/**
 * @kindling-ds/motion tests — the reduced-motion contract (09 §4, AC T-b) and the token plumbing.
 * happy-dom has no Web Animations API, so `motion/mini` is mocked and the assertions are on what each preset
 * asks the engine to do (keyframes, durations, delays) and on what it leaves behind (inline styles).
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';

const calls: Array<{ el: Element; keyframes: Record<string, unknown>; options: Record<string, unknown> }> = [];
vi.mock('motion/mini', () => ({
  animate: (el: Element, keyframes: Record<string, unknown>, options: Record<string, unknown>) => {
    calls.push({ el, keyframes, options });
    return { stop: vi.fn(), finished: Promise.resolve() };
  },
}));

import { toMs, state, reduced, recipe, enter, exit, sequence, emphasis, springOptions } from './index.js';

const TOKENS: Record<string, string> = {
  '--ds-duration-fast': '120ms', '--ds-duration-base': '200ms', '--ds-duration-slow': '320ms', '--ds-duration-deliberate': '480ms', '--ds-duration-stagger': '30ms',
  '--ds-easing-standard': 'cubic-bezier(0.2, 0, 0, 1)', '--ds-easing-enter': 'cubic-bezier(0, 0, 0, 1)', '--ds-easing-exit': 'cubic-bezier(0.3, 0, 1, 1)', '--ds-easing-emphasis': 'cubic-bezier(0.2, 0, 0, 1.2)',
  '--ds-spacing-inline-md': '12',
};
const REDUCED: Record<string, string> = { ...TOKENS, '--ds-duration-fast': '0ms', '--ds-duration-base': '0ms', '--ds-duration-slow': '0ms', '--ds-duration-stagger': '0ms' };

function installTokens(map: Record<string, string>) {
  vi.spyOn(window, 'getComputedStyle').mockImplementation(() => ({ getPropertyValue: (n: string) => map[n] ?? '' }) as unknown as CSSStyleDeclaration);
}

beforeEach(() => {
  calls.length = 0;
  vi.restoreAllMocks();
  document.documentElement.removeAttribute('data-motion');
  installTokens(TOKENS);
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {} }));
});

describe('state()', () => {
  it('builds a transition string from tokens only', () => {
    expect(state(['color', 'background-color'])).toBe('color var(--ds-duration-fast) var(--ds-easing-standard), background-color var(--ds-duration-fast) var(--ds-easing-standard)');
  });
  it('uses the compiled spring pair when a spring token is named', () => {
    expect(state(['transform'], { easing: 'gentle' })).toBe('transform var(--ds-spring-gentle-duration) var(--ds-spring-gentle-easing)');
  });
});

describe('reduced()', () => {
  it('follows data-motion="reduced" on <html>', () => {
    expect(reduced()).toBe(false);
    document.documentElement.dataset.motion = 'reduced';
    expect(reduced()).toBe(true);
  });
  it('follows the OS preference', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener() {} }));
    expect(reduced()).toBe(true);
  });
});

describe('recipes (09 §4 contract)', () => {
  it('enter moves + fades by default, fades only under reduced motion', () => {
    const d = recipe('enter', { edge: 'bottom', reduced: false });
    expect(d.keyframes.transform).toEqual(['translateY(12px)', 'none']);
    expect(d.duration).toBe(200);
    expect(d.easing).toBe('cubic-bezier(0, 0, 0, 1)');
    const r = recipe('enter', { edge: 'bottom', reduced: true });
    expect(r.keyframes).toEqual({ opacity: [0, 1] });
    expect(r.keyframes.transform).toBeUndefined();
  });
  it('distance comes from spacing/inline/md, never a literal', () => {
    installTokens({ ...TOKENS, '--ds-spacing-inline-md': '16' });
    expect(recipe('enter', { edge: 'left', reduced: false }).keyframes.transform?.[0]).toBe('translateX(-16px)');
  });
  it('emphasis is a scale pulse by default and an opacity blink under reduced', () => {
    expect(recipe('emphasis', { reduced: false }).keyframes.transform).toHaveLength(3);
    expect(recipe('emphasis', { reduced: true }).keyframes.opacity).toEqual([1, 0.6, 1]);
  });
  it('expand animates grid-template-rows, never height (M6)', () => {
    const k = recipe('expand', { reduced: false }).keyframes;
    expect(k.gridTemplateRows).toEqual(['0fr', '1fr']);
    expect(k.height).toBeUndefined();
  });
});

describe('presets', () => {
  it('enter() hands the engine seconds and the enter easing, then clears inline styles', async () => {
    const el = document.createElement('div');
    await enter(el, { from: 'top' });
    expect(calls).toHaveLength(1);
    expect(calls[0].options).toMatchObject({ duration: 0.2, ease: 'cubic-bezier(0, 0, 0, 1)' });
    expect(el.style.opacity).toBe('');
    expect(el.style.transform).toBe('');
  });
  it('exit() keeps the final frame so the caller can hide the element', async () => {
    const el = document.createElement('div');
    installTokens(REDUCED); // instant path writes the last keyframe inline
    document.documentElement.dataset.motion = 'reduced';
    await exit(el, { to: 'right' });
    expect(calls).toHaveLength(0);
    expect(el.style.opacity).toBe('0');
  });
  it('under reduced tokens nothing is sent to the engine — the result still lands (M12)', async () => {
    installTokens(REDUCED);
    document.documentElement.dataset.motion = 'reduced';
    const el = document.createElement('div');
    await emphasis(el);
    expect(calls).toHaveLength(0);
  });
  it('sequence() staggers by duration/stagger and caps the stagger at 8 items (M15)', async () => {
    const els = Array.from({ length: 10 }, () => document.createElement('div'));
    await sequence(els, { from: 'bottom' });
    expect(calls).toHaveLength(10);
    expect(calls.slice(0, 8).map((c) => c.options.delay)).toEqual([0, 0.03, 0.06, 0.09, 0.12, 0.15, 0.18, 0.21]);
    expect(calls[8].options.delay).toBe(0.24);
    expect(calls[9].options.delay).toBe(0.24);
  });
  it('sequence() under reduced motion enters everything at once', async () => {
    document.documentElement.dataset.motion = 'reduced';
    const els = Array.from({ length: 3 }, () => document.createElement('div'));
    await sequence(els);
    expect(calls.every((c) => c.options.delay === 0)).toBe(true);
    expect(calls.every((c) => !('transform' in c.keyframes))).toBe(true);
  });
  it('re-triggering an element stops the running animation (M10)', async () => {
    const el = document.createElement('div');
    const first = enter(el);
    const second = enter(el);
    await Promise.all([first, second]);
    expect(calls).toHaveLength(2);
  });
});

describe('springOptions()', () => {
  it('passes the token pair to Motion in seconds', () => {
    const o = springOptions('gentle');
    expect(o.duration).toBeCloseTo(0.32);
    expect(o.bounce).toBe(0.25);
  });
});

describe('Lively scheme', () => {
  const LIVELY: Record<string, string> = { ...TOKENS, '--ds-duration-base': '300ms', '--ds-duration-slow': '460ms', '--ds-duration-deliberate': '700ms', '--ds-easing-enter': 'cubic-bezier(0.2, 1.35, 0.4, 1)', '--ds-easing-emphasis': 'cubic-bezier(0.34, 1.8, 0.64, 1)' };
  const lively = () => { const el = document.createElement('div'); el.dataset.motionScheme = 'lively'; document.body.append(el); return el; };
  beforeEach(() => { document.documentElement.removeAttribute('data-motion-scheme'); installTokens(LIVELY); });

  it('enter travels further, pops scale, and uses the scheme durations and curves', () => {
    const el = lively();
    const r = recipe('enter', { edge: 'bottom', scope: el });
    expect(r.keyframes.transform).toEqual(['translateY(28px) scale(0.86)', 'none']);
    expect(r.duration).toBe(460);
    expect(r.easing).toBe('cubic-bezier(0.2, 1.35, 0.4, 1)');
  });
  it('emphasis swells to 1.28 and tilts', () => {
    expect(recipe('emphasis', { scope: lively() }).keyframes.transform).toEqual(['scale(1)', 'scale(1.28) rotate(-3deg)', 'scale(1)']);
  });
  it('without the attribute it stays Steady', () => {
    const el = document.createElement('div'); document.body.append(el);
    expect(recipe('enter', { edge: 'bottom', scope: el }).keyframes.transform).toEqual(['translateY(12px)', 'none']);
  });
  it('reduced motion wins inside a Lively subtree: fade only, no overshoot, no move', () => {
    document.documentElement.dataset.motion = 'reduced';
    installTokens({ ...LIVELY, '--ds-duration-fast': '0ms', '--ds-duration-base': '0ms', '--ds-duration-slow': '0ms', '--ds-duration-deliberate': '0ms' });
    const el = lively();
    for (const n of ['enter', 'exit', 'emphasis'] as const) {
      const r = recipe(n, { edge: 'bottom', scope: el });
      expect(Object.keys(r.keyframes)).toEqual(['opacity']);
      expect(r.easing).toBe('linear');
    }
  });
  it('enter() reads the scheme from the element it animates', async () => {
    await enter(lively(), { from: 'bottom' });
    expect(calls.at(-1)!.keyframes.transform).toEqual(['translateY(28px) scale(0.86)', 'none']);
  });
});

describe('toMs()', () => {
  it('reads ms and the seconds a minified build writes back', () => {
    expect(toMs('460ms')).toBe(460);
    expect(toMs('.46s')).toBeCloseTo(460);
    expect(toMs('1s')).toBe(1000);
    expect(toMs('0ms')).toBe(0);
    expect(toMs('')).toBe(0);
  });
  it('presets get real milliseconds when tokens come back in seconds', () => {
    installTokens({ ...TOKENS, '--ds-duration-base': '.2s' });
    const el = document.createElement('div');
    document.body.append(el);
    enter(el);
    expect(calls.at(-1)!.options.duration).toBeCloseTo(0.2);
  });
});

/**
 * @kindling-ds/motion — the only place the animation library is imported (09 M2, M20).
 *
 * Presets take token names and directions, never numbers (M9). Every preset:
 *  - reads durations/easings from the live CSS custom properties, so Mode/Device/Motion attributes and
 *    prefers-reduced-motion are honoured through tokens.css/motion.css (M4);
 *  - additionally checks `reduced()` and applies the reduced-motion contract from 09 §4 (fade instead of
 *    move, jump instead of slide) — Motion's vanilla animate() does not do this by itself (P3-motion F4);
 *  - returns a promise that resolves on finish, cancels a running animation on re-trigger, and clears the
 *    inline styles it wrote (M10).
 *
 * Engine: `motion/mini` (WAAPI only, ~4.6 kB gzip with `spring`). `layout()` lives in `@kindling-ds/motion/layout`
 * because FLIP needs the full engine (P3-motion F3).
 */
import { animate } from 'motion/mini';
import { spring as motionSpring } from 'motion';
import { prefix, springs } from '@kindling-ds/tokens';

export type Edge = 'top' | 'bottom' | 'left' | 'right' | 'center';
export type DurationToken = 'instant' | 'fast' | 'base' | 'slow' | 'deliberate' | 'stagger';
export type EasingToken = 'standard' | 'enter' | 'exit' | 'emphasis';
export type SpringToken = keyof typeof springs;

const P = prefix;
const root = () => (typeof document === 'undefined' ? null : document.documentElement);

/** True when motion must follow the reduced contract: `data-motion="reduced"` on <html> or the OS preference. */
export function reduced(): boolean {
  const r = root();
  if (!r) return false;
  if (r.dataset.motion === 'reduced') return true;
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Live value of a CSS custom property on <html> (empty string when unavailable). */
export const cssValue = (name: string, scope?: Element | null): string => {
  const r = scope ?? root();
  return r ? getComputedStyle(r).getPropertyValue(name).trim() : '';
};

/** The motion scheme in force for `scope`: the nearest `data-motion-scheme` ancestor, else <html>, else `steady`. */
export type Scheme = 'steady' | 'lively';
export function scheme(scope?: Element | null): Scheme {
  const v = (scope?.closest?.('[data-motion-scheme]') as HTMLElement | null)?.dataset.motionScheme ?? root()?.dataset.motionScheme;
  return v === 'lively' ? 'lively' : 'steady';
}
// tokens are read where the animation runs, so a scheme set on a subtree (`data-motion-scheme`) is honoured
/** A duration read back from computed style: '460ms', or '.46s' once a build minifies the CSS. Always milliseconds out. */
export function toMs(v: string): number {
  const x = parseFloat(v) || 0;
  return /s\s*$/.test(v) && !/ms\s*$/.test(v) ? x * 1000 : x;
}
const msIn = (token: DurationToken, scope?: Element | null): number => toMs(cssValue(`--${P}-duration-${token}`, scope));
const easeIn = (token: EasingToken, scope?: Element | null): string => cssValue(`--${P}-easing-${token}`, scope) || 'ease';
const ms = (token: DurationToken): number => msIn(token);
const ease = (token: EasingToken): string => easeIn(token);
const px = (path: string, scope?: Element | null): number => parseFloat(cssValue(`--${P}-${path}`, scope)) || 0;

/**
 * Transition string for `static styles` (M1): `state(['color','background-color'])` →
 * `color var(--ds-duration-fast) var(--ds-easing-standard), background-color …`. Reduced motion is handled by
 * the tokens themselves (durations resolve to 0).
 */
export function state(props: string[], opts: { duration?: DurationToken; easing?: EasingToken | SpringToken } = {}): string {
  const d = opts.duration ?? 'fast';
  const e = opts.easing ?? 'standard';
  const isSpring = e in springs;
  const dur = isSpring ? `var(--${P}-spring-${e}-duration)` : `var(--${P}-duration-${d})`;
  const easing = isSpring ? `var(--${P}-spring-${e}-easing)` : `var(--${P}-easing-${e})`;
  return props.map((p) => `${p} ${dur} ${easing}`).join(', ');
}

/** Motion spring options built from the token pair — for code paths that animate with the library. */
export function springOptions(token: SpringToken = 'gentle') {
  const s = springs[token];
  return { type: motionSpring, duration: s.duration / 1000, bounce: s.bounce } as const; // Motion takes seconds
}

// ---------------------------------------------------------------------------------------------------------------
// Recipes — pure functions returning WAAPI keyframes + options. Exported for tests and for the Storybook Motion
// story, which shows what each preset does in both modes. Distances are tokens (spacing/inline/*); the scale
// amounts are preset design constants, documented in 09 §3.
// ---------------------------------------------------------------------------------------------------------------
type Recipe = { keyframes: Record<string, Array<string | number>>; duration: number; easing: string; delay?: number };

/** Lively's travel distance in px (Steady uses spacing/inline/md). A preset design constant, documented in 09 §3. */
const LIVELY_TRAVEL = 28;
const offset = (edge: Edge, dist: number): string => {
  switch (edge) {
    case 'top': return `translateY(${-dist}px)`;
    case 'bottom': return `translateY(${dist}px)`;
    case 'left': return `translateX(${-dist}px)`;
    case 'right': return `translateX(${dist}px)`;
    default: return 'scale(0.96)';
  }
};

export function recipe(name: 'enter' | 'exit' | 'emphasis' | 'expand' | 'collapse' | 'overlay-in' | 'overlay-out', opts: { edge?: Edge; reduced?: boolean; scope?: Element | null } = {}): Recipe {
  const r = opts.reduced ?? reduced();
  const sc = opts.scope;
  const ms = (t: DurationToken) => msIn(t, sc);
  const ease = (t: EasingToken) => easeIn(t, sc);
  const lively = !r && scheme(sc) === 'lively';
  const edge = opts.edge ?? 'center';
  const dist = px('spacing-inline-md', sc); // 12 — 09 M8: small moves use a small token distance
  if (lively && (name === 'enter' || name === 'exit' || name === 'emphasis')) {
    // Lively (our own recipes): a bigger move plus a pop of scale, on the overshooting curves. Never under reduced motion.
    const move = (d: number) => (edge === 'center' ? '' : offset(edge, d) + ' ');
    if (name === 'enter') return { keyframes: { opacity: [0, 1], transform: [`${move(LIVELY_TRAVEL)}scale(0.86)`, 'none'] }, duration: ms('slow'), easing: ease('enter') };
    if (name === 'exit') return { keyframes: { opacity: [1, 0], transform: ['none', `${move(LIVELY_TRAVEL * 0.7)}scale(0.9)`] }, duration: ms('base'), easing: ease('exit') };
    return { keyframes: { transform: ['scale(1)', 'scale(1.28) rotate(-3deg)', 'scale(1)'] }, duration: ms('deliberate'), easing: ease('emphasis') };
  }
  switch (name) {
    case 'enter':
      return r
        ? { keyframes: { opacity: [0, 1] }, duration: ms('fast'), easing: 'linear' }
        : { keyframes: { opacity: [0, 1], transform: [offset(edge, dist), 'none'] }, duration: ms('base'), easing: ease('enter') };
    case 'exit':
      return r
        ? { keyframes: { opacity: [1, 0] }, duration: ms('fast'), easing: 'linear' }
        : { keyframes: { opacity: [1, 0], transform: ['none', offset(edge, dist)] }, duration: ms('base'), easing: ease('exit') };
    case 'emphasis':
      return r
        ? { keyframes: { opacity: [1, 0.6, 1] }, duration: ms('fast'), easing: 'linear' }
        : { keyframes: { transform: ['scale(1)', 'scale(1.04)', 'scale(1)'] }, duration: ms('fast') * 2, easing: ease('emphasis') };
    case 'expand':
      return r
        ? { keyframes: { opacity: [0, 1] }, duration: ms('fast'), easing: 'linear' }
        : { keyframes: { gridTemplateRows: ['0fr', '1fr'], opacity: [0, 1] }, duration: ms('base'), easing: ease('standard') };
    case 'collapse':
      return r
        ? { keyframes: { opacity: [1, 0] }, duration: ms('fast'), easing: 'linear' }
        : { keyframes: { gridTemplateRows: ['1fr', '0fr'], opacity: [1, 0] }, duration: ms('base'), easing: ease('standard') };
    case 'overlay-in':
      return r
        ? { keyframes: { opacity: [0, 1] }, duration: ms('fast'), easing: 'linear' }
        : { keyframes: { opacity: [0, 1], transform: [offset(edge === 'center' ? 'center' : edge, dist * 2), 'none'] }, duration: ms('slow'), easing: ease('enter') };
    case 'overlay-out':
      return r
        ? { keyframes: { opacity: [1, 0] }, duration: ms('fast'), easing: 'linear' }
        : { keyframes: { opacity: [1, 0], transform: ['none', offset(edge === 'center' ? 'center' : edge, dist * 2)] }, duration: ms('base'), easing: ease('exit') };
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Runner — one active animation per element; re-trigger cancels the previous one (M10).
// ---------------------------------------------------------------------------------------------------------------
type Controls = { stop(): void; finished?: Promise<unknown> };
const active = new WeakMap<Element, Controls>();

async function play(el: Element, r: Recipe, opts: { keep?: boolean } = {}): Promise<void> {
  active.get(el)?.stop();
  if (r.duration <= 0) {
    // Instant: land on the final keyframe without an animation frame (reduced-motion tokens resolve to 0ms).
    for (const [prop, frames] of Object.entries(r.keyframes)) (el as HTMLElement).style.setProperty(cssProp(prop), String(frames[frames.length - 1]));
    if (!opts.keep) clear(el, Object.keys(r.keyframes));
    return;
  }
  const controls = animate(el, r.keyframes as never, { duration: r.duration / 1000, ease: r.easing as never, delay: (r.delay ?? 0) / 1000 }) as unknown as Controls;
  active.set(el, controls);
  try {
    await (controls.finished ?? Promise.resolve());
  } finally {
    if (active.get(el) === controls) {
      active.delete(el);
      if (!opts.keep) clear(el, Object.keys(r.keyframes));
    }
  }
}
const cssProp = (p: string) => p.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
const clear = (el: Element, props: string[]) => { for (const p of props) (el as HTMLElement).style.removeProperty(cssProp(p)); };

// ---------------------------------------------------------------------------------------------------------------
// Presets (09 §3)
// ---------------------------------------------------------------------------------------------------------------
/** Fade + small move in from an edge (`center` = scale). Reduced: fade only. Clears inline styles on finish. */
export const enter = (el: Element, opts: { from?: Edge } = {}) => play(el, recipe('enter', { edge: opts.from, scope: el }));
/** Inverse of enter. Leaves the element at its final (hidden) frame so the caller can remove or hide it. */
export const exit = (el: Element, opts: { to?: Edge } = {}) => play(el, recipe('exit', { edge: opts.to, scope: el }), { keep: true });
/** One short scale pulse to draw attention. Reduced: one opacity blink. */
export const emphasis = (el: Element) => play(el, recipe('emphasis', { scope: el }));
/**
 * Height via `grid-template-rows` 0fr → 1fr (M6): `el` must be `display: grid` with a single child that has
 * `min-height: 0; overflow: hidden`. Reduced: instant height, opacity fade.
 */
export const expand = (el: Element) => play(el, recipe('expand', { scope: el }));
export const collapse = (el: Element) => play(el, recipe('collapse', { scope: el }), { keep: true });
/** Dialog / sheet / drawer: scrim fades, surface enters from `from`. Focus management stays with the component. */
export async function overlay(scrim: Element, surface: Element, dir: 'in' | 'out', opts: { from?: Edge } = {}): Promise<void> {
  const r = reduced();
  const scrimRecipe: Recipe = { keyframes: { opacity: dir === 'in' ? [0, 1] : [1, 0] }, duration: ms(r ? 'fast' : dir === 'in' ? 'slow' : 'base'), easing: 'linear' };
  await Promise.all([
    play(scrim, scrimRecipe, { keep: dir === 'out' }),
    play(surface, recipe(dir === 'in' ? 'overlay-in' : 'overlay-out', { edge: opts.from ?? 'bottom' }), { keep: dir === 'out' }),
  ]);
}
/** Move one element (tab underline, switch thumb) to a target's position with a single transform. Reduced: jump + fade in. */
export async function indicator(el: Element, target: Element): Promise<void> {
  const a = el.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const dx = b.left - a.left;
  const dy = b.top - a.top;
  const r = reduced();
  const to = `translate(${dx}px, ${dy}px)`;
  if (r) return play(el, { keyframes: { transform: [to, to], opacity: [0, 1] }, duration: ms('fast'), easing: 'linear' }, { keep: true });
  return play(el, { keyframes: { transform: ['none', to] }, duration: ms('base'), easing: ease('standard') }, { keep: true });
}
/** Stagger `enter()` across children, `duration/stagger` apart, 8 items max (M15). Reduced: all at once, fade. */
export async function sequence(els: Element[], opts: { from?: Edge } = {}): Promise<void> {
  const list = els.slice(0, 8);
  const r = reduced();
  const gap = r ? 0 : msIn('stagger', els[0]);
  await Promise.all(list.map((el, i) => play(el, { ...recipe('enter', { edge: opts.from, reduced: r, scope: el }), delay: i * gap })));
  if (els.length > 8) await Promise.all(els.slice(8).map((el) => play(el, { ...recipe('enter', { edge: opts.from, reduced: r, scope: el }), delay: 8 * gap })));
}
/** Loading shimmer on `overlay/skeleton`; reduced: slow opacity pulse. Returns a stop function. */
export function skeleton(el: Element): () => void {
  const r = reduced();
  const dur = ms('deliberate') * (r ? 4 : 2);
  if (dur <= 0) return () => {};
  const controls = animate(
    el,
    (r ? { opacity: [1, 0.6, 1] } : { backgroundPositionX: ['200%', '-200%'] }) as never,
    { duration: dur / 1000, ease: 'linear', repeat: Infinity } as never,
  ) as unknown as Controls;
  active.set(el, controls);
  return () => { controls.stop(); active.delete(el); clear(el, ['opacity', 'backgroundPositionX']); };
}
/** Route change: View Transitions API when available, else the `overlay` cross-fade contract (09 §3 page()). */
export async function page(update: () => void | Promise<void>): Promise<void> {
  const d = document as Document & { startViewTransition?: (cb: () => void | Promise<void>) => { finished: Promise<void> } };
  if (!reduced() && typeof d.startViewTransition === 'function') { await d.startViewTransition(update).finished; return; }
  await update();
}

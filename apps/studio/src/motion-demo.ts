/* The Motion artboard: duration and easing tokens, and the @kindling-ds/motion presets, driven by the live tokens. */
import { enter, exit, emphasis, sequence } from '@kindling-ds/motion';

export type Scheme = 'steady' | 'lively';
export const NOTES: Record<Scheme, string> = {
  steady: 'Steady: calm, functional motion. Short durations, smooth curves, small moves and no overshoot. For tools, forms and dense screens.',
  lively: 'Lively: expressive motion. Longer durations, springy curves that overshoot, bigger moves and a pop of scale. For moments of delight.',
};

export function initMotionDemo(board: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => board.querySelector<T>(s)!;
  const all = <T extends Element = HTMLElement>(s: string) => [...board.querySelectorAll<T>(s)];

  const readouts = () => {
    for (const el of all('[data-dv]')) el.textContent = getComputedStyle(mot).getPropertyValue(`--ds-duration-${el.dataset.dv}`).trim() || '0ms';
  };
  const tokenRun = () => {
    readouts();
    const els = all('.mb, .md');
    for (const el of els) { el.style.transition = 'none'; el.classList.remove('go'); }
    void board.offsetWidth; // commit the reset frame, then run the transition from it
    for (const el of els) el.style.removeProperty('transition');
    setTimeout(() => { for (const el of els) el.classList.add('go'); }, 40);
  };

  let scheme: Scheme = 'steady';
  const mot = q('.mot');
  const T = (name: string) => getComputedStyle(mot).getPropertyValue(name).trim();
  const ms = (n: string) => parseFloat(T(`--ds-duration-${n}`)) || 0;
  const reducedNow = () => document.documentElement.dataset.motion === 'reduced' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  /** Lively's own recipes (our design, not the shared presets): travel + a pop of scale, on the spring and overshoot curves. */
  const lively = (el: HTMLElement, kind: 'enter' | 'exit' | 'emphasis') => {
    if (reducedNow()) return el.animate([{ opacity: kind === 'exit' ? 1 : 0 }, { opacity: kind === 'exit' ? 0 : 1 }], { duration: 0 }).finished;
    const k = {
      enter: { f: [{ opacity: 0, transform: 'translateY(28px) scale(.86)' }, { opacity: 1, transform: 'none' }], d: ms('slow'), e: T('--ds-easing-enter') },
      exit: { f: [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-20px) scale(.9)' }], d: ms('base'), e: T('--ds-easing-exit') },
      emphasis: { f: [{ transform: 'scale(1)' }, { transform: 'scale(1.28) rotate(-3deg)' }, { transform: 'scale(1)' }], d: ms('deliberate'), e: T('--ds-easing-emphasis') },
    }[kind];
    return el.animate(k.f, { duration: k.d, easing: k.e, fill: kind === 'exit' ? 'forwards' : 'none' }).finished;
  };
  /** Steady's emphasis: one clear but calm pulse, a 14% swell with a soft ring in the accent that fades out. */
  const steadyEmphasis = (el: HTMLElement) => {
    if (reducedNow()) return emphasis(el); // the shared preset owns the reduced contract (one opacity blink)
    return el.animate([
      { transform: 'scale(1)', boxShadow: '0 0 0 0 color-mix(in srgb, var(--ds-button-background-primary-default) 45%, transparent)' },
      { transform: 'scale(1.14)', boxShadow: '0 0 0 6px color-mix(in srgb, var(--ds-button-background-primary-default) 22%, transparent)', offset: .45 },
      { transform: 'scale(1)', boxShadow: '0 0 0 12px color-mix(in srgb, var(--ds-button-background-primary-default) 0%, transparent)' },
    ], { duration: ms('slow') + ms('base'), easing: T('--ds-easing-standard') }).finished;
  };
  const stagger = () => scheme === 'steady'
    ? sequence(all('#stag i'), { from: 'bottom' })
    : Promise.all(all('#stag i').map((el, i) => (el.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.5)', offset: .6 }, { transform: 'scale(1)' }], { duration: ms('deliberate'), delay: i * (ms('stagger') * 2 + 20), easing: T('--ds-easing-emphasis'), fill: 'backwards' })).finished));

  let open = true;
  const presets: Record<string, () => unknown> = {
    enter: () => scheme === 'steady' ? enter(q('[data-pre=enter]'), { from: 'bottom' }) : lively(q('[data-pre=enter]'), 'enter'),
    exit: async () => {
      const el = q('[data-pre=exit]');
      if (scheme === 'steady') { await exit(el, { to: 'bottom' }); await enter(el, { from: 'bottom' }); }
      else { const a = lively(el, 'exit'); await a; el.getAnimations().forEach((x) => x.cancel()); await lively(el, 'enter'); }
    },
    emphasis: () => scheme === 'steady' ? steadyEmphasis(q('[data-pre=emphasis]')) : lively(q('[data-pre=emphasis]'), 'emphasis'),
    expand: async () => { open = !open; q('#mexp').classList.toggle('shut', !open); q('#mdBtn').setAttribute('aria-expanded', String(open)); q('#mdIcon').classList.toggle('flip', !open); },
  };
  addEventListener('unhandledrejection', (e) => { if (e.reason instanceof DOMException && e.reason.name === 'AbortError') e.preventDefault(); });
  q('#mdBtn').addEventListener('click', () => presets.expand());
  for (const b of all('[data-play]')) b.addEventListener('click', () => presets[b.dataset.play!]());
  // loop: one cycle replays every token bar, the stagger and each preset; Pause stops scheduling (WCAG 2.2.2)
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timers: number[] = [];
  const loopBtn = q('#mLoop');
  // the tokens bars sweep out and back (no reset frame), the presets take turns, and the next cycle starts as soon as this one's
  // slowest part is done, so the loop never sits still between rounds
  const sweep = () => { for (const el of all('.mb, .md')) el.classList.toggle('go'); };
  const cycle = () => {
    const d = ms('deliberate');
    const period = Math.max(1600, d + 1100);
    readouts(); sweep(); stagger();
    presets.enter(); presets.emphasis();
    const later = (at: number, fn: () => void) => { timers.push(window.setTimeout(() => { if (playing) fn(); }, at)); };
    later(period * 0.45, () => { sweep(); presets.exit(); });
    later(period * 0.8, () => presets.expand());
    timers.push(window.setTimeout(() => { if (playing) cycle(); }, period));
  };
  const setPlaying = (on: boolean) => {
    playing = on;
    timers.forEach(clearTimeout);
    timers = [];
    if (!on) {
      // stop means stop: end anything still moving at once, back at rest
      for (const a of board.getAnimations({ subtree: true })) a.cancel();
      for (const el of all('[data-pre]')) el.removeAttribute('style'); // an interrupted exit leaves its last frame inline
      for (const el of all('.mb, .md')) { el.style.transition = 'none'; void el.offsetWidth; el.style.removeProperty('transition'); }
    }
    loopBtn.textContent = on ? 'Pause' : 'Play';
    q('#loopState').textContent = on ? 'Looping' : 'Paused';
    if (on) cycle();
  };
  loopBtn.addEventListener('click', () => setPlaying(!playing));

  const setScheme = (n: Scheme) => {
    scheme = n;
    mot.dataset.scheme = n;
    q('#schemeNote').textContent = NOTES[n];
    q('#schemeBadge').textContent = n === 'steady' ? 'Steady' : 'Lively';
    for (const b of document.querySelectorAll<HTMLElement>('#motionScheme button')) b.setAttribute('aria-pressed', String(b.dataset.scheme === n));
    const pn = document.getElementById('motionNote'); if (pn) pn.textContent = NOTES[n];
    document.documentElement.dataset.motionScheme = n;
    tokenRun();
    stagger();
  };
  q('#redSw').addEventListener('ds-change', (e) => {
    const on = (e as CustomEvent<{ checked: boolean }>).detail.checked;
    if (on) document.documentElement.dataset.motion = 'reduced';
    else delete document.documentElement.dataset.motion;
    tokenRun();
  });
  setScheme('steady');
  setPlaying(playing);
  return { setScheme };
}

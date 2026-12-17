/* The Motion artboard: duration and easing tokens, and the @kindling-ds/motion presets, driven by the live tokens. */
import { enter, exit, emphasis, expand, collapse, sequence, cssValue } from '@kindling-ds/motion';

export function initMotionDemo(board: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => board.querySelector<T>(s)!;
  const all = <T extends Element = HTMLElement>(s: string) => [...board.querySelectorAll<T>(s)];

  const readouts = () => {
    for (const el of all('[data-dv]')) el.textContent = cssValue(`--ds-duration-${el.dataset.dv}`) || '0ms';
  };
  const tokenRun = () => {
    readouts();
    const els = all('.mb, .md');
    for (const el of els) { el.style.transition = 'none'; el.classList.remove('go'); }
    void board.offsetWidth; // commit the reset frame, then run the transition from it
    for (const el of els) el.style.removeProperty('transition');
    setTimeout(() => { for (const el of els) el.classList.add('go'); }, 40);
  };
  const stagger = () => sequence(all('#stag i'), { from: 'bottom' });

  let open = true;
  const presets: Record<string, () => unknown> = {
    enter: () => enter(q('[data-pre=enter]'), { from: 'bottom' }),
    exit: async () => { await exit(q('[data-pre=exit]'), { to: 'bottom' }); await enter(q('[data-pre=exit]'), { from: 'bottom' }); },
    emphasis: () => emphasis(q('[data-pre=emphasis]')),
    expand: async () => { const e = q('#mexp'); if (open) await collapse(e); else await expand(e); open = !open; },
  };
  for (const b of all('[data-play]')) b.addEventListener('click', () => presets[b.dataset.play!]());
  q('#mReplay').addEventListener('click', () => { tokenRun(); stagger(); presets.enter(); presets.emphasis(); });

  q('#redSw').addEventListener('ds-change', (e) => {
    const on = (e as CustomEvent<{ checked: boolean }>).detail.checked;
    if (on) document.documentElement.dataset.motion = 'reduced';
    else delete document.documentElement.dataset.motion;
    tokenRun();
  });
  tokenRun();
  stagger();
}

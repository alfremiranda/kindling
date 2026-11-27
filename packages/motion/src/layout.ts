/**
 * @kindling-ds/motion/layout — FLIP transitions for reordering, adding and removing children (09 §3 `layout()`).
 * Separate entry point: this pulls Motion's full engine (~23 kB gzip) while everything in `@kindling-ds/motion`
 * stays on the WAAPI-only mini build (P3-motion F3).
 */
import { animate } from 'motion';
import { reduced, springOptions, enter } from './index.js';

type Rects = Map<Element, DOMRect>;
const snapshot = (container: Element): Rects => new Map([...container.children].map((c) => [c, c.getBoundingClientRect()]));

/**
 * Observe `container`; when its children move (reorder / insert / remove), animate each surviving child from its
 * old box to its new one with `spring/gentle`. Reduced motion: instant (09 §4). Returns a disconnect function.
 */
export function layout(container: Element, opts: { spring?: 'gentle' | 'snappy' } = {}): () => void {
  let first = snapshot(container);
  let scheduled = false;
  const run = () => {
    scheduled = false;
    const last = snapshot(container);
    if (!reduced()) {
      for (const [el, to] of last) {
        const from = first.get(el);
        if (!from) { void enter(el); continue; } // new child: the token-driven enter preset
        const dx = from.left - to.left;
        const dy = from.top - to.top;
        if (dx || dy) animate(el, { x: [dx, 0], y: [dy, 0] }, springOptions(opts.spring ?? 'gentle'));
      }
    }
    first = last;
  };
  const mo = new MutationObserver(() => { if (!scheduled) { scheduled = true; requestAnimationFrame(run); } });
  mo.observe(container, { childList: true });
  return () => mo.disconnect();
}

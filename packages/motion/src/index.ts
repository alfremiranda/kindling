/**
 * @ds/motion — Phase 3. Until then it re-exports the motion tokens so consumers have one import path.
 * Presets (enter · exit · emphasis · layout), `sequence()` with duration/stagger, and the
 * prefers-reduced-motion contract are specified in kickoff/09-motion-guide.md.
 */
import { tokens, springs } from '@ds/tokens';
export const duration = tokens.duration;
export const easing = tokens.easing;
export const spring = springs;
export const prefersReducedMotion = (): boolean =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

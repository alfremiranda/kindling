/**
 * Two Semantic greys are literals, not aliases, so no ramp swap moves them to suit a new theme. When a theme leaves one
 * outside the contrast rules, the nearest colour that satisfies every surface it can land on replaces it, by a search
 * that is a pure function of its inputs (same theme, same result), and the change is reported as a note.
 */
import { contrast, hexToOklch, oklchToHex } from './color.js';

const STEP = 0.002;

/** First candidate, walking outward from `start` in lightness, for which `ok` holds; null when none does in 0.02 to 0.98. */
function nearest(start: string, ok: (hex: string) => boolean, directions: Array<1 | -1>): string | null {
  if (ok(start)) return start;
  const o = hexToOklch(start);
  for (let k = 1; k * STEP < 1; k++) {
    for (const d of directions) {
      const L = o.L + d * k * STEP;
      if (L < 0.02 || L > 0.98) continue;
      const hex = oklchToHex(L, o.C, o.h);
      if (ok(hex)) return hex;
    }
  }
  return null;
}

/** `color/foreground/subtle` in light: at least 4.5:1 on every surface it is promised on (F10: background/default and /subtle). */
export function fitSubtle(current: string, surfaces: string[]): string {
  return nearest(current, (hex) => surfaces.every((s) => contrast(hex, s) >= 4.5), [-1]) ?? current;
}

/** `color/foreground/disabled` in dark: between 1.5:1 and 3:1 on every surface it can land on (F12a). */
export function fitDisabled(current: string, surfaces: string[]): string {
  return nearest(current, (hex) => surfaces.every((s) => { const c = contrast(hex, s); return c >= 1.5 && c <= 3; }), [1, -1]) ?? current;
}

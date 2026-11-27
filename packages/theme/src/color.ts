/**
 * Colour maths for the ramp generator: sRGB ↔ OKLCH and a contrast solver. Pure functions, no DOM. The contrast ratio is
 * the validator's own (`@kindling-ds/tokens/rules/contrast.js`), so the solver and `tokens:validate` can never disagree about it.
 */
import { contrast, hexToRgb as rgb255 } from '@kindling-ds/tokens/rules/contrast.js';

export { contrast };

export interface Oklch {
  L: number;
  C: number;
  h: number;
}

const clamp = (x: number, a: number, b: number): number => Math.min(b, Math.max(a, x));
export const hexToRgb = (hex: string): [number, number, number] => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h.slice(0, 6);
  const n = parseInt(full, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
export const rgbToHex = (r: number, g: number, b: number): string =>
  '#' + [r, g, b].map((v) => Math.round(clamp(v, 0, 1) * 255).toString(16).padStart(2, '0')).join('');
const toLin = (c: number): number => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
const toGam = (c: number): number => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);

export function hexToOklch(hex: string): Oklch {
  const [r, g, b] = hexToRgb(hex).map(toLin) as [number, number, number];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { L, C: Math.hypot(A, B), h: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360 };
}

function oklchLin(L: number, C: number, h: number): [number, number, number] {
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}

/** OKLCH → sRGB hex, lowering chroma by 8 % a step until the colour is inside the gamut. */
export function oklchToHex(L: number, C: number, h: number): string {
  let c = C;
  for (let i = 0; i < 30; i++) {
    const v = oklchLin(L, c, h);
    if (v.every((x) => x >= -1e-4 && x <= 1 + 1e-4)) return rgbToHex(...(v.map(toGam) as [number, number, number]));
    c *= 0.92;
  }
  return rgbToHex(...(oklchLin(L, 0, h).map((x) => toGam(clamp(x, 0, 1))) as [number, number, number]));
}

/**
 * The colour of this chroma and hue whose contrast against white is `target`, by bisection on lightness. A pure
 * function of its inputs, so a ramp built from it is deterministic.
 */
export function solveL(C: number, h: number, target: number): string {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (contrast(oklchToHex(mid, C, h), '#ffffff') > target) lo = mid;
    else hi = mid;
  }
  return oklchToHex((lo + hi) / 2, C, h);
}

export { rgb255 };

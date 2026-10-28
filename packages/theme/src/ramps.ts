/**
 * Colour ramps for a theme: contrast-targeted lightness per step in OKLCH, in the way Leonardo and Radix build theirs.
 * Each step of Kindling's own ramps has a contrast ratio against white; a generated ramp keeps those ratios and moves
 * the hue and the chroma, so the semantic pairs that pass with today's ramps pass for any hue.
 * A port of the prototype's `genAccent`, `genStatus` and `genNeutral` (claude/studio-proto), made pure and typed.
 */
import { contrast, hexToOklch, solveL } from './color.js';
import type { TokenSources } from './resolve.js';

export const STEPS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950', '1000'] as const;
export type RampName = 'brand' | 'gray' | 'red' | 'green' | 'amber' | 'blue';
export type Ramp = string[];

export interface Reference {
  brand: Ramp;
  gray: Ramp;
  red: Ramp;
  green: Ramp;
  amber: Ramp;
  blue: Ramp;
}

/** Kindling's own six ramps, read from the primitives. */
export function referenceRamps(src: TokenSources): Reference {
  const color = (src.primitives.primitive as { color: Record<string, Record<string, { $value: string }>> }).color;
  const read = (name: RampName): Ramp => STEPS.map((s) => color[name]![s]!.$value.toLowerCase());
  return { brand: read('brand'), gray: read('gray'), red: read('red'), green: read('green'), amber: read('amber'), blue: read('blue') };
}

export const NEUTRAL_IDS = ['kindling', 'slate', 'stone', 'pure', 'tint'] as const;
export type NeutralId = (typeof NEUTRAL_IDS)[number];
export const STATUS_IDS = ['danger', 'success', 'warning', 'info'] as const;
export type StatusId = (typeof STATUS_IDS)[number];

const STATUS_REF: Record<StatusId, Exclude<RampName, 'brand' | 'gray'>> = { danger: 'red', success: 'green', warning: 'amber', info: 'blue' };
/** hue and chroma of the generated neutrals; `tint` takes the accent's hue. */
const NEUTRAL: Record<Exclude<NeutralId, 'kindling'>, { h?: number; c: number; tinted?: boolean }> = {
  slate: { h: 255, c: 0.022 },
  stone: { h: 62, c: 0.014 },
  pure: { h: 285, c: 0.003 },
  tint: { c: 0.02, tinted: true },
};
/** chroma weight per step: the neutral is barely tinted at the ends and most in the middle */
const NEUTRAL_CHROMA = [0.35, 0.5, 0.65, 0.8, 0.95, 1, 1, 1, 0.95, 0.85, 0.75, 0.65];

/** Kindling's two literal semantic greys, which a generated neutral replaces (see theme.ts, `SEMANTIC_LITERALS`). */
export const LITERALS = { subtle: '#6a6f76', disabledDark: '#62666c' } as const;

export interface AccentRamp {
  ramp: Ramp;
  /** the step that holds the exact accent */
  pin: number;
  /** the exact accent was too light for step 600 and was pinned at a lighter step; 600 is a darker shade of its hue */
  moved: boolean;
  /** contrast of the accent on gray/50 */
  ratio: number;
  /** steps the contrast fix loops had to move (600 and 700 darker for gray/50, 300 and 400 lighter for gray/950) */
  adjusted: number[];
}

/** `gray` is the theme's own neutral ramp: the accent is fitted against its 50 and 950, which are the surfaces it sits on. */
export function genAccent(ref: Reference, hexIn: string, gray: Ramp = ref.gray): AccentRamp {
  return genRamp(ref.brand, ref.gray, hexIn, gray);
}

/** One ramp for one colour: the accent, or a status colour, "generated like the accent". `base` is Kindling's own ramp of that hue. */
function genRamp(base: Ramp, refGray: Ramp, hexIn: string, gray: Ramp): AccentRamp {
  const hex = hexIn.toLowerCase();
  const white = '#ffffff';
  const TB = base.map((h) => contrast(h, white));
  const RC = base.map((h) => hexToOklch(h).C);
  if (hex === base[6] && gray === refGray) return { ramp: base.slice(), pin: 6, moved: false, ratio: contrast(hex, gray[0]!), adjusted: [] };
  const a = hexToOklch(hex);
  const ca = contrast(hex, gray[0]!);
  const cw = contrast(hex, white);
  const t = TB.slice();
  let pin = -1;
  const ch = (i: number) => a.C * (RC[i]! / RC[6]!);
  if (ca >= 4.5) {
    pin = 6;
    // Each darker step is darker still, but never darker than gray/950: a near-black step 800 leaves no grey that reads as
    // disabled on both it and gray/800 in dark (F12a), which is how a very dark accent used to fail.
    const floor = contrast(gray[10]!, white);
    if (cw > t[6]!) for (let i = 7; i < 12; i++) t[i] = Math.min(floor, Math.max(t[i]!, cw * (1 + 0.2 * (i - 6))));
  }
  const ramp = STEPS.map((_, i) => (i === pin ? hex : solveL(ch(i), a.h, t[i]!)));
  // Auto-fix loops: 600 and 700 reach 4.5:1 on gray/50, 300 and 400 reach 4.5:1 on gray/950.
  const adjusted: number[] = [];
  const fix = (i: number, bg: string, min: number, dir: 1 | -1) => {
    let x = t[i]!;
    let n = 0;
    while (i !== pin && contrast(ramp[i]!, bg) < min && n < 40) {
      x = dir > 0 ? x * 1.02 : x / 1.02;
      ramp[i] = solveL(ch(i), a.h, x);
      n++;
    }
    if (n > 0) adjusted.push(i);
  };
  fix(6, gray[0]!, 4.5, 1);
  fix(7, gray[0]!, 4.5, 1);
  fix(4, gray[10]!, 4.5, -1);
  fix(3, gray[10]!, 4.5, -1);
  let moved = false;
  if (pin < 0) {
    // The accent is too light for text on gray/50: pin the exact colour at the nearest step (at or below 500) by contrast with white.
    moved = true;
    let best = 0;
    let dist = 1e9;
    ramp.forEach((h, i) => {
      if (i > 5) return;
      const d = Math.abs(contrast(h, white) - cw);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    pin = best;
    ramp[pin] = hex;
  }
  return { ramp, pin, moved, ratio: ca, adjusted };
}

export interface StatusRamp {
  ramp: Ramp;
  /** the exact colour was too light for step 600 and is pinned at a lighter step */
  moved: boolean;
  /** steps the contrast fix loops had to move */
  adjusted: number[];
}

export function genStatus(ref: Reference, key: StatusId, hexIn: string, gray: Ramp = ref.gray): StatusRamp {
  const r = genRamp(ref[STATUS_REF[key]], ref.gray, hexIn, gray);
  return { ramp: r.ramp, moved: r.moved, adjusted: r.adjusted };
}

export interface NeutralRamp {
  ramp: Ramp;
  /** replaces the literal semantic color/foreground/subtle (light) */
  subtle: string;
  /** replaces the literal semantic color/foreground/disabled (dark) */
  disabledDark: string;
}

export function genNeutral(ref: Reference, id: NeutralId, accent: string): NeutralRamp {
  if (id === 'kindling') return { ramp: ref.gray, subtle: LITERALS.subtle, disabledDark: LITERALS.disabledDark };
  const n = NEUTRAL[id];
  const h = n.tinted ? hexToOklch(accent).h : n.h!;
  const TG = ref.gray.map((x) => contrast(x, '#ffffff'));
  const tSubtle = contrast(LITERALS.subtle, '#ffffff');
  const tDis = contrast(LITERALS.disabledDark, '#ffffff');
  return { ramp: TG.map((t, i) => solveL(n.c * NEUTRAL_CHROMA[i]!, h, t)), subtle: solveL(n.c, h, tSubtle), disabledDark: solveL(n.c, h, tDis) };
}

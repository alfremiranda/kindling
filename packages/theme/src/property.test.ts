import { describe, it, expect } from 'vitest';
import { generateTheme, toCSS, NEUTRAL_IDS, PRESET_IDS, type NeutralId, type PresetId } from './index.js';
import { hexToOklch } from './color.js';

/** mulberry32: a seeded generator, so a failing accent is the same accent every run. */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ACCENTS = 320;
const next = rng(20261028);
const accents = Array.from({ length: ACCENTS }, () => '#' + [0, 0, 0].map(() => Math.floor(next() * 256).toString(16).padStart(2, '0')).join(''));
// The extremes a random draw rarely hits: black, white, pure primaries and secondaries, mid greys.
accents.push('#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#00ffff', '#ff00ff', '#808080', '#fefefe', '#010101');

describe('every preset × random accent × every neutral', () => {
  it(`passes the shared validation (F10 to F14, F12a, both modes) for ${accents.length} accents`, () => {
    const failures = new Map<string, number>();
    const hues: number[] = [];
    let n = 0;
    for (const preset of PRESET_IDS) {
      for (const neutral of NEUTRAL_IDS) {
        for (const accent of accents) {
          const theme = generateTheme({ preset: preset as PresetId, neutral: neutral as NeutralId, accent, status: n % 7 === 0 ? { danger: accents[(n * 3) % accents.length]!, success: accents[(n * 5) % accents.length]!, warning: accents[(n * 7) % accents.length]!, info: accents[(n * 11) % accents.length]! } : undefined });
          n++;
          for (const f of theme.findings.failures) {
            failures.set(f, (failures.get(f) ?? 0) + 1);
            hues.push(Math.round(hexToOklch(accent).h));
          }
        }
      }
    }
    const summary = [...failures].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([m, c]) => `${c}× ${m}`);
    const range = hues.length ? `hues ${Math.min(...hues)}–${Math.max(...hues)}°` : '';
    expect(summary, `${n} themes; ${range}`).toEqual([]);
  }, 600_000);

  it('is deterministic: the same config gives the same CSS, call after call', () => {
    for (const preset of PRESET_IDS) {
      for (const neutral of NEUTRAL_IDS) {
        const config = { preset, neutral, accent: '#a43ad6', scale: 105 } as const;
        expect(toCSS(generateTheme(config))).toBe(toCSS(generateTheme(config)));
      }
    }
  });
});

import { describe, expect, it } from 'vitest';
import { generateTheme, toCSS, PRESETS } from '@kindling-ds/theme';
import { contrast, parseColour } from './contrast';
import { themeProps } from './css-blocks';
import { CodeError, configOf, defaultState, fromCode, fromHash, toHash, toShortCode } from './theme-state';

describe('contrast', () => {
  it('matches the WCAG reference ratios', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrast('#777777', '#ffffff')).toBeCloseTo(4.48, 1);
  });
  it('composites a translucent colour on its surface before measuring', () => {
    expect(contrast('rgba(0, 0, 0, 0.5)', '#ffffff')).toBeCloseTo(contrast('#808080', '#ffffff'), 1);
    expect(parseColour('transparent')[3]).toBe(0);
  });
});

describe('engine css', () => {
  const css = toCSS(generateTheme());
  const p = themeProps(css);
  it('reads light values and dark overrides', () => {
    expect(p.light['--ds-color-action-primary-default']).toMatch(/^#[0-9a-f]{6}$/);
    expect(Object.keys(p.dark).length).toBeGreaterThan(20);
    expect(p.dark['--ds-color-background-default']).not.toBe(p.light['--ds-color-background-default']);
  });
});

describe('theme code', () => {
  it('round-trips the short flat code', () => {
    const s = defaultState();
    const code = JSON.parse(toShortCode(s.config));
    expect(code).toMatchObject({ kindling: 'theme/1', accent: '#2171CC', neutral: 'kindling', corners: 6, shadows: 'soft', scale: 1 });
    expect(code.status).toBeUndefined();
    expect(fromCode(code).config).toEqual(s.config);
  });
  it('writes only status colours that differ from Kindling', () => {
    const s = fromCode({ kindling: 'theme/1', accent: '#2171CC', corners: 'full', status: { danger: '#aa0000' } });
    const code = JSON.parse(toShortCode(s.config));
    expect(code.corners).toBe('full');
    expect(code.status).toEqual({ danger: '#AA0000' });
  });
  it('accepts the full theme/1 form', () => {
    const t = generateTheme({ preset: 'playful' });
    const s = fromCode({ kindling: 'theme/1', name: 'Mine', config: t.config, primitives: t.ramps });
    expect(s.name).toBe('Mine');
    expect(s.config.accent).toBe(PRESETS.playful.accent);
    expect(s.config).not.toHaveProperty('preset');
  });
  it.each([['not json'], ['{"kindling":"theme/2"}'], ['{"kindling":"theme/1","accent":"nope"}'], ['{"kindling":"theme/1","accent":"#2171cc","corners":7}'], ['[]']])('rejects %s', (bad) => {
    expect(() => fromCode(bad)).toThrow(CodeError);
  });
  it('the share link carries the theme and restores it', () => {
    const s = { name: 'Shared', config: configOf({ preset: 'enterprise' }) };
    const back = fromHash(toHash(s));
    expect(back?.name).toBe('Shared');
    expect(back?.config).toEqual(s.config);
    expect(fromHash('#theme=@@@')).toBeNull();
    expect(fromHash('')).toBeNull();
  });
});

import { zoomAt, clampZoom, MIN_ZOOM, MAX_ZOOM } from './viewport';
describe('viewport', () => {
  it('keeps the point under the cursor fixed while zooming', () => {
    const v = zoomAt({ x: 40, y: -20, z: 1 }, 2, 300, 200);
    expect((300 - v.x) / v.z).toBeCloseTo(300 - 40);
    expect((200 - v.y) / v.z).toBeCloseTo(200 + 20);
  });
  it('clamps the zoom range', () => {
    expect(clampZoom(100)).toBe(MAX_ZOOM);
    expect(clampZoom(0)).toBe(MIN_ZOOM);
  });
});

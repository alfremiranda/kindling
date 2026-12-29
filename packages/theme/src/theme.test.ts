import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import {
  generateTheme, resolveConfig, toCSS, toDTCG, toFigmaVariables, toThemeCode, toShortCode, parseThemeCode, themeConfigSchema, themeCodeSchema,
  resolveTokens, defaultSources, PRESETS, PRESET_IDS, RADII, ThemeConfigError, type PresetId,
} from './index.js';

const decl = (css: string, name: string, mode: 'light' | 'dark' = 'light'): string | undefined => {
  const block = mode === 'dark' ? css.slice(css.indexOf('[data-theme="dark"]'), css.indexOf('[data-theme="light"]')) : css.slice(0, css.indexOf('[data-theme="dark"]'));
  const m = block.match(new RegExp(`^\\s*--ds-${name}: (.*);$`, 'm'));
  // the dark block lists only what differs from :root, so a token missing there is the light value
  return m?.[1] ?? (mode === 'dark' ? decl(css, name, 'light') : undefined);
};
const px = (css: string, name: string): number => Number(decl(css, name));

describe('config', () => {
  it('fills a partial config from its preset, default when none', () => {
    expect(resolveConfig()).toEqual({ ...PRESETS.default });
    expect(resolveConfig({ preset: 'playful', accent: '#112233' })).toMatchObject({ preset: 'playful', accent: '#112233', radius: 'full', neutral: 'tint', fonts: { heading: 'Fraunces', body: 'DM Sans' } });
  });
  it('lower-cases hex and expands three digits', () => {
    expect(resolveConfig({ accent: '#ABC' }).accent).toBe('#aabbcc');
  });
  it.each([
    [{ accent: 'blue' }, /accent must be a hex/],
    [{ neutral: 'warm' as never }, /neutral must be one of/],
    [{ radius: 'huge' as never }, /radius must be one of/],
    [{ scale: 89 }, /scale must be between 90 and 110/],
    [{ scale: 111 }, /scale must be between 90 and 110/],
    [{ shadow: 'deep' as never }, /shadow must be one of/],
    [{ fonts: { body: 'Comic Sans' } }, /fonts.body must be one of/],
    [{ status: { danger: 'red' } }, /status.danger must be a hex/],
    [{ preset: 'wild' as never }, /preset must be one of/],
  ])('rejects %j', (bad, message) => {
    expect(() => resolveConfig(bad)).toThrow(ThemeConfigError);
    expect(() => resolveConfig(bad)).toThrow(message);
  });
});

describe('the default preset', () => {
  it('changes nothing: no notes, no findings, the source graph untouched', () => {
    const theme = generateTheme();
    expect(theme.notes).toEqual([]);
    expect(theme.findings).toEqual({ failures: [], warnings: [] });
    expect(toDTCG(theme)).toEqual(defaultSources);
  });
  it('does not mutate the sources it was given', () => {
    const before = JSON.stringify(defaultSources);
    generateTheme({ preset: 'playful', accent: '#ff0066', scale: 110 });
    expect(JSON.stringify(defaultSources)).toBe(before);
  });
});

describe('scale', () => {
  const at = (scale: number) => toCSS(generateTheme({ scale }));
  it.each([90, 95, 105, 110])('never changes the 44 px touch target or a border width, at %i %%', (scale) => {
    const css = at(scale);
    expect(px(css, 'size-touch-target')).toBe(44);
    for (const t of ['size-border-default', 'size-border-strong', 'size-border-focus']) expect(px(css, t)).toBe(px(toCSS(generateTheme()), t));
  });
  it('never takes the 24 px target minimum (SC 2.5.8) below 24, and says so', () => {
    const theme = generateTheme({ scale: 90 });
    const css = toCSS(theme);
    expect(px(css, 'size-touch-min')).toBe(24);
    expect(px(css, 'size-component-xs')).toBe(24);
    expect(theme.notes.join(' ')).toMatch(/size\/24 is shared by size\/component\/xs and size\/touch\/min/);
  });
  it('multiplies sizes, spacing, type sizes and line heights', () => {
    const base = toCSS(generateTheme());
    const up = at(110);
    expect(px(up, 'size-component-md')).toBe(Math.round(px(base, 'size-component-md') * 1.1));
    expect(px(up, 'spacing-inline-lg')).toBe(Math.round(px(base, 'spacing-inline-lg') * 1.1));
    expect(px(up, 'typography-size-body-md')).toBe(Math.round(px(base, 'typography-size-body-md') * 1.1));
    expect(px(up, 'typography-line-height-body-md')).toBe(Math.round(px(base, 'typography-line-height-body-md') * 1.1));
  });
  it('scales a text size and its line height together, so no step goes tighter than it was', () => {
    for (const scale of [90, 110]) {
      const css = at(scale);
      const base = toCSS(generateTheme());
      for (const k of ['body-sm', 'body-md', 'heading-lg']) {
        expect(px(css, `typography-line-height-${k}`) / px(css, `typography-size-${k}`)).toBeGreaterThanOrEqual((px(base, `typography-line-height-${k}`) / px(base, `typography-size-${k}`)) * 0.95);
      }
    }
  });
  it('is monotonic: a larger scale never gives a smaller component', () => {
    const sizes = [90, 95, 100, 105, 110].map((s) => px(at(s), 'size-component-md'));
    expect(sizes).toEqual([...sizes].sort((a, b) => a - b));
  });
});

describe('radius', () => {
  it.each(Object.entries(RADII))('%s sets control, container, surface and indicator', (id, r) => {
    const css = toCSS(generateTheme({ radius: id as never }));
    expect([px(css, 'radius-control'), px(css, 'radius-container'), px(css, 'radius-surface'), px(css, 'radius-indicator')]).toEqual([...r.values, r.indicator]);
  });
  it('keeps the indicator at 0 for none and never full', () => {
    expect(RADII.none.indicator).toBe(0);
    for (const r of Object.values(RADII)) expect(r.indicator).toBeLessThanOrEqual(4);
  });
  it('radius/control-multiline is the control radius capped at the container radius, so a Textarea is never a pill', () => {
    for (const [id, r] of Object.entries(RADII)) expect(px(toCSS(generateTheme({ radius: id as never })), 'radius-control-multiline')).toBe(Math.min(r.values[0], r.values[1]));
    expect(px(toCSS(generateTheme({ radius: 'full' })), 'radius-control-multiline')).toBe(20);
  });
  it('radius/full (pills) is untouched by every radius', () => {
    for (const id of Object.keys(RADII)) expect(px(toCSS(generateTheme({ radius: id as never })), 'radius-full')).toBe(9999);
  });
  it('the radius primitives are consumed only by the semantic corner each one stands for', () => {
    const consumers = (primitive: string) => {
      const found: string[] = [];
      const walk = (t: unknown, path: string[]) => {
        if (typeof t !== 'object' || t === null) return;
        const o = t as Record<string, unknown>;
        if ('$value' in o) { if (JSON.stringify(o.$value) === JSON.stringify(`{primitive.radius.${primitive}}`) || JSON.stringify(o.$extensions ?? '').includes(`{primitive.radius.${primitive}}`)) found.push(path.join('/')); return; }
        for (const [k, v] of Object.entries(o)) if (!k.startsWith('$')) walk(v, [...path, k]);
      };
      for (const tree of [defaultSources.semantic, defaultSources.component, defaultSources.layout]) walk(tree, []);
      return found;
    };
    expect(consumers('6')).toEqual(['radius/control']);
    expect(consumers('12')).toEqual(['radius/container']);
    expect(consumers('16')).toEqual(['radius/surface']);
    expect(consumers('4')).toEqual(['radius/indicator']);
    expect(consumers('multiline')).toEqual(['radius/control-multiline']);
  });
});

describe('shadow and fonts', () => {
  it('flat makes the three shadow colours transparent in both modes', () => {
    const css = toCSS(generateTheme({ shadow: 'flat' }));
    for (const n of ['soft', 'medium', 'strong']) { expect(decl(css, `color-shadow-${n}`)).toBe('#00000000'); expect(decl(css, `color-shadow-${n}`, 'dark')).toBe('#00000000'); }
  });
  it('strong multiplies the alpha by 1.7, capped at 0.9', () => {
    const css = toCSS(generateTheme({ shadow: 'strong' }));
    expect(decl(css, 'color-shadow-soft')).toBe('#00000023'); // 0.08 × 1.7 = 0.136 → 34.7 → 0x23
    expect(decl(css, 'color-shadow-strong', 'dark')).toBe('#000000d0'); // 0.48 × 1.7 = 0.816 → 208 → 0xd0
  });
  it('soft is today\'s shadow', () => {
    expect(toCSS(generateTheme({ shadow: 'soft' }))).toBe(toCSS(generateTheme()));
  });
  it('sets the body and heading families, quoted when they have a space', () => {
    const css = toCSS(generateTheme({ fonts: { heading: 'Source Sans 3', body: 'DM Sans' } }));
    expect(decl(css, 'typography-family-display')).toBe('"Source Sans 3"');
    expect(decl(css, 'typography-family-sans')).toBe('"DM Sans"');
    expect(decl(css, 'typography-family-mono')).toBe('"Geist Mono"');
  });
});

describe('colour', () => {
  it('names an accent that is too light and keeps it exactly at a lighter step', () => {
    const theme = generateTheme({ accent: '#ffd400' });
    expect(theme.notes.join('\n')).toMatch(/accent #ffd400 reaches only [\d.]+:1 on gray\/50.*kept exactly at step \d+ and step 600 is a darker shade/);
    expect(theme.ramps.brand).toContain('#ffd400');
    expect(theme.findings.failures).toEqual([]);
  });
  it('keeps an accent that is dark enough exactly at step 600', () => {
    const theme = generateTheme({ accent: '#7c3aed' });
    expect(theme.ramps.brand[6]).toBe('#7c3aed');
  });
  it('generates six ramps of twelve steps that get darker', async () => {
    const { lum: luminance } = await import('@kindling-ds/tokens/rules/contrast.js');
    const theme = generateTheme({ accent: '#e11d48', neutral: 'slate' });
    for (const ramp of Object.values(theme.ramps)) {
      expect(ramp).toHaveLength(12);
      const l = ramp.map(luminance);
      expect([...l].sort((a, b) => b - a)).toEqual(l);
    }
  });
  it('the semantic aliases follow: action/primary/default is the generated step 600 in light', () => {
    const theme = generateTheme({ accent: '#7c3aed' });
    const t = resolveTokens(theme.sources, 'ds', { semantic: 'light', layout: 'desktop', motion: 'default' }).find((x) => x.name === '--ds-color-action-primary-default');
    expect(t?.$value).toBe(theme.ramps.brand[6]);
  });
  it('a non-Kindling neutral replaces the two literal greys and says so', () => {
    const theme = generateTheme({ neutral: 'stone' });
    expect(theme.notes.join('\n')).toMatch(/stone neutral replaces two literal greys/);
    expect(theme.findings.failures).toEqual([]);
  });
});

describe('presets', () => {
  it.each(PRESET_IDS)('%s generates, validates and differs from default only where it should', (preset) => {
    const theme = generateTheme({ preset: preset as PresetId });
    expect(theme.findings.failures).toEqual([]);
    if (preset !== 'default') expect(toCSS(theme)).not.toBe(toCSS(generateTheme()));
  });
});

describe('outputs', () => {
  it('toCSS carries dark mode, the light island and the device blocks', () => {
    const css = toCSS(generateTheme({ preset: 'enterprise' }));
    expect(css).toContain('[data-theme="dark"] {');
    expect(css).toContain('[data-theme="light"] {');
    expect(css).toContain('@media (min-width: 768px)');
    expect(css).toContain(':root[data-device="tablet"]');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
  });
  it('toFigmaVariables lists only what differs from Kindling, in Figma names', () => {
    expect(toFigmaVariables(generateTheme())).toEqual({ version: 1, collection: 'Primitives', variables: [], semanticOverrides: [], layoutOverrides: [] });
    const p = toFigmaVariables(generateTheme({ preset: 'playful' }));
    expect(p.variables.map((v) => v.name)).toContain('color/brand/600');
    expect(p.variables.find((v) => v.name === 'color/brand/600')).toMatchObject({ type: 'COLOR', value: '#a43ad6' });
    expect(p.variables.map((v) => v.name)).toContain('radius/6');
    expect(p.semanticOverrides.map((o) => o.name)).toEqual(expect.arrayContaining(['typography/family/sans', 'typography/family/display', 'color/shadow/soft']));
    expect(p.layoutOverrides.length).toBeGreaterThan(0);
    for (const v of p.variables) expect(v.name).not.toMatch(/^primitive/);
  });
  it('toFigmaVariables full lists every variable a theme can change, identical in shape for any theme', () => {
    const a = toFigmaVariables(generateTheme(), undefined, { full: true });
    const b = toFigmaVariables(generateTheme({ preset: 'playful' }), undefined, { full: true });
    expect(a.variables.map((v) => v.name)).toEqual(b.variables.map((v) => v.name));
    expect(a.semanticOverrides.map((o) => o.name)).toEqual(b.semanticOverrides.map((o) => o.name));
    expect(a.layoutOverrides.map((o) => o.name)).toEqual(b.layoutOverrides.map((o) => o.name));
    expect(a.variables.length).toBeGreaterThan(80);
    expect(a.semanticOverrides).toHaveLength(7);
    expect(a.variables.find((v) => v.name === 'color/brand/600')).toBeDefined();
  });
});

describe('theme code', () => {
  const ajv = new Ajv2020({ strict: false });
  ajv.addSchema(themeConfigSchema);
  const validCode = ajv.compile(themeCodeSchema);
  const validConfig = ajv.compile(themeConfigSchema);
  it.each(PRESET_IDS)('round-trips %s and validates against both schemas', (preset) => {
    const theme = generateTheme({ preset: preset as PresetId });
    const code = toThemeCode(theme, 'Mine');
    expect(validConfig(code.config), JSON.stringify(validConfig.errors)).toBe(true);
    expect(validCode(code), JSON.stringify(validCode.errors)).toBe(true);
    const back = parseThemeCode(JSON.stringify(code));
    expect(back.name).toBe('Mine');
    expect(toCSS(back.theme)).toBe(toCSS(theme));
  });
  it.each(PRESET_IDS)('reads the short flat code Studio copies (%s), also with a changed status colour', (preset) => {
    const theme = generateTheme({ preset: preset as PresetId, status: { danger: '#aa0000' } });
    const { preset: _p, ...config } = theme.config;
    const short = toShortCode({ ...config } as typeof theme.config);
    expect(JSON.parse(short).status).toEqual({ danger: '#AA0000' });
    const back = parseThemeCode(short);
    expect(back.theme.config).toMatchObject(config);
    expect(toCSS(back.theme)).toBe(toCSS(generateTheme(config)));
    expect(toFigmaVariables(back.theme, undefined, { full: true })).toEqual(toFigmaVariables(generateTheme(config), undefined, { full: true }));
  });
  it('rejects a short code with corners that are not one of the set', () => {
    expect(() => parseThemeCode('{"kindling":"theme/1","corners":7}')).toThrow(/corners must be one of/);
  });
  it('rejects what is not a theme code', () => {
    expect(() => parseThemeCode('{')).toThrow(/not valid JSON/);
    expect(() => parseThemeCode({ kindling: 'theme/2' })).toThrow(/theme\/1/);
    expect(parseThemeCode({ kindling: 'theme/1' }).theme.config).toMatchObject(generateTheme().config); // the short form with nothing set is the default theme
    expect(() => parseThemeCode({ kindling: 'theme/1', config: 5 })).toThrow(/no config/);
    const code = toThemeCode(generateTheme({ accent: '#7c3aed' }));
    expect(() => parseThemeCode({ ...code, primitives: { ...code.primitives, brand: code.primitives.gray } })).toThrow(/do not match/);
  });
  it('the schemas reject a config outside the ranges', () => {
    expect(validConfig({ ...PRESETS.default, scale: 120 })).toBe(false);
    expect(validConfig({ ...PRESETS.default, accent: 'blue' })).toBe(false);
    expect(validConfig({ ...PRESETS.default, fonts: { heading: 'Inter', body: 'Papyrus' } })).toBe(false);
  });
});

describe('the engine runs in a browser', () => {
  it('src/ uses no Node API', () => {
    const dir = resolve(process.cwd(), 'src');
    const offenders = readdirSync(dir)
      .filter((f) => f.endsWith('.ts') && !f.endsWith('.test.ts'))
      .filter((f) => /from ['"]node:|require\(|process\.|__dirname|Buffer\b|\bfs\b/.test(readFileSync(join(dir, f), 'utf8')));
    expect(offenders).toEqual([]);
  });
});

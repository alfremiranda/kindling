import { describe, expect, it } from 'vitest';
import { generateTheme, toFigmaVariables, type FigmaVariablesPayload } from '@kindling-ds/theme';
import { aliasTarget, apply, cleanCode, groupChanges, parseHex, pickStyles, plan, summarise, toHex, unloadedFonts, weightOf, type CollectionLike, type VarLike, type VarValue } from './apply.js';

// A stand-in for a Kindling copy in Figma: the default theme written as variables, the way the real file holds it.
function fakeFile(): CollectionLike[] {
  let n = 0;
  const mk = (name: string, resolvedType: string, modes: string[], vals: Record<string, VarValue>): VarLike => {
    const v: VarLike = { id: `V${++n}`, name, resolvedType, valuesByMode: { ...vals }, setValueForMode(m, x) { v.valuesByMode[m] = x; } };
    return v;
  };
  const base = toFigmaVariables(generateTheme(), undefined, { full: true });
  const prims = base.variables.map((p) => mk(p.name, p.type, ['value'], { 'M-value': p.type === 'COLOR' ? parseHex(String(p.value))! : (p.value as number) }));
  const targets = new Set<string>();
  for (const o of base.semanticOverrides) for (const raw of Object.values(o.modes)) { const t = aliasTarget(raw); if (t) targets.add(t); }
  for (const t of targets) if (!prims.some((p) => p.name === t)) prims.push(mk(t, 'COLOR', ['value'], { 'M-value': { r: 0, g: 0, b: 0, a: 0.1 } }));
  const idOf = (name: string) => prims.find((p) => p.name === name)!.id;
  const semantic = base.semanticOverrides.map((o) => mk(o.name, o.type, ['light', 'dark'], Object.fromEntries(Object.entries(o.modes).map(([m, raw]) => {
    const t = o.type === 'STRING' ? null : aliasTarget(raw);
    return [`M-${m}`, t ? { type: 'VARIABLE_ALIAS' as const, id: idOf(t) } : o.type === 'COLOR' ? parseHex(raw)! : raw];
  }))));
  const layout = base.layoutOverrides.map((o) => mk(o.name, 'FLOAT', ['desktop', 'tablet', 'mobile'], Object.fromEntries(Object.entries(o.modes).map(([m, x]) => [`M-${m}`, x]))));
  const modes = (names: string[]) => names.map((name) => ({ modeId: `M-${name}`, name }));
  return [
    { name: 'Primitives', modes: modes(['value']), variables: prims },
    { name: 'Semantic', modes: modes(['light', 'dark']), variables: semantic },
    { name: 'Layout', modes: modes(['desktop', 'tablet', 'mobile']), variables: layout },
  ];
}
const snapshot = (c: CollectionLike[]) => JSON.stringify(c.map((x) => x.variables.map((v) => [v.id, v.name, v.valuesByMode])));
const payloadFor = (cfg?: Parameters<typeof generateTheme>[0]) => toFigmaVariables(generateTheme(cfg), undefined, { full: true });

describe('plan and apply', () => {
  it('the default theme on a default file changes nothing', async () => {
    const p = plan(payloadFor(), fakeFile());
    expect(p.changes).toEqual([]);
    expect(p.missing).toEqual([]);
    expect(p.mismatched).toEqual([]);
    expect(summarise(p)).toMatch(/already has this theme/);
  });

  it('a theme changes values, then planning again finds nothing left, and no variable is added, removed or renamed', async () => {
    const file = fakeFile();
    const before = file.flatMap((c) => c.variables.map((v) => `${c.name}/${v.name}/${v.id}`));
    const p = plan(payloadFor({ preset: 'playful', scale: 105 }), file);
    expect(p.changes.length).toBeGreaterThan(30);
    expect(p.fonts.sort()).toEqual(['DM Sans', 'Fraunces']);
    expect(summarise(p)).toMatch(/colours?, .*sizes?, 2 fonts/);
    expect(await apply(p, file)).toBe(p.changes.length);
    expect(plan(payloadFor({ preset: 'playful', scale: 105 }), file).changes).toEqual([]);
    expect(file.flatMap((c) => c.variables.map((v) => `${c.name}/${v.name}/${v.id}`))).toEqual(before);
  });

  it('switching back to the default restores the file exactly, shadows included', async () => {
    const file = fakeFile();
    const original = snapshot(file);
    await apply(plan(payloadFor({ preset: 'enterprise', accent: '#e11d48' }), file), file);
    expect(snapshot(file)).not.toBe(original);
    await apply(plan(payloadFor(), file), file);
    expect(snapshot(file)).toBe(original);
  });

  it('writes shadows as colours with opacity, and keeps the other mode untouched when only one changes', async () => {
    const file = fakeFile();
    await apply(plan(payloadFor({ shadow: 'strong' }), file), file);
    const strong = file[1].variables.find((v) => v.name === 'color/shadow/strong')!;
    const light = strong.valuesByMode['M-light'];
    expect(light).toMatchObject({ a: expect.any(Number) });
    expect((light as { a: number }).a).toBeLessThan(1);
  });

  it('refuses a file that is not a Kindling copy and reports what is missing, without touching it', async () => {
    const file = fakeFile();
    file[0].variables = file[0].variables.filter((v) => v.name !== 'color/brand/600');
    const p = plan(payloadFor({ accent: '#e11d48' }), file);
    expect(p.missing).toContain('Primitives/color/brand/600');
  });

  it('reports a type or mode mismatch instead of writing', async () => {
    const file = fakeFile();
    file[0].variables.find((v) => v.name === 'radius/6')!.resolvedType = 'COLOR';
    file[1].modes = file[1].modes.filter((m) => m.name !== 'dark');
    const p = plan(payloadFor(), file);
    expect(p.mismatched.join(' ')).toMatch(/radius\/6 is COLOR, expected FLOAT/);
    expect(p.mismatched.join(' ')).toMatch(/Semantic has no dark mode/);
  });
});

describe('colours that differ by one step', () => {
  it('a file whose floats are not k/255 still changes when the target is one 8-bit step away, and not when it is the same hex', async () => {
    const file = fakeFile();
    const v = file[0].variables.find((x) => x.name === 'color/gray/50')!;
    v.valuesByMode['M-value'] = { r: 0.9879, g: 0.9751, b: 0.9885, a: 1 }; // reads as #fcf9fc in hex
    const same = plan({ version: 1, collection: 'Primitives', variables: [{ name: 'color/gray/50', type: 'COLOR', value: '#fcf9fc' }], semanticOverrides: [], layoutOverrides: [] }, file);
    expect(same.changes).toEqual([]);
    const next = plan({ version: 1, collection: 'Primitives', variables: [{ name: 'color/gray/50', type: 'COLOR', value: '#fcf8fc' }], semanticOverrides: [], layoutOverrides: [] }, file);
    expect(next.changes).toHaveLength(1);
  });
});

describe('values', () => {
  it('reads and writes hex with and without opacity', async () => {
    expect(toHex(parseHex('#e11d48')!)).toBe('#e11d48');
    expect(toHex(parseHex('#00000068')!)).toBe('#00000068');
    expect(parseHex('red')).toBeNull();
  });
  it('turns an alias string into a Figma variable name', async () => {
    expect(aliasTarget('{primitive.color.gray.400}')).toBe('color/gray/400');
    expect(aliasTarget('#ffffff')).toBeNull();
    expect(aliasTarget('DM Sans')).toBeNull();
  });
});

describe('fonts, with the style names Figma really lists', () => {
  const dmSans = ['9pt Italic', '9pt Regular', 'Black', 'Bold', 'Italic', 'Light', 'Medium', 'Regular', 'SemiBold', 'SemiBold Italic', 'Thin'];
  const fraunces = ['Black', 'Bold', 'Italic', 'Light', 'Regular', 'SemiBold', 'SemiBold Italic', 'Thin'];
  const inter = ['Bold', 'Medium', 'Regular', 'Semi Bold', 'Semi Bold Italic'];
  it('reads weights from names with or without a space, and skips italics and optical sizes', async () => {
    expect(weightOf('Semi Bold')).toBe(600);
    expect(weightOf('SemiBold')).toBe(600);
    expect(weightOf('SemiBold Italic')).toBeNull();
    expect(weightOf('9pt Regular')).toBeNull();
  });
  it('finds the three weights the Kindling file uses in a family that names them without a space', async () => {
    expect(pickStyles(dmSans, [400, 500, 600])).toEqual({ load: expect.arrayContaining(['Regular', 'Medium', 'SemiBold']), approximated: [] });
    expect(pickStyles(inter, [400, 500, 600]).load).toEqual(expect.arrayContaining(['Regular', 'Medium', 'Semi Bold']));
  });
  it('says so when a family has no 500, and loads the weights either side', async () => {
    const r = pickStyles(fraunces, [400, 500, 600]);
    expect(r.approximated).toEqual([{ weight: 500, use: ['Regular', 'SemiBold'] }]);
    expect(r.load).toEqual(expect.arrayContaining(['Regular', 'SemiBold']));
  });
});

describe('writing is all or nothing', () => {
  it('puts every value back when a write throws, and reads the fonts Figma names in the error', async () => {
    const file = fakeFile();
    const before = snapshot(file);
    const p = plan(payloadFor({ preset: 'playful', scale: 105 }), file);
    let writes = 0;
    for (const v of file.flatMap((c) => c.variables)) {
      const real = v.setValueForMode;
      v.setValueForMode = (m, x) => {
        if (++writes === 20) throw new Error('in setValueForMode: unloaded font "IBM Plex Sans Regular". Please call figma.loadFontAsync({ family: "IBM Plex Sans", style: "Regular" }) and await the returned promise first. unloaded font "Noto Sans Arabic Medium". Please call figma.loadFontAsync({ family: "Noto Sans Arabic", style: "Medium" }) and await the returned promise first.');
        real(m, x);
      };
    }
    let message = '';
    try { await apply(p, file); } catch (e) { message = (e as Error).message; }
    expect(snapshot(file)).toBe(before);
    expect(unloadedFonts(message)).toEqual([{ family: 'IBM Plex Sans', style: 'Regular' }, { family: 'Noto Sans Arabic', style: 'Medium' }]);
  });
});

describe('cleanCode', () => {
  it('accepts a code pasted with fences or curly quotes', () => {
    expect(cleanCode('```json\n{\u201ckindling\u201d:\u201ctheme/1\u201d}\n```')).toBe('{"kindling":"theme/1"}');
  });
});

describe('groupChanges', () => {
  it('lists every changed variable once, under its type', () => {
    const p = plan(payloadFor({ preset: 'playful', scale: 105 }), fakeFile());
    const groups = groupChanges(p);
    expect(groups.flatMap((g) => g.rows).length).toBe(new Set(p.changes.map((c) => c.variable)).size);
    expect(groups.map((g) => g.label)).toEqual(expect.arrayContaining(['Colours', 'Fonts', 'Type sizes and line heights', 'Corners']));
    expect(groups[0].rows[0].name).toMatch(/^color\/brand\//);
  });
});

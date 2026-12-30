/**
 * Kindling Theme, the part that decides what to change. Pure: it sees variables through a small interface, so it runs
 * in tests with fakes and in Figma with the real API. Rules it keeps (docs/rulings.md, 2026-11-04): it only changes
 * the VALUE of a variable that already exists. It never creates, renames or deletes one, because that would break every alias.
 */
import type { FigmaVariablesPayload } from '@kindling-ds/theme';

export type Rgba = { r: number; g: number; b: number; a: number };
export type Alias = { type: 'VARIABLE_ALIAS'; id: string };
export type VarValue = Rgba | number | string | boolean | Alias;

export interface VarLike {
  id: string;
  name: string;
  resolvedType: string;
  valuesByMode: Record<string, VarValue>;
  setValueForMode(modeId: string, value: VarValue): void;
}
export interface CollectionLike {
  name: string;
  modes: Array<{ modeId: string; name: string }>;
  variables: VarLike[];
}

export interface Change {
  collection: string;
  variable: string;
  mode: string;
  /** what the preview shows, in words a designer can read */
  from: string;
  to: string;
  /** internal: how to write it */
  modeId: string;
  varId: string;
  value: VarValue;
}
export interface Plan {
  changes: Change[];
  /** variables in the payload that this file does not have: a sign it is not a Kindling copy */
  missing: string[];
  /** variable types or modes that do not match what the payload says */
  mismatched: string[];
  /** font families the theme will set, to be loaded before writing */
  fonts: string[];
  unchanged: number;
}

const HEX = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i;

export function parseHex(hex: string): Rgba | null {
  const m = HEX.exec(hex);
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255, a: m[2] ? parseInt(m[2], 16) / 255 : 1 };
}
export function toHex(c: Rgba): string {
  const h = (x: number) => Math.round(x * 255).toString(16).padStart(2, '0');
  return `#${h(c.r)}${h(c.g)}${h(c.b)}${c.a < 0.999 ? h(c.a) : ''}`;
}
/** `{primitive.color.gray.400}` becomes the Figma name `color/gray/400`; anything else is not an alias. */
export function aliasTarget(v: string): string | null {
  const m = /^\{primitive\.(.+)\}$/.exec(v);
  return m ? m[1].split('.').join('/') : null;
}

const isAlias = (v: unknown): v is Alias => typeof v === 'object' && v !== null && (v as Alias).type === 'VARIABLE_ALIAS';
const isRgba = (v: unknown): v is Rgba => typeof v === 'object' && v !== null && 'r' in v;
// Same colour means the same 8-bit value in every channel: a file's floats need not be k/255 (a tolerance would hide a one-step change).
const q = (x: number) => Math.round(x * 255);
const sameColor = (a: Rgba, b: Rgba) => q(a.r) === q(b.r) && q(a.g) === q(b.g) && q(a.b) === q(b.b) && q(a.a) === q(b.a);

export function plan(payload: FigmaVariablesPayload, collections: CollectionLike[]): Plan {
  const out: Plan = { changes: [], missing: [], mismatched: [], fonts: [], unchanged: 0 };
  const col = (name: string) => collections.find((c) => c.name === name);
  const primitives = col('Primitives');
  const byName = (c: CollectionLike | undefined) => new Map((c?.variables ?? []).map((v) => [v.name, v]));
  const prim = byName(primitives);
  const describe = (v: VarValue | undefined): string => {
    if (v === undefined) return 'nothing';
    if (isAlias(v)) return 'linked';
    if (isRgba(v)) return toHex(v);
    return String(v);
  };

  const consider = (c: CollectionLike, v: VarLike, mode: string, target: VarValue, to: string) => {
    const m = c.modes.find((x) => x.name === mode);
    if (!m) { out.mismatched.push(`${c.name} has no ${mode} mode`); return; }
    const now = v.valuesByMode[m.modeId];
    const same = isAlias(target) && isAlias(now) ? target.id === now.id : isRgba(target) && isRgba(now) ? sameColor(target, now) : target === now;
    if (same) { out.unchanged++; return; }
    out.changes.push({ collection: c.name, variable: v.name, mode, from: describe(now), to, modeId: m.modeId, varId: v.id, value: target });
  };
  const find = (c: CollectionLike | undefined, cname: string, name: string, type: string): VarLike | null => {
    const v = c && byName(c).get(name);
    if (!c || !v) { out.missing.push(`${cname}/${name}`); return null; }
    if (v.resolvedType !== type) { out.mismatched.push(`${cname}/${name} is ${v.resolvedType}, expected ${type}`); return null; }
    return v;
  };

  for (const p of payload.variables) {
    const v = find(primitives, 'Primitives', p.name, p.type);
    if (!v || !primitives) continue;
    const target = p.type === 'COLOR' ? parseHex(String(p.value)) : (p.value as number);
    if (target === null) { out.mismatched.push(`${p.name} has a colour that is not a hex value`); continue; }
    consider(primitives, v, 'value', target, String(p.value));
  }
  const semantic = col('Semantic');
  for (const o of payload.semanticOverrides) {
    const v = find(semantic, 'Semantic', o.name, o.type);
    if (!v || !semantic) continue;
    for (const [mode, raw] of Object.entries(o.modes)) {
      let target: VarValue | null;
      const link = o.type === 'STRING' ? null : aliasTarget(raw);
      if (link) {
        const t = prim.get(link);
        if (!t) { out.missing.push(`Primitives/${link}`); continue; }
        target = { type: 'VARIABLE_ALIAS', id: t.id };
      } else target = o.type === 'COLOR' ? parseHex(raw) : raw;
      if (target === null) { out.mismatched.push(`${o.name} (${mode}) is not a hex colour`); continue; }
      if (o.type === 'STRING' && !out.fonts.includes(raw)) out.fonts.push(raw);
      consider(semantic, v, mode, target, raw);
    }
  }
  const layout = col('Layout');
  for (const o of payload.layoutOverrides) {
    const v = find(layout, 'Layout', o.name, 'FLOAT');
    if (!v || !layout) continue;
    for (const [mode, n] of Object.entries(o.modes)) consider(layout, v, mode, n, String(n));
  }
  return out;
}

/**
 * Writes a plan, all or nothing: if any write throws, every value written so far is put back and the error is rethrown.
 * Call it only when `missing` and `mismatched` are empty. Returns how many values it wrote.
 * `step` runs after each write; code.ts uses it to let the panel repaint and to report progress.
 */
export async function apply(p: Plan, collections: CollectionLike[], step?: (done: number, total: number) => Promise<void> | void): Promise<number> {
  const all = new Map(collections.flatMap((c) => c.variables).map((v) => [v.id, v]));
  const done: Array<{ v: VarLike; modeId: string; old: VarValue }> = [];
  try {
    for (const ch of p.changes) {
      const v = all.get(ch.varId)!;
      done.push({ v, modeId: ch.modeId, old: v.valuesByMode[ch.modeId] });
      v.setValueForMode(ch.modeId, ch.value);
      if (step) await step(done.length, p.changes.length);
    }
  } catch (e) {
    for (const d of done.reverse()) { try { d.v.setValueForMode(d.modeId, d.old); } catch { /* keep restoring the rest */ } }
    throw e;
  }
  return p.changes.length;
}

/** Figma refuses a value change while text bound to the variable uses a font that is not loaded, and names the font in the error. */
export function unloadedFonts(message: string): Array<{ family: string; style: string }> {
  const found = new Map<string, { family: string; style: string }>();
  for (const m of message.matchAll(/loadFontAsync\(\{ family: "([^"]+)", style: "([^"]+)" \}\)/g)) found.set(`${m[1]}|${m[2]}`, { family: m[1], style: m[2] });
  return [...found.values()];
}

/** A readable summary: "14 colours, 3 sizes, 2 fonts". */
export function summarise(p: Plan): string {
  // counted by variable, not by mode: a font set in light and dark is one font
  const kinds = { colour: new Set<string>(), size: new Set<string>(), font: new Set<string>() };
  for (const c of p.changes) (typeof c.value === 'string' ? kinds.font : typeof c.value === 'number' ? kinds.size : kinds.colour).add(c.variable);
  const word = (n: number, w: string) => (n ? `${n} ${w}${n === 1 ? '' : 's'}` : '');
  const parts = [word(kinds.colour.size, 'colour'), word(kinds.size.size, 'size'), word(kinds.font.size, 'font')].filter(Boolean);
  return parts.length ? parts.join(', ') : 'nothing: this file already has this theme';
}

// Fonts. Figma resolves a text style's weight number (400, 500, 600) to a style name of the family, and families name
// weights differently ("Semi Bold" in Inter, "SemiBold" in DM Sans), so styles are matched by weight, never by name.
const NAMED: Record<string, number> = { thin: 100, extralight: 200, light: 300, regular: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900 };
/** The weight a style name stands for, or null for italics and optical-size cuts ("9pt Regular"). */
export function weightOf(style: string): number | null {
  if (/italic|\d/i.test(style)) return null;
  return NAMED[style.replace(/\s+/g, '').toLowerCase()] ?? null;
}
/** Styles to load so that every weight the file uses has one; a weight the family lacks is approximated by its neighbours. */
export function pickStyles(styles: string[], weights: number[]): { load: string[]; approximated: Array<{ weight: number; use: string[] }> } {
  const upright = styles.map((s) => ({ s, w: weightOf(s) })).filter((x): x is { s: string; w: number } => x.w !== null);
  const load = new Set<string>();
  const approximated: Array<{ weight: number; use: string[] }> = [];
  for (const w of weights) {
    const exact = upright.filter((x) => x.w === w);
    if (exact.length) { exact.forEach((x) => load.add(x.s)); continue; }
    const below = upright.filter((x) => x.w < w).sort((a, b) => b.w - a.w)[0];
    const above = upright.filter((x) => x.w > w).sort((a, b) => a.w - b.w)[0];
    const use = [below, above].filter(Boolean).map((x) => x.s);
    use.forEach((u) => load.add(u));
    approximated.push({ weight: w, use });
  }
  return { load: [...load], approximated };
}

/** A code copied from a chat or a document can arrive inside ``` fences or with curly quotes. */
export function cleanCode(text: string): string {
  return text.trim().replace(/^```[a-z]*\s*|\s*```$/gi, '').replace(/[\u201c\u201d]/g, '"');
}

export interface Group {
  label: string;
  rows: Array<{ name: string; from: string; to: string }>;
}
const GROUPS: Array<[string, (variable: string) => boolean]> = [
  ['Colours', (v) => v.startsWith('color/')],
  ['Fonts', (v) => v.startsWith('typography/family/')],
  ['Type sizes and line heights', (v) => v.startsWith('typography/')],
  ['Corners', (v) => v.startsWith('radius/')],
  ['Spacing', (v) => v.startsWith('spacing/')],
  ['Component sizes', (v) => v.startsWith('size/')],
  ['Other', () => true],
];
/** Every change, grouped for the preview: one row per variable (its first changed mode), accent colours first. */
export function groupChanges(p: Plan): Group[] {
  const seen = new Set<string>();
  const groups = GROUPS.map(([label]) => ({ label, rows: [] as Group['rows'] }));
  const brandFirst = [...p.changes].sort((a, b) => Number(b.variable.startsWith('color/brand/')) - Number(a.variable.startsWith('color/brand/')));
  for (const c of brandFirst) {
    if (seen.has(c.variable)) continue;
    seen.add(c.variable);
    groups[GROUPS.findIndex(([, is]) => is(c.variable))].rows.push({ name: c.variable, from: c.from, to: c.to });
  }
  return groups.filter((g) => g.rows.length);
}

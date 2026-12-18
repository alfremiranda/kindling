/**
 * Token graph → CSS, in pure TypeScript. A port of packages/tokens/scripts/build.mjs's `resolveTokens` and
 * `buildTokensCss` with Style Dictionary taken out, so it runs in a browser. The default theme must reproduce
 * `dist/tokens.css` byte for byte (resolve.test.ts): that is the proof the port is faithful.
 *
 * No Node APIs and no DOM: data in (the DTCG source trees), text out.
 */
import { spring as motionSpring } from 'motion';

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
export type Tree = { [key: string]: Json };

/** The five DTCG collections the CSS is built from (packages/tokens/source). */
export interface TokenSources {
  primitives: Tree;
  semantic: Tree;
  component: Tree;
  layout: Tree;
  motion: Tree;
}

export interface CssOptions {
  /** CSS prefix, `kindling.config.json` → prefix. */
  prefix: string;
  /** npm scope shown in the header comment, `kindling.config.json` → scope; the prefix when there is none. */
  scope?: string;
  /** Shown in the header comment, `kindling.config.json` → name. */
  name?: string;
}

export type Collection = 'primitives' | 'semantic' | 'component' | 'layout' | 'motion';

export interface Token {
  path: string[];
  /** `--<prefix>-<path>` */
  name: string;
  $type: string | undefined;
  /** The value after every reference and transform: a string, a number, or a spring pair. */
  $value: string | number | { duration: string; easing: string };
}

type Modes = { semantic: string; layout: string; motion: string };

const isObject = (v: unknown): v is Tree => typeof v === 'object' && v !== null && !Array.isArray(v);
const isToken = (v: unknown): v is Tree => isObject(v) && '$value' in v;
const isRef = (v: unknown): v is string => typeof v === 'string' && /^\{[^}]+\}$/.test(v);

/** Deep merge of DTCG trees: collections share top-level groups (Semantic and Layout both have `typography`). */
function deepMerge(a: Tree, b: Tree): Tree {
  const out: Tree = { ...a };
  for (const [k, v] of Object.entries(b)) {
    const prev = a[k];
    out[k] = isObject(v) && !('$value' in v) && isObject(prev) && !('$value' in prev) ? deepMerge(prev, v) : v;
  }
  return out;
}

/** A deep clone of a DTCG tree with each token's value picked for `mode` from `$extensions.kindling.modes`. */
function pickMode(tree: Tree, mode: string): Tree {
  const out: Tree = {};
  for (const [k, v] of Object.entries(tree)) {
    if (isToken(v)) {
      const modes = (v.$extensions as { kindling?: { modes?: Tree } } | undefined)?.kindling?.modes;
      out[k] = { ...v, $value: modes && mode in modes ? (modes[mode] as Json) : v.$value };
    } else if (isObject(v)) out[k] = pickMode(v, mode);
    else out[k] = v;
  }
  return out;
}

const withAlpha = (hex: string, alpha: number): string => hex.slice(0, 7) + Math.round(alpha * 255).toString(16).padStart(2, '0');

/** Spring → { duration: '350ms', easing: 'linear(…)' } through Motion's generator, the same maths build.mjs uses. */
export function compileSpring({ bounce, duration }: { bounce: number; duration: string | number }): { duration: string; easing: string } {
  const ms = typeof duration === 'number' ? duration : parseFloat(String(duration));
  if (!ms) return { duration: '0ms', easing: 'linear' };
  const str = motionSpring({ keyframes: [0, 1], duration: ms, bounce }).toString(); // "350ms linear(0, 0.26, …)"
  const i = str.indexOf(' ');
  return { duration: str.slice(0, i), easing: str.slice(i + 1) };
}

/** Every token of a merged tree, in tree order, with references and the value transforms applied. */
function resolveTree(tree: Tree, prefix: string): Token[] {
  const byPath = new Map<string, Tree>();
  const order: Array<{ path: string[]; node: Tree }> = [];
  const walk = (node: Tree, path: string[]) => {
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith('$')) continue;
      if (isToken(v)) {
        byPath.set([...path, k].join('.'), v);
        order.push({ path: [...path, k], node: v });
      } else if (isObject(v)) walk(v, [...path, k]);
    }
  };
  walk(tree, []);

  const memo = new Map<string, Token['$value']>();
  const valueOf = (path: string, seen: string[] = []): Token['$value'] => {
    const hit = memo.get(path);
    if (hit !== undefined) return hit;
    if (seen.includes(path)) throw new Error(`reference loop at ${path}`);
    const node = byPath.get(path);
    if (!node) throw new Error(`dangling reference ${path}`);
    const out = transform(node, (ref) => valueOf(ref.slice(1, -1), [...seen, path]));
    memo.set(path, out);
    return out;
  };
  const transform = (node: Tree, resolve: (ref: string) => Token['$value']): Token['$value'] => {
    const raw = node.$value;
    const type = node.$type as string | undefined;
    const deref = (v: Json): Json => (isRef(v) ? (resolve(v) as Json) : v);
    if (isRef(raw)) return resolve(raw);
    if (type === 'color' && isObject(raw) && 'alpha' in raw) return withAlpha(String(deref(raw.base as Json)), Number(raw.alpha));
    if (type === 'spring' && isObject(raw) && 'bounce' in raw) return compileSpring({ bounce: Number(raw.bounce), duration: deref(raw.duration as Json) as unknown as string | number });
    if (type === 'duration') return typeof raw === 'number' ? `${raw}ms` : (raw as unknown as string);
    if (type === 'cubicBezier') return Array.isArray(raw) ? `cubic-bezier(${raw.join(', ')})` : (raw as unknown as string);
    return raw as Token['$value'];
  };

  return order.map(({ path, node }) => ({
    path,
    name: `--${prefix}-${path.join('-')}`,
    $type: node.$type as string | undefined,
    $value: valueOf(path.join('.')),
  }));
}

/** Build the resolved token list for one combination of modes (semantic, layout, motion). */
export function resolveTokens(src: TokenSources, prefix: string, modes: Modes): Token[] {
  const merged = [
    pickMode(src.primitives, 'value'),
    pickMode(src.semantic, modes.semantic),
    pickMode(src.component, 'value'),
    pickMode(src.layout, modes.layout),
    pickMode(src.motion, modes.motion),
  ].reduce(deepMerge, {});
  delete merged.$schema;
  delete merged.$extensions;
  return resolveTree(merged, prefix);
}

const kindlingModes = (tree: Tree): string[] => ((tree.$extensions as { kindling: { modes: string[] } }).kindling.modes);

const collectionOf = (src: TokenSources, t: Token): Collection => {
  const head = t.path[0]!;
  if (head === 'primitive') return 'primitives';
  if (head === 'button' || head === 'icon' || head in src.component) return 'component';
  if (head in src.motion) return 'motion';
  if (head in src.layout && !(head in src.semantic && findIn(src.semantic, t.path))) return 'layout';
  return 'semantic';
};
function findIn(tree: Tree, path: string[]): boolean {
  let n: Json | undefined = tree;
  for (const p of path) {
    n = isObject(n) ? n[p] : undefined;
    if (!n) return false;
  }
  return isObject(n) && '$value' in n;
}

const fmt = (t: Token): string => (typeof t.$value === 'number' ? String(t.$value) : t.$type === 'string' && typeof t.$value === 'string' && /\s/.test(t.$value) ? JSON.stringify(t.$value) : String(t.$value));
/** CSS declarations for one token: springs expand to two custom properties. */
const decls = (t: Token): Array<[string, string]> =>
  t.$type === 'spring' && typeof t.$value === 'object' ? [[`${t.name}-duration`, t.$value.duration], [`${t.name}-easing`, t.$value.easing]] : [[t.name, fmt(t)]];
const css = (t: Token, indent = '  '): string[] => decls(t).map(([n, v]) => `${indent}${n}: ${v};`);
const key = (t: Token): string => JSON.stringify(decls(t));

/**
 * The text of `dist/tokens.css`: light on `:root`, every other mode under `[data-theme]`, the default mode also as a
 * selector for light islands, layout modes mobile-first with `@media (min-width)` and a `[data-device]` override, and
 * reduced motion. A port of buildTokensCss in packages/tokens/scripts/build.mjs.
 */
export function renderCss(src: TokenSources, options: CssOptions): string {
  const { prefix, name = 'Kindling' } = options;
  const scope = options.scope ?? prefix;
  const semanticModes = kindlingModes(src.semantic);
  const layoutModes = kindlingModes(src.layout);
  const motionModes = kindlingModes(src.motion);
  const resolve = (m: Partial<Modes> = {}) => resolveTokens(src, prefix, { semantic: semanticModes[0]!, layout: layoutModes[0]!, motion: motionModes[0]!, ...m });

  // Layout modes ordered by breakpoint, smallest first. The smallest is the :root base and the rest are min-width additions.
  const bp = Object.fromEntries(resolve().filter((t) => t.path[0] === 'layout' && t.path[1] === 'breakpoint').map((t) => [t.path[2]!, Number(t.$value)]));
  const ordered = [...layoutModes].sort((a, b) => (bp[a] ?? 0) - (bp[b] ?? 0));
  const baseMode = ordered[0]!;
  const base = resolve({ layout: baseMode });
  const byCol: Record<Collection, Token[]> = { primitives: [], semantic: [], component: [], layout: [], motion: [] };
  for (const t of base) byCol[collectionOf(src, t)].push(t);

  const lines: string[] = [];
  lines.push(`/* Generated by @${scope}/tokens — do not edit. Source: Figma "${name}" → packages/tokens/source/*.json */`);
  lines.push(`:root {`);
  lines.push(`  /* primitives (never consumed by components — AGENTS.md R1) */`);
  for (const t of byCol.primitives) lines.push(...css(t));
  lines.push(`  /* semantic — ${semanticModes[0]} */`);
  for (const t of byCol.semantic) lines.push(...css(t));
  lines.push(`  /* component */`);
  for (const t of byCol.component) lines.push(...css(t));
  lines.push(`  /* layout — ${baseMode} (base); ${ordered.slice(1).join(' and ')} add with @media (min-width) below */`);
  for (const t of byCol.layout) lines.push(...css(t));
  lines.push(`  /* motion — ${motionModes[0]} */`);
  for (const t of byCol.motion) lines.push(...css(t));
  lines.push(`  color-scheme: ${semanticModes[0]};`);
  lines.push(`}`);

  // other semantic modes
  const baseVal = new Map(base.map((t) => [t.name, key(t)]));
  const changed = (all: Token[], col: Collection) => all.filter((x) => collectionOf(src, x) === col && baseVal.get(x.name) !== key(x));
  for (const mode of semanticModes.slice(1)) {
    const all = resolve({ semantic: mode, layout: baseMode });
    lines.push(`\n[data-theme="${mode}"] {`);
    for (const t of [...changed(all, 'semantic'), ...changed(all, 'component')]) lines.push(...css(t));
    lines.push(`  color-scheme: ${mode};`);
    lines.push(`}`);
  }
  // The default mode is also a selector, so a light island inside a dark subtree re-declares the light values.
  const defaultMode = semanticModes[0]!;
  const modeSensitive = new Set<string>();
  for (const mode of semanticModes.slice(1)) {
    const all = resolve({ semantic: mode, layout: baseMode });
    for (const t of [...changed(all, 'semantic'), ...changed(all, 'component')]) modeSensitive.add(t.name);
  }
  lines.push(`\n[data-theme="${defaultMode}"] {`);
  for (const t of [...byCol.semantic, ...byCol.component]) if (modeSensitive.has(t.name)) lines.push(...css(t));
  lines.push(`  color-scheme: ${defaultMode};`);
  lines.push(`}`);

  // devices (layout), mobile-first: each larger mode is a cumulative @media (min-width) block holding only the tokens
  // that differ from the mode one step below it.
  const layoutOf = (all: Token[]) => all.filter((x) => collectionOf(src, x) === 'layout');
  const byMode: Record<string, Token[]> = {};
  for (const mode of ordered) byMode[mode] = layoutOf(mode === baseMode ? base : resolve({ layout: mode }));
  const valueIn = (mode: string) => new Map(byMode[mode]!.map((t) => [t.name, key(t)]));
  for (let i = 1; i < ordered.length; i++) {
    const before = valueIn(ordered[i - 1]!);
    const diff = byMode[ordered[i]!]!.filter((t) => before.get(t.name) !== key(t));
    lines.push(`\n@media (min-width: ${bp[ordered[i]!] ?? 0}px) {\n  :root {`);
    for (const t of diff) lines.push(...css(t, '    '));
    lines.push(`  }\n}`);
  }
  // `[data-device="x"]` forces a mode and must win over the media blocks: `:root[data-device]` (0,2,0), and each block
  // carries every token that varies across any pair of modes, at that mode's value.
  const varies = new Set<string>();
  const first = valueIn(ordered[0]!);
  for (const mode of ordered.slice(1)) for (const t of byMode[mode]!) if (first.get(t.name) !== key(t)) varies.add(t.name);
  for (const mode of ordered) {
    lines.push(`\n:root[data-device="${mode}"] {`);
    for (const t of byMode[mode]!) if (varies.has(t.name)) lines.push(...css(t));
    lines.push(`}`);
  }
  // motion schemes (opt-in, data-motion-scheme), then reduced motion after them so it always wins
  for (const mode of motionModes.slice(1).filter((m) => m !== 'reduced')) {
    const diff = changed(resolve({ motion: mode }), 'motion');
    lines.push(`\n[data-motion-scheme="${mode}"] {`);
    for (const t of diff) lines.push(...css(t));
    lines.push(`}`);
  }
  if (motionModes.includes('reduced')) {
    const diff = changed(resolve({ motion: 'reduced' }), 'motion');
    lines.push(`\n@media (prefers-reduced-motion: reduce) {\n  :root, [data-motion-scheme] {`);
    for (const t of diff) lines.push(...css(t, '    '));
    lines.push(`  }\n}`);
    lines.push(`[data-motion="reduced"], [data-motion="reduced"] [data-motion-scheme] {`);
    for (const t of diff) lines.push(...css(t));
    lines.push(`}`);
  }
  return lines.join('\n') + '\n';
}

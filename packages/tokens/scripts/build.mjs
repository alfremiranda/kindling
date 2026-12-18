#!/usr/bin/env node
/**
 * Kindling token build — Style Dictionary v4.
 *
 * Input:  source/*.json (DTCG, one file per Figma collection or style kind; see 04 §2.1)
 * Output: dist/tokens.css · theme.css · tokens.ts · typography.css · effects.css · motion.css (05 §12)
 *
 * Rules honoured here:
 *  - prefix from kindling.config.json (AGENTS.md R0): --<prefix>-… ; primitives as --<prefix>-primitive-…
 *  - size/spacing/radius are emitted UNITLESS numbers (05 F26); consumers wrap them in calc(var() * 1px)
 *  - Semantic modes → [data-theme="light|dark"] blocks; Layout modes → mobile-first: the smallest breakpoint is the :root base, each larger one adds a
 *    cumulative @media (min-width) block (10 D1); Motion reduced → prefers-reduced-motion
 *  - alpha primitives (Figma COMPOSE_COLOR) → 8-digit hex
 *  - durations in ms, easings as cubic-bezier(); springs are { bounce, duration } pairs compiled to a CSS linear() easing
 *    plus a settle duration (P3-motion F1) — `--<p>-spring-<name>-easing` and `--<p>-spring-<name>-duration`
 */
import StyleDictionary from 'style-dictionary';
import { spring as motionSpring } from 'motion';
import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pkg = resolve(here, '..');
const repoRoot = resolve(pkg, '../..');
const check = process.argv.includes('--check');

const configPath = join(repoRoot, 'kindling.config.json');
const config = existsSync(configPath) ? JSON.parse(readFileSync(configPath, 'utf8')) : { prefix: 'ds', modes: ['light', 'dark'], devices: ['desktop', 'tablet', 'mobile'] };
const P = config.prefix;
// The npm scope the packages live under (`@<scope>/tokens`): `scope` in kindling.config.json, or the prefix when there is none.
const S = config.scope ?? config.prefix;
const src = (name) => JSON.parse(readFileSync(join(pkg, 'source', name + '.json'), 'utf8'));
const files = { primitives: src('primitives'), semantic: src('semantic'), component: src('component'), layout: src('layout'), motion: src('motion'), typography: src('typography'), effects: src('effects') };

const semanticModes = files.semantic.$extensions.kindling.modes; // ['light','dark',…]
const layoutModes = files.layout.$extensions.kindling.modes; // ['desktop','tablet','mobile']
const motionModes = files.motion.$extensions.kindling.modes; // ['steady','reduced','lively']: the first is the base scheme, 'reduced' is the reduced-motion override, any other is an opt-in scheme (data-motion-scheme)
const motionSchemes = motionModes.slice(1).filter((m) => m !== 'reduced');
const motionReduced = motionModes.includes('reduced') ? 'reduced' : null;

// ---------- helpers ----------
const cssName = (path) => `--${P}-${path.join('-')}`;
const hexToRgb = (hex) => { const h = hex.replace('#', ''); const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h.slice(0, 6), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const withAlpha = (hex, alpha) => { const a = Math.round(alpha * 255).toString(16).padStart(2, '0'); return hex.slice(0, 7) + a; };
const isRef = (v) => typeof v === 'string' && /^\{[^}]+\}$/.test(v);
const refToCss = (v) => `var(${cssName(v.slice(1, -1).split('.'))})`;

/** Deep merge of DTCG trees — collections share top-level groups (Semantic and Layout both have `typography`). */
function deepMerge(a, b) { const out = { ...a }; for (const [k, v] of Object.entries(b)) { out[k] = v && typeof v === 'object' && !Array.isArray(v) && !('$value' in v) && a[k] && typeof a[k] === 'object' && !('$value' in a[k]) ? deepMerge(a[k], v) : v; } return out; }
/** Deep-clone a DTCG tree and pick the value for `mode` from $extensions.kindling.modes (preprocessor per mode). */
function pickMode(tree, mode) {
  const out = Array.isArray(tree) ? [] : {};
  for (const [k, v] of Object.entries(tree)) {
    if (v && typeof v === 'object' && '$value' in v) {
      const modes = v.$extensions?.kindling?.modes;
      out[k] = { ...v, $value: modes && mode in modes ? modes[mode] : v.$value };
    } else if (v && typeof v === 'object') out[k] = pickMode(v, mode);
    else out[k] = v;
  }
  return out;
}

// ---------- Style Dictionary setup ----------
StyleDictionary.registerTransform({
  name: 'kindling/alpha-color',
  type: 'value',
  transitive: true,
  filter: (t) => t.$type === 'color' && t.$value && typeof t.$value === 'object' && 'alpha' in t.$value,
  transform: (t) => withAlpha(t.$value.base, t.$value.alpha),
});
StyleDictionary.registerTransform({
  name: 'kindling/duration',
  type: 'value',
  filter: (t) => t.$type === 'duration',
  transform: (t) => (typeof t.$value === 'number' ? t.$value + 'ms' : t.$value),
});
StyleDictionary.registerTransform({
  name: 'kindling/bezier',
  type: 'value',
  filter: (t) => t.$type === 'cubicBezier',
  transform: (t) => (Array.isArray(t.$value) ? `cubic-bezier(${t.$value.join(', ')})` : t.$value),
});
/** Spring → { duration: '350ms', easing: 'linear(…)' } via Motion's generator (same maths the presets use at runtime). */
export function compileSpring({ bounce, duration }) {
  const ms = typeof duration === 'number' ? duration : parseFloat(String(duration));
  if (!ms) return { duration: '0ms', easing: 'linear' };
  const str = motionSpring({ keyframes: [0, 1], duration: ms, bounce }).toString(); // "350ms linear(0, 0.26, …)"
  const i = str.indexOf(' ');
  return { duration: str.slice(0, i), easing: str.slice(i + 1) };
}
StyleDictionary.registerTransform({
  name: 'kindling/spring',
  type: 'value',
  transitive: true,
  filter: (t) => t.$type === 'spring',
  transform: (t) => (t.$value && typeof t.$value === 'object' && 'bounce' in t.$value ? compileSpring(t.$value) : t.$value),
});
StyleDictionary.registerTransform({
  name: 'kindling/name-css',
  type: 'name',
  transform: (t) => cssName(t.path),
});
StyleDictionary.registerTransformGroup({ name: 'kindling/css', transforms: ['kindling/alpha-color', 'kindling/duration', 'kindling/bezier', 'kindling/spring', 'kindling/name-css'] });

/** Build the resolved token list for one combination of modes (semantic, layout, motion). */
async function resolveTokens({ semantic = semanticModes[0], layout = layoutModes[0], motion = motionModes[0] } = {}) {
  const tokens = [pickMode(files.primitives, 'value'), pickMode(files.semantic, semantic), pickMode(files.component, 'value'), pickMode(files.layout, layout), pickMode(files.motion, motion)].reduce(deepMerge, {});
  delete tokens.$schema; delete tokens.$extensions;
  const sd = new StyleDictionary({
    tokens,
    log: { verbosity: 'silent', warnings: 'disabled' },
    platforms: { css: { transformGroup: 'kindling/css', files: [] } },
  });
  await sd.hasInitialized;
  const dict = await sd.getPlatformTokens('css');
  return dict.allTokens;
}

const collectionOf = (t) => (t.path[0] === 'primitive' ? 'primitives' : t.path[0] === 'button' || t.path[0] === 'icon' || !!files.component[t.path[0]] ? 'component' : files.motion[t.path[0]] ? 'motion' : files.layout[t.path[0]] && !(files.semantic[t.path[0]] && findIn(files.semantic, t.path)) ? 'layout' : 'semantic');
function findIn(tree, path) { let n = tree; for (const p of path) { n = n?.[p]; if (!n) return false; } return '$value' in n; }
const fmt = (t) => (typeof t.$value === 'number' ? String(t.$value) : t.$type === 'string' && /\s/.test(t.$value) ? JSON.stringify(t.$value) : t.$value);
/** CSS declarations for one token — springs expand to two custom properties (P3-motion D3). */
const decls = (t) => (t.$type === 'spring' ? [[`${t.name}-duration`, t.$value.duration], [`${t.name}-easing`, t.$value.easing]] : [[t.name, fmt(t)]]);
const css = (t, indent = '  ') => decls(t).map(([n, v]) => `${indent}${n}: ${v};`);
const key = (t) => JSON.stringify(decls(t));

// ---------- 1. tokens.css ----------
async function buildTokensCss() {
  // Layout modes ordered by breakpoint, smallest first: mobile, tablet, desktop. The smallest is the :root base
  // and the rest are min-width additions (10-multidevice D1). Breakpoints are constants, so any resolution reads them.
  const bp = Object.fromEntries((await resolveTokens()).filter((t) => t.path[0] === 'layout' && t.path[1] === 'breakpoint').map((t) => [t.path[2], Number(t.$value)]));
  const ordered = [...layoutModes].sort((a, b) => (bp[a] ?? 0) - (bp[b] ?? 0));
  const baseMode = ordered[0];
  const base = await resolveTokens({ layout: baseMode });
  const byCol = { primitives: [], semantic: [], component: [], layout: [], motion: [] };
  for (const t of base) byCol[collectionOf(t)].push(t);
  const lines = [];
  lines.push(`/* Generated by @${S}/tokens — do not edit. Source: Figma "${config.name || 'Kindling'}" → packages/tokens/source/*.json */`);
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
  const changed = (all, col) => all.filter((x) => collectionOf(x) === col && baseVal.get(x.name) !== key(x));
  for (const mode of semanticModes.slice(1)) {
    const all = await resolveTokens({ semantic: mode, layout: baseMode });
    lines.push(`\n[data-theme="${mode}"] {`);
    // A component-tier token (e.g. icon/foreground/default) that aliases a semantic one resolves to a
    // different value per mode too, even though it carries no $extensions.kindling.modes of its own —
    // Style Dictionary resolves its {alias} reference against this mode's semantic tree. Emit both
    // collections here, or a component alias silently freezes at its light-mode value in dark mode.
    for (const t of [...changed(all, 'semantic'), ...changed(all, 'component')]) lines.push(...css(t));
    lines.push(`  color-scheme: ${mode};`);
    lines.push(`}`);
  }
  // The default mode is also a selector, not only the :root base: a light island inside a dark subtree
  // (`<div data-theme="light">` under `[data-theme="dark"]`) inherits the dark custom properties unless it
  // re-declares the light ones, so it carries the same semantic and component values :root does. Only the
  // tokens that differ between modes need it -- the rest are the same everywhere and inherit correctly.
  const defaultMode = semanticModes[0];
  const modeSensitive = new Set();
  for (const mode of semanticModes.slice(1)) {
    const all = await resolveTokens({ semantic: mode, layout: baseMode });
    for (const t of [...changed(all, 'semantic'), ...changed(all, 'component')]) modeSensitive.add(t.name);
  }
  lines.push(`\n[data-theme="${defaultMode}"] {`);
  for (const t of [...byCol.semantic, ...byCol.component]) if (modeSensitive.has(t.name)) lines.push(...css(t));
  lines.push(`  color-scheme: ${defaultMode};`);
  lines.push(`}`);
  // devices (layout), mobile-first (10 D1): the :root block above already carries the smallest breakpoint's
  // values. Each larger mode is a cumulative `@media (min-width)` block holding only the tokens that differ from
  // the mode one step below it, so a token that does not change at a step inherits the previous step's value.
  // Blocks are emitted in ascending width, so at equal specificity the widest matching one wins by source order.
  const layoutOf = (all) => all.filter((x) => collectionOf(x) === 'layout');
  const byMode = {};
  for (const mode of ordered) byMode[mode] = layoutOf(mode === baseMode ? base : await resolveTokens({ layout: mode }));
  const valueIn = (mode) => new Map(byMode[mode].map((t) => [t.name, key(t)]));
  for (let i = 1; i < ordered.length; i++) {
    const before = valueIn(ordered[i - 1]);
    const diff = byMode[ordered[i]].filter((t) => before.get(t.name) !== key(t));
    lines.push(`\n@media (min-width: ${bp[ordered[i]] ?? 0}px) {\n  :root {`);
    for (const t of diff) lines.push(...css(t, '    '));
    lines.push(`  }\n}`);
  }
  // `[data-device="x"]` forces a mode for Storybook and tests (10 D8, 05 F36), even at a conflicting real viewport
  // width, so it must win when both could apply. Media queries add nothing to specificity (0,0,0) regardless of the
  // selector they wrap, so a bare `:root` inside one is only as specific as `:root` itself (0,1,0) -- tying a bare
  // attribute selector `[data-device="x"]` (also 0,1,0) and losing on source order alone, which is exactly what broke.
  // `:root[data-device="x"]` (0,2,0) beats it unconditionally. Because a forced mode has to undo whichever
  // min-width blocks the real viewport has applied, each block carries every token that varies across ANY pair of
  // modes, at that mode's value -- not just the tokens that differ from the base.
  const varies = new Set();
  const first = valueIn(ordered[0]);
  for (const mode of ordered.slice(1)) for (const t of byMode[mode]) if (first.get(t.name) !== key(t)) varies.add(t.name);
  for (const mode of ordered) {
    lines.push(`\n:root[data-device="${mode}"] {`);
    for (const t of byMode[mode]) if (varies.has(t.name)) lines.push(...css(t));
    lines.push(`}`);
  }
  // reduced motion
  for (const mode of motionSchemes) {
    const diff = changed(await resolveTokens({ motion: mode }), 'motion');
    lines.push(`\n[data-motion-scheme="${mode}"] {`);
    for (const t of diff) lines.push(...css(t));
    lines.push(`}`);
  }
  if (motionReduced) {
    // after the schemes, and aimed at scheme elements too, so reduced always wins (a scheme set on a nested element must not undo it)
    const diff = changed(await resolveTokens({ motion: motionReduced }), 'motion');
    lines.push(`\n@media (prefers-reduced-motion: reduce) {\n  :root, [data-motion-scheme] {`);
    for (const t of diff) lines.push(...css(t, '    '));
    lines.push(`  }\n}`);
    lines.push(`[data-motion="${motionReduced}"], [data-motion="${motionReduced}"] [data-motion-scheme] {`);
    for (const t of diff) lines.push(...css(t));
    lines.push(`}`);
  }
  return lines.join('\n') + '\n';
}

// ---------- 2. theme.css (Tailwind v4 @theme) ----------
async function buildThemeCss() {
  const base = await resolveTokens();
  const lines = [`/* Generated by @${S}/tokens — Tailwind v4 theme. Utilities read the CSS custom properties from tokens.css, so modes and devices work unchanged. */`, `@import "./tokens.css";`, `@theme {`];
  const add = (name, ref) => lines.push(`  ${name}: var(${ref});`);
  for (const t of base) {
    const p = t.path;
    if (p[0] === 'color' && p[1] !== 'shadow') add(`--color-${p.slice(1).join('-')}`, t.name);
    if (p[0] === 'spacing' && p[1] === 'inline') add(`--spacing-${p[2]}`, t.name);
    if (p[0] === 'radius' && p.length === 2) add(`--radius-${p[1]}`, t.name);
    if (p[0] === 'typography' && p[1] === 'family') add(`--font-${p[2]}`, t.name);
    if (p[0] === 'duration') add(`--duration-${p[1]}`, t.name);
    if (p[0] === 'easing') add(`--ease-${p[1]}`, t.name);
    if (p[0] === 'spring') { add(`--ease-spring-${p[1]}`, `${t.name}-easing`); add(`--duration-spring-${p[1]}`, `${t.name}-duration`); }
    if (p[0] === 'layout' && p[1] === 'breakpoint' && Number(t.$value) > 0) lines.push(`  --breakpoint-${p[2]}: ${t.$value}px;`);
  }
  lines.push(`}`);
  return lines.join('\n') + '\n';
}

// ---------- 3. tokens.ts ----------
async function buildTokensTs() {
  const base = await resolveTokens();
  const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
  const tree = {};
  for (const t of base) {
    if (t.path[0] === 'primitive') continue; // primitives are not part of the public API (R1)
    let n = tree; const keys = t.path.map((k) => (/^\d/.test(k) ? '_' + k : camel(k)));
    for (const k of keys.slice(0, -1)) n = n[k] = n[k] || {};
    if (t.$type === 'spring') { n[keys[keys.length - 1]] = { duration: { css: `${t.name}-duration`, value: t.$value.duration }, easing: { css: `${t.name}-easing`, value: t.$value.easing } }; continue; }
    n[keys[keys.length - 1]] = { css: t.name, value: t.$value };
  }
  const springs = {};
  for (const [name, tok] of Object.entries(files.motion.spring || {})) {
    const v = tok.$value; const durTok = isRef(v.duration) ? findIn(files.motion, v.duration.slice(1, -1).split('.')) && v.duration.slice(1, -1).split('.').reduce((n, k) => n[k], files.motion) : null;
    springs[name] = { bounce: v.bounce, duration: parseFloat(durTok ? durTok.$value : v.duration), preset: tok.$extensions?.kindling?.figma?.spring, css: { duration: `--${P}-spring-${name}-duration`, easing: `--${P}-spring-${name}-easing` } };
  }
  const ts = `/* Generated by @${S}/tokens — do not edit. */
export const prefix = ${JSON.stringify(P)} as const;
/** The npm scope the packages live under, without the @ (kindling.config.json scope, or the prefix). */
export const scope = ${JSON.stringify(S)} as const;
export type Mode = ${semanticModes.map((m) => JSON.stringify(m)).join(' | ')};
export type Device = ${layoutModes.map((m) => JSON.stringify(m)).join(' | ')};
/** Token map: every semantic, component, layout and motion token → its CSS custom property name and its ${semanticModes[0]}/${layoutModes[0]}/${motionModes[0]} value. */
export const tokens = ${JSON.stringify(tree, null, 2)} as const;
/** Spring pairs for the @${S}/motion presets: Motion's spring({ duration, bounce }) form, plus the CSS names of the compiled linear() easing (P3-motion F1–F2). */
export const springs = ${JSON.stringify(springs, null, 2)} as const;
/** cssVar('color.action.primary.default') → 'var(--${P}-color-action-primary-default)'; a fallback can be passed for unitless sizes. */
export function cssVar(path: string, fallback?: string | number): string {
  const name = \`--${P}-\${path.replace(/\\./g, '-')}\`;
  return fallback === undefined ? \`var(\${name})\` : \`var(\${name}, \${fallback})\`;
}
/** px('size.component.md', 40) → 'calc(var(--${P}-size-component-md, 40) * 1px)' — size tokens are unitless (05 F26). */
export function px(path: string, fallback?: number): string {
  return \`calc(\${cssVar(path, fallback)} * 1px)\`;
}
`;
  return ts;
}

// ---------- 4. typography.css ----------
async function buildTypographyCss() {
  const lines = [`/* Generated by @${S}/tokens — one class per Figma Text Style; sizes/line-heights follow the Layout device tokens via tokens.css. */`];
  for (const [style, sizes] of Object.entries(files.typography.typography)) {
    for (const [size, tok] of Object.entries(sizes)) {
      const v = tok.$value;
      const ls = isRef(v.letterSpacing) ? `calc(${refToCss(v.letterSpacing)} * 1px)` : `${v.letterSpacing}`;
      lines.push(`.${P}-type-${style}-${size} {`);
      lines.push(`  font-family: ${refToCss(v.fontFamily)}, system-ui, sans-serif;`);
      lines.push(`  font-weight: ${refToCss(v.fontWeight)};`);
      lines.push(`  font-size: calc(${refToCss(v.fontSize)} / 16 * 1rem);`);
      lines.push(`  line-height: calc(${refToCss(v.lineHeight)} / 16 * 1rem);`);
      lines.push(`  letter-spacing: ${ls};`);
      lines.push(`}`);
    }
  }
  return lines.join('\n') + '\n';
}

// ---------- 5. effects.css ----------
function buildEffectsCss() {
  const lines = [`/* Generated by @${S}/tokens — elevation and blur from Figma Effect Styles (05 §7). Shadow colours are mode-aware via color/shadow/*. */`, `:root {`];
  for (const [level, tok] of Object.entries(files.effects.elevation)) {
    const parts = tok.$value.map((s) => `${s.inset ? 'inset ' : ''}${s.offsetX}px ${s.offsetY}px ${s.blur}px ${s.spread}px ${refToCss(s.color)}`);
    lines.push(`  --${P}-elevation-${level}: ${parts.length ? parts.join(', ') : 'none'};`);
  }
  for (const [k, tok] of Object.entries(files.effects.effect.blur)) lines.push(`  --${P}-blur-${k}: ${tok.$value}px;`);
  lines.push(`}`);
  for (const level of Object.keys(files.effects.elevation)) lines.push(`.${P}-elevation-${level} { box-shadow: var(--${P}-elevation-${level}); }`);
  lines.push(`.${P}-blur-sm { filter: blur(var(--${P}-blur-sm)); }`);
  lines.push(`.${P}-blur-md { backdrop-filter: blur(var(--${P}-blur-md)); -webkit-backdrop-filter: blur(var(--${P}-blur-md)); }`);
  return lines.join('\n') + '\n';
}

// ---------- 6. motion.css ----------
async function buildMotionCss() {
  const base = await resolveTokens();
  const reduced = await resolveTokens({ motion: motionReduced || motionModes[0] });
  const m = (all) => all.filter((t) => collectionOf(t) === 'motion');
  const lines = [`/* Generated by @${S}/tokens — durations in ms, easings as cubic-bezier(); springs as a settle duration + linear() easing, e.g. transition: transform var(--${P}-spring-gentle-duration) var(--${P}-spring-gentle-easing) (P3-motion F1). */`, `:root {`];
  for (const t of m(base)) lines.push(...css(t));
  lines.push(`}`);
  for (const mode of motionSchemes) {
    lines.push(`[data-motion-scheme="${mode}"] {`);
    for (const t of m(await resolveTokens({ motion: mode }))) lines.push(...css(t));
    lines.push(`}`);
  }
  lines.push(`@media (prefers-reduced-motion: reduce) {`, `  :root, [data-motion-scheme] {`);
  for (const t of m(reduced)) lines.push(...css(t, '    '));
  lines.push(`  }`, `}`);
  lines.push(`[data-motion="reduced"], [data-motion="reduced"] [data-motion-scheme] {`);
  for (const t of m(reduced)) lines.push(...css(t));
  lines.push(`}`);
  return lines.join('\n') + '\n';
}

// ---------- run ----------
const outputs = {
  'tokens.css': await buildTokensCss(),
  'theme.css': await buildThemeCss(),
  'tokens.ts': await buildTokensTs(),
  'typography.css': await buildTypographyCss(),
  'effects.css': buildEffectsCss(),
  'motion.css': await buildMotionCss(),
};
const dist = join(pkg, 'dist');
mkdirSync(dist, { recursive: true });
let drift = 0;
for (const [name, content] of Object.entries(outputs)) {
  const path = join(dist, name);
  if (check) { const cur = existsSync(path) ? readFileSync(path, 'utf8') : ''; if (cur !== content) { drift++; console.error(`✗ ${name} is out of date — run \`bun run build\` in packages/tokens`); } continue; }
  writeFileSync(path, content);
  console.log(`✓ dist/${name} (${content.length} bytes)`);
}
if (check) { if (drift) process.exit(1); console.log('✓ dist is up to date'); }

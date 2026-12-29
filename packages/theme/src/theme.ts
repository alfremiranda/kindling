/**
 * The theme engine: a ThemeConfig in, a regenerated token graph out, deterministic and with no network.
 *
 * It regenerates the Primitives (the six colour ramps, the corner radii, the scaled sizes, spacing and type sizes) and
 * leaves the Semantic and Component layers alone: they alias ramp steps, so swapping the ramps re-themes everything.
 * A handful of Semantic values are literals, not aliases, and a theme has to replace them; they are listed in
 * `SEMANTIC_OVERRIDES` and reported in `notes` so nothing changes silently.
 *
 * Behaviour follows the Studio prototype (claude/studio-proto): the accent rule, the status ramps, the neutrals, the
 * radius table, the scale and the shadow strength.
 */
import { defaultSources } from './defaults.js';
import { contrastFindings } from '@kindling-ds/tokens/rules/contrast.js';
import { fitDisabled, fitSubtle } from './fit.js';
import { genAccent, genNeutral, genStatus, NEUTRAL_IDS, referenceRamps, STATUS_IDS, STEPS } from './ramps.js';
import type { NeutralId, Ramp, StatusId } from './ramps.js';
import { renderCss, resolveTokens } from './resolve.js';
import type { Json, TokenSources, Tree } from './resolve.js';

export { NEUTRAL_IDS, STATUS_IDS, STEPS };
export type { NeutralId, StatusId };

export const RADIUS_IDS = ['none', 'sm', 'md', 'lg', 'full'] as const;
export type RadiusId = (typeof RADIUS_IDS)[number];
export const SHADOW_IDS = ['flat', 'soft', 'strong'] as const;
export type ShadowId = (typeof SHADOW_IDS)[number];
export const PRESET_IDS = ['default', 'minimal', 'playful', 'enterprise'] as const;
export type PresetId = (typeof PRESET_IDS)[number];
/** The curated list: families Google Fonts and Figma both offer. */
export const FONTS = ['Inter', 'DM Sans', 'Manrope', 'IBM Plex Sans', 'Source Sans 3', 'Work Sans', 'Fraunces', 'Lora'] as const;

/** Corner radii: control, container, surface; and the indicator (the checkbox corner: 0, otherwise 2 to 4, never full). */
export const RADII: Record<RadiusId, { values: [number, number, number]; indicator: number }> = {
  none: { values: [0, 0, 0], indicator: 0 },
  sm: { values: [4, 8, 12], indicator: 2 },
  md: { values: [6, 12, 16], indicator: 4 },
  lg: { values: [10, 16, 24], indicator: 4 },
  full: { values: [9999, 20, 28], indicator: 4 },
};

export interface ThemeConfig {
  /** the accent as a six-digit hex */
  accent: string;
  /** a named neutral family; `tint` takes the accent's hue */
  neutral: NeutralId;
  /** each status colour is generated like the accent */
  status: Record<StatusId, string>;
  radius: RadiusId;
  /** a percentage, 90 to 110: multiplies size, spacing and type; the 44 px touch target never changes */
  scale: number;
  shadow: ShadowId;
  fonts: { heading: string; body: string };
  preset?: PresetId;
}

/** Kindling's own ramps put the status colours at step 600: red #cc272e, green #05893e, amber #986600, blue #037bab. */
export const PRESETS: Record<PresetId, Omit<ThemeConfig, 'preset'>> = {
  default: { accent: '#2171cc', neutral: 'kindling', status: { danger: '#cc272e', success: '#05893e', warning: '#986600', info: '#037bab' }, radius: 'md', scale: 100, shadow: 'soft', fonts: { heading: 'Inter', body: 'Inter' } },
  minimal: { accent: '#27272a', neutral: 'pure', status: { danger: '#cc272e', success: '#05893e', warning: '#986600', info: '#037bab' }, radius: 'sm', scale: 95, shadow: 'flat', fonts: { heading: 'Inter', body: 'Inter' } },
  playful: { accent: '#a43ad6', neutral: 'tint', status: { danger: '#cc272e', success: '#05893e', warning: '#986600', info: '#037bab' }, radius: 'full', scale: 105, shadow: 'strong', fonts: { heading: 'Fraunces', body: 'DM Sans' } },
  enterprise: { accent: '#0b6e6e', neutral: 'slate', status: { danger: '#cc272e', success: '#05893e', warning: '#986600', info: '#037bab' }, radius: 'sm', scale: 95, shadow: 'soft', fonts: { heading: 'IBM Plex Sans', body: 'IBM Plex Sans' } },
};

export class ThemeConfigError extends Error {}

const HEX = /^#[0-9a-f]{6}$/i;
const hex6 = (v: string, what: string): string => {
  const h = typeof v === 'string' ? v.trim().toLowerCase() : '';
  const full = /^#[0-9a-f]{3}$/.test(h) ? '#' + [...h.slice(1)].map((c) => c + c).join('') : h;
  if (!HEX.test(full)) throw new ThemeConfigError(`${what} must be a hex colour like #2171cc, got "${v}"`);
  return full;
};
const oneOf = <T extends string>(list: readonly T[], v: string, what: string): T => {
  if (!(list as readonly string[]).includes(v)) throw new ThemeConfigError(`${what} must be one of ${list.join(', ')}, got "${v}"`);
  return v as T;
};

export interface PartialThemeConfig extends Partial<Omit<ThemeConfig, 'status' | 'fonts'>> {
  status?: Partial<Record<StatusId, string>>;
  fonts?: Partial<ThemeConfig['fonts']>;
}

/** Fills a partial config from its preset (default when none), then checks every field. Throws ThemeConfigError. */
export function resolveConfig(input: PartialThemeConfig = {}): ThemeConfig {
  const preset = input.preset ? oneOf(PRESET_IDS, input.preset, 'preset') : 'default';
  const base = PRESETS[preset];
  const scale = input.scale ?? base.scale;
  if (!Number.isFinite(scale) || scale < 90 || scale > 110) throw new ThemeConfigError(`scale must be between 90 and 110, got ${scale}`);
  const fonts = { heading: input.fonts?.heading ?? base.fonts.heading, body: input.fonts?.body ?? base.fonts.body };
  oneOf(FONTS, fonts.heading, 'fonts.heading');
  oneOf(FONTS, fonts.body, 'fonts.body');
  const status = { ...base.status, ...input.status } as Record<StatusId, string>;
  for (const k of STATUS_IDS) status[k] = hex6(status[k], `status.${k}`);
  return {
    accent: hex6(input.accent ?? base.accent, 'accent'),
    neutral: oneOf(NEUTRAL_IDS, input.neutral ?? base.neutral, 'neutral'),
    status,
    radius: oneOf(RADIUS_IDS, input.radius ?? base.radius, 'radius'),
    scale: Math.round(scale),
    shadow: oneOf(SHADOW_IDS, input.shadow ?? base.shadow, 'shadow'),
    fonts,
    ...(input.preset ? { preset } : {}),
  };
}

// ---- editing the token graph ----

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
const isObj = (v: unknown): v is Tree => typeof v === 'object' && v !== null && !Array.isArray(v);

function node(tree: Tree, path: string[]): Tree {
  let n: Json | undefined = tree;
  for (const p of path) n = isObj(n) ? n[p] : undefined;
  if (!isObj(n) || !('$value' in n)) throw new Error(`token ${path.join('.')} not found`);
  return n;
}
const setPrimitive = (src: TokenSources, path: string, value: string | number): void => {
  node(src.primitives, ['primitive', ...path.split('.')]).$value = value;
};
/** Sets a token's value in one mode (or every mode), keeping `$value` equal to the first mode's. */
function setLiteral(tree: Tree, path: string[], mode: string | 'all', value: string): void {
  const n = node(tree, path);
  const kindling = (n.$extensions as { kindling: { modes: Record<string, Json> } }).kindling;
  for (const m of Object.keys(kindling.modes)) if (mode === 'all' || m === mode) kindling.modes[m] = value;
  n.$value = Object.values(kindling.modes)[0] as Json;
}

/**
 * The Semantic and Layout values a theme replaces, because they are literals and not aliases of a primitive:
 * the two neutral greys, the two font families, the three shadow colours, and the line heights (Layout holds them as numbers).
 * Everything else in the Semantic and Component layers is left as authored.
 */
export const SEMANTIC_OVERRIDES = [
  'color/foreground/subtle (light) · a literal grey',
  'color/foreground/disabled (dark) · a literal grey',
  'typography/family/sans · typography/family/display · the font names',
  'color/shadow/soft · medium · strong · the shadow colours (alpha steps are fixed, a stronger shadow needs a value between them)',
  'typography/line-height/* (Layout, desktop · tablet · mobile) · line heights are numbers, scaled with the type',
] as const;

const withAlpha = (alpha: number): string => '#000000' + Math.round(alpha * 255).toString(16).padStart(2, '0');
/** shadow alpha at light and dark for soft, medium, strong: the steps Kindling uses today */
const SHADOW_ALPHA = { light: [0.08, 0.12, 0.24], dark: [0.24, 0.32, 0.48] } as const;

/** Sizes and spacing that scale. Borders (1, 2, 3, 6) and the touch target (44) do not. */
const SCALED_SIZE = [10, 16, 20, 24, 32, 40, 48];
const SCALED_SPACING = [4, 8, 12, 16, 20, 24, 32, 40, 48];
const TYPE_SIZES = [12, 14, 16, 17, 18, 20, 22, 24, 26, 28, 32, 40, 44, 48, 56];
/** SC 2.5.8 target minimum: `size/touch/min` aliases the same primitive (size/24) as `size/component/xs`. */
const TOUCH_MIN = 24;

export interface Theme {
  config: ThemeConfig;
  sources: TokenSources;
  /** the six regenerated ramps, 50 to 1000 */
  ramps: Record<'brand' | 'gray' | 'red' | 'green' | 'amber' | 'blue', Ramp>;
  /** human-readable notes: every automatic adjustment, and every literal a theme replaced */
  notes: string[];
  /** the shared token validation (`tokens:validate`'s contrast rules, both modes) run on this theme */
  findings: { failures: string[]; warnings: string[] };
}

/** Generates the theme for a config. Pure: the same config and base always give the same result. */
export function generateTheme(input: PartialThemeConfig = {}, base: TokenSources = defaultSources): Theme {
  const config = resolveConfig(input);
  const ref = referenceRamps(base);
  const sources = clone(base);
  const notes: string[] = [];

  // ---- colour ramps
  const neu = genNeutral(ref, config.neutral, config.accent);
  const acc = genAccent(ref, config.accent, neu.ramp);
  const st = Object.fromEntries(STATUS_IDS.map((k) => [k, genStatus(ref, k, config.status[k], neu.ramp)])) as Record<StatusId, ReturnType<typeof genStatus>>;
  const ramps = { brand: acc.ramp, gray: neu.ramp, red: st.danger.ramp, green: st.success.ramp, amber: st.warning.ramp, blue: st.info.ramp };
  for (const [name, ramp] of Object.entries(ramps)) STEPS.forEach((step, i) => setPrimitive(sources, `color.${name}.${step}`, ramp[i]!));
  if (acc.moved) notes.push(`accent ${config.accent} reaches only ${acc.ratio.toFixed(2)}:1 on gray/50, below the 4.5:1 text needs: it is kept exactly at step ${STEPS[acc.pin]} and step 600 is a darker shade of the same hue`);
  for (const i of acc.adjusted) notes.push(`accent step ${STEPS[i]} was ${i < 5 ? 'lightened' : 'darkened'} to reach 4.5:1 on ${i < 5 ? 'gray/950' : 'gray/50'}`);
  for (const k of STATUS_IDS) {
    if (st[k].moved) notes.push(`${k} ${config.status[k]} is too light for step 600: it is kept exactly at a lighter step and step 600 is a darker shade of the same hue`);
    for (const i of st[k].adjusted) notes.push(`${k} step ${STEPS[i]} was ${i < 5 ? 'lightened' : 'darkened'} to reach 4.5:1 on ${i < 5 ? 'gray/950' : 'gray/50'}`);
  }
  if (config.neutral !== 'kindling') {
    setLiteral(sources.semantic, ['color', 'foreground', 'subtle'], 'light', neu.subtle);
    setLiteral(sources.semantic, ['color', 'foreground', 'disabled'], 'dark', neu.disabledDark);
    notes.push(`the ${config.neutral} neutral replaces two literal greys: color/foreground/subtle in light (${neu.subtle}) and color/foreground/disabled in dark (${neu.disabledDark})`);
  }

  // ---- the two literal greys must still satisfy the contrast rules on this theme's surfaces
  {
    const colors = colorLookup(sources);
    const at = (path: string, mode: string) => colors(path, mode);
    const light = ['color.background.default', 'color.background.subtle'].map((p) => at(p, 'light')!);
    const subtle = at('color.foreground.subtle', 'light')!;
    const fitS = fitSubtle(subtle, light);
    if (fitS !== subtle) {
      setLiteral(sources.semantic, ['color', 'foreground', 'subtle'], 'light', fitS);
      notes.push(`color/foreground/subtle in light moved from ${subtle} to ${fitS} to reach 4.5:1 on background/default and background/subtle`);
    }
    const dark = ['color.background.default', 'color.background.subtle', 'color.background.muted', ...['primary', 'secondary', 'danger', 'success', 'warning', 'info', 'neutral'].map((i) => `color.action.${i}.disabled`)].map((p) => at(p, 'dark')!);
    const disabled = at('color.foreground.disabled', 'dark')!;
    const fitD = fitDisabled(disabled, dark);
    if (fitD !== disabled) {
      setLiteral(sources.semantic, ['color', 'foreground', 'disabled'], 'dark', fitD);
      notes.push(`color/foreground/disabled in dark moved from ${disabled} to ${fitD} to stay between 1.5:1 and 3:1 on every disabled surface`);
    }
  }

  // ---- corners
  const r = RADII[config.radius];
  setPrimitive(sources, 'radius.6', r.values[0]);
  setPrimitive(sources, 'radius.12', r.values[1]);
  setPrimitive(sources, 'radius.16', r.values[2]);
  setPrimitive(sources, 'radius.4', r.indicator);
  // tall, multi-line controls (Textarea) never become pills: the control radius capped at the container radius
  setPrimitive(sources, 'radius.multiline', Math.min(r.values[0], r.values[1]));

  // ---- scale
  const s = config.scale / 100;
  if (config.scale !== 100) {
    for (const n of SCALED_SIZE) setPrimitive(sources, `size.${n}`, n === TOUCH_MIN ? Math.max(TOUCH_MIN, Math.round(n * s)) : Math.round(n * s));
    for (const n of SCALED_SPACING) setPrimitive(sources, `spacing.${n}`, Math.round(n * s));
    for (const n of TYPE_SIZES) setPrimitive(sources, `typography.size.${n}`, Math.round(n * s));
    const lineHeights = (sources.layout.typography as Tree)['line-height'] as Tree;
    for (const tok of Object.values(lineHeights)) {
      const modes = (tok as Tree & { $extensions: { kindling: { modes: Record<string, number> } } }).$extensions.kindling.modes;
      for (const m of Object.keys(modes)) modes[m] = Math.round(Number(modes[m]) * s);
      (tok as Tree).$value = Object.values(modes)[0] as Json;
    }
    if (config.scale < 100) notes.push(`size/24 is shared by size/component/xs and size/touch/min (SC 2.5.8): it is kept at 24 at ${config.scale} %, and size/44 (touch/target) never changes`);
  }

  // ---- fonts
  setLiteral(sources.semantic, ['typography', 'family', 'sans'], 'all', config.fonts.body);
  setLiteral(sources.semantic, ['typography', 'family', 'display'], 'all', config.fonts.heading);

  // ---- shadow
  if (config.shadow !== 'soft') {
    const mult = config.shadow === 'strong' ? 1.7 : 1;
    (['soft', 'medium', 'strong'] as const).forEach((name, i) => {
      for (const mode of ['light', 'dark'] as const) {
        const alpha = config.shadow === 'flat' ? 0 : Math.min(0.9, +(SHADOW_ALPHA[mode][i]! * mult).toFixed(3));
        setLiteral(sources.semantic, ['color', 'shadow', name], mode, withAlpha(alpha));
      }
    });
    notes.push(config.shadow === 'flat' ? 'shadow flat: the three shadow colours are transparent' : 'shadow strong: the three shadow colours are 1.7 times as opaque, between Kindling\'s fixed alpha steps');
  }

  const theme: Theme = { config, sources, ramps, notes, findings: { failures: [], warnings: [] } };
  theme.findings = validateTheme(sources);
  return theme;
}

/** A colour lookup over the resolved graph: a dotted token path and a semantic mode in, a hex out (null when not a colour). */
function colorLookup(sources: TokenSources, prefix = 'ds'): (path: string, mode: string) => string | null {
  const modes = (sources.semantic.$extensions as { kindling: { modes: string[] } }).kindling.modes;
  const layoutBase = (sources.layout.$extensions as { kindling: { modes: string[] } }).kindling.modes[0]!;
  const motionBase = (sources.motion.$extensions as { kindling: { modes: string[] } }).kindling.modes[0]!;
  const byMode = new Map<string, Map<string, string>>();
  for (const mode of modes) {
    const map = new Map<string, string>();
    for (const t of resolveTokens(sources, prefix, { semantic: mode, layout: layoutBase, motion: motionBase })) if (typeof t.$value === 'string') map.set(t.path.join('.'), t.$value);
    byMode.set(mode, map);
  }
  return (path, mode) => {
    const v = byMode.get(mode)?.get(path);
    return typeof v === 'string' && v.startsWith('#') ? v : null;
  };
}

/** `tokens:validate`'s contrast rules (F10 to F14, the F12a band) on a token graph, in every semantic mode. */
export function validateTheme(sources: TokenSources, prefix = 'ds'): { failures: string[]; warnings: string[] } {
  const modes = (sources.semantic.$extensions as { kindling: { modes: string[] } }).kindling.modes;
  return contrastFindings({ colorIn: colorLookup(sources, prefix), modes });
}

// ---- outputs ----

export interface CssTarget {
  /** CSS prefix; kindling.config.json → prefix */
  prefix?: string;
  /** npm scope in the header comment; kindling.config.json → scope, or the prefix when there is none */
  scope?: string;
  name?: string;
}

/** The text of `dist/tokens.css` for this theme: dark and device modes included. The default theme is byte-identical to the build. */
export function toCSS(theme: Theme, target: CssTarget = {}): string {
  return renderCss(theme.sources, { prefix: target.prefix ?? 'ds', scope: target.scope, name: target.name ?? 'Kindling' });
}

/** The theme as DTCG, in the shape of packages/tokens/source: one tree per collection, ready to write as the five JSON files. */
export function toDTCG(theme: Theme): TokenSources {
  return clone(theme.sources);
}

/**
 * What the Figma plugin (Phase 3) applies: the Primitive variables that differ from Kindling's, in Figma's own naming,
 * and the Semantic literals a theme replaced. The shape is the contract, the plugin consumes it.
 * By default only what differs from Kindling is listed; `{ full: true }` lists every variable a theme can change, which is
 * what the plugin applies so that a theme can also be switched back (Kindling's own shadows are aliases, not literals).
 * A semantic mode value is a hex colour (`#rrggbb` or `#rrggbbaa`), a font name, or an alias written `{primitive.color.gray.400}`.
 */
export interface FigmaVariablesPayload {
  /** bumped when the shape changes */
  version: 1;
  collection: 'Primitives';
  /** `color/brand/600`, `radius/6`, `typography/size/16`: Figma's names, with the mode `value` */
  variables: Array<{ name: string; type: 'COLOR' | 'FLOAT'; value: string | number }>;
  /** Semantic variables a theme overrides because they are literals, by Figma name and mode */
  semanticOverrides: Array<{ name: string; type: 'COLOR' | 'STRING'; modes: Record<string, string> }>;
  /** Layout variables (line heights) a theme scales, by Figma name and mode */
  layoutOverrides: Array<{ name: string; type: 'FLOAT'; modes: Record<string, number> }>;
}

export function toFigmaVariables(theme: Theme, base: TokenSources = defaultSources, options: { full?: boolean } = {}): FigmaVariablesPayload {
  const full = options.full === true;
  const variables: FigmaVariablesPayload['variables'] = [];
  const walk = (a: Tree, b: Tree, path: string[]) => {
    for (const [k, v] of Object.entries(a)) {
      if (k.startsWith('$')) continue;
      if (isObj(v) && '$value' in v) {
        const old = (b[k] as Tree).$value;
        if ((full || v.$value !== old) && typeof v.$value !== 'object') variables.push({ name: [...path, k].join('/'), type: v.$type === 'color' ? 'COLOR' : 'FLOAT', value: v.$value as string | number });
      } else if (isObj(v)) walk(v, b[k] as Tree, [...path, k]);
    }
  };
  const prim = (theme.sources.primitives.primitive as Tree) ?? {};
  walk(prim, base.primitives.primitive as Tree, []);
  const modesOf = (t: Tree) => (t.$extensions as { kindling: { modes: Record<string, string | number> } }).kindling.modes;
  const semanticOverrides: FigmaVariablesPayload['semanticOverrides'] = [];
  for (const [path, type] of [['color/foreground/subtle', 'COLOR'], ['color/foreground/disabled', 'COLOR'], ['typography/family/sans', 'STRING'], ['typography/family/display', 'STRING'], ['color/shadow/soft', 'COLOR'], ['color/shadow/medium', 'COLOR'], ['color/shadow/strong', 'COLOR']] as const) {
    const p = path.split('/');
    const now = modesOf(node(theme.sources.semantic, p)) as Record<string, string>;
    const was = modesOf(node(base.semantic, p)) as Record<string, string>;
    if (full || JSON.stringify(now) !== JSON.stringify(was)) semanticOverrides.push({ name: path, type, modes: now });
  }
  const layoutOverrides: FigmaVariablesPayload['layoutOverrides'] = [];
  const lh = (theme.sources.layout.typography as Tree)['line-height'] as Tree;
  const lhBase = (base.layout.typography as Tree)['line-height'] as Tree;
  for (const [k, tok] of Object.entries(lh)) {
    const now = modesOf(tok as Tree) as Record<string, number>;
    if (full || JSON.stringify(now) !== JSON.stringify(modesOf(lhBase[k] as Tree))) layoutOverrides.push({ name: `typography/line-height/${k}`, type: 'FLOAT', modes: now });
  }
  return { version: 1, collection: 'Primitives', variables, semanticOverrides, layoutOverrides };
}


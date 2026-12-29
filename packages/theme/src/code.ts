/**
 * The theme code: one JSON format for sharing a theme, pasting one back in, and the Figma plugin.
 *   { "kindling": "theme/1", "name": "...", "config": { accent, neutral, status, radius, scale, shadow, fonts }, "primitives": { six ramps } }
 * The config is the source of truth; the ramps are what it generates, carried so a plugin or a reader can apply them
 * without running the engine. Importing a code regenerates from the config and checks the ramps match.
 */
import { generateTheme, resolveConfig, ThemeConfigError, FONTS, NEUTRAL_IDS, PRESET_IDS, PRESETS, RADII, RADIUS_IDS, SHADOW_IDS, STATUS_IDS } from './theme.js';
import type { PartialThemeConfig, RadiusId, Theme, ThemeConfig } from './theme.js';

export const THEME_CODE_VERSION = 'theme/1';

export interface ThemeCode {
  kindling: typeof THEME_CODE_VERSION;
  name: string;
  config: Omit<ThemeConfig, 'preset'> & { preset?: ThemeConfig['preset'] };
  primitives: Theme['ramps'];
}

export function toThemeCode(theme: Theme, name = 'My theme'): ThemeCode {
  return { kindling: THEME_CODE_VERSION, name, config: theme.config, primitives: theme.ramps };
}

const nameOf = (name: unknown): string => (typeof name === 'string' && name.trim() ? name : 'My theme');

const cornerValue = (r: RadiusId): number | 'full' => (r === 'full' ? 'full' : RADII[r].values[0]);

/**
 * The short flat form of theme/1, which is what Kindling Studio's Copy button writes and its share link carries:
 *   { kindling, accent, neutral, corners, shadows, scale (1 = 100%), fonts, status? (only colours that differ from Kindling) }
 * parseThemeCode reads it as well as the full form, so the Figma plugin and Studio accept each other's codes.
 */
export function toShortCode(config: ThemeConfig): string {
  const o: Record<string, unknown> = {
    kindling: THEME_CODE_VERSION,
    accent: config.accent.toUpperCase(),
    neutral: config.neutral,
    corners: cornerValue(config.radius),
    shadows: config.shadow,
    scale: config.scale / 100,
    fonts: { heading: config.fonts.heading, body: config.fonts.body },
  };
  const status = Object.fromEntries(STATUS_IDS.filter((k) => config.status[k] !== PRESETS.default.status[k]).map((k) => [k, config.status[k].toUpperCase()]));
  if (Object.keys(status).length) o.status = status;
  return JSON.stringify(o);
}

function configFromShortCode(o: Record<string, any>): PartialThemeConfig {
  const partial: PartialThemeConfig = { accent: o.accent, neutral: o.neutral, shadow: o.shadows ?? o.shadow, fonts: o.fonts, status: o.status };
  if (o.corners !== undefined) {
    const id = (RADIUS_IDS as readonly RadiusId[]).find((k) => cornerValue(k) === (o.corners === 'full' ? 'full' : +o.corners));
    if (!id) throw new ThemeConfigError(`corners must be one of ${RADIUS_IDS.map((k) => cornerValue(k)).join(', ')}`);
    partial.radius = id;
  }
  if (o.scale !== undefined) partial.scale = o.scale <= 2 ? Math.round(o.scale * 100) : o.scale;
  return partial;
}

/** Parses a theme code (a JSON string or object, full or short form) back into a theme. Throws ThemeConfigError for anything that is not one. */
export function parseThemeCode(input: string | unknown): { theme: Theme; name: string } {
  let raw: unknown = input;
  if (typeof input === 'string') {
    try {
      raw = JSON.parse(input);
    } catch {
      throw new ThemeConfigError('the theme code is not valid JSON');
    }
  }
  if (typeof raw !== 'object' || raw === null) throw new ThemeConfigError('the theme code must be an object');
  const code = raw as Partial<ThemeCode>;
  if (code.kindling !== THEME_CODE_VERSION) throw new ThemeConfigError(`the theme code must have "kindling": "${THEME_CODE_VERSION}"`);
  if (code.config === undefined) {
    // the short flat form: what Studio copies
    const theme = generateTheme(resolveConfig(configFromShortCode(raw as Record<string, any>)));
    return { theme, name: nameOf(code.name) };
  }
  if (typeof code.config !== 'object' || code.config === null) throw new ThemeConfigError('the theme code has no config');
  const config = resolveConfig(code.config);
  const theme = generateTheme(config);
  if (code.primitives && JSON.stringify(code.primitives) !== JSON.stringify(theme.ramps)) {
    throw new ThemeConfigError('the ramps in the theme code do not match what its config generates; edit the config, not the ramps');
  }
  return { theme, name: nameOf(code.name) };
}

const hex = { type: 'string', pattern: '^#[0-9a-fA-F]{6}$' } as const;
const ramp = { type: 'array', items: hex, minItems: 12, maxItems: 12 } as const;

/** JSON Schema (draft 2020-12) for a ThemeConfig. */
export const themeConfigSchema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: 'https://kindling.dev/schemas/theme-config.schema.json',
  title: 'Kindling ThemeConfig',
  type: 'object',
  additionalProperties: false,
  required: ['accent', 'neutral', 'status', 'radius', 'scale', 'shadow', 'fonts'],
  properties: {
    accent: { ...hex, description: 'The accent colour. It is kept exactly at step 600 when it reaches 4.5:1 on gray/50.' },
    neutral: { enum: [...NEUTRAL_IDS], description: 'A named neutral family; tint takes the accent hue.' },
    status: { type: 'object', additionalProperties: false, required: [...STATUS_IDS], properties: Object.fromEntries(STATUS_IDS.map((k) => [k, hex])) },
    radius: { enum: [...RADIUS_IDS] },
    scale: { type: 'integer', minimum: 90, maximum: 110, description: 'Percent. Multiplies size, spacing and type; the 44 px touch target never changes.' },
    shadow: { enum: [...SHADOW_IDS] },
    fonts: { type: 'object', additionalProperties: false, required: ['heading', 'body'], properties: { heading: { enum: [...FONTS] }, body: { enum: [...FONTS] } } },
    preset: { enum: [...PRESET_IDS] },
  },
} as const;

/** JSON Schema (draft 2020-12) for a theme code. */
export const themeCodeSchema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: 'https://kindling.dev/schemas/theme-code.schema.json',
  title: 'Kindling theme code',
  type: 'object',
  additionalProperties: false,
  required: ['kindling', 'name', 'config', 'primitives'],
  properties: {
    kindling: { const: THEME_CODE_VERSION },
    name: { type: 'string' },
    config: { $ref: 'https://kindling.dev/schemas/theme-config.schema.json' },
    primitives: { type: 'object', additionalProperties: false, required: ['brand', 'gray', 'red', 'green', 'amber', 'blue'], properties: Object.fromEntries(['brand', 'gray', 'red', 'green', 'amber', 'blue'].map((k) => [k, ramp])) },
  },
} as const;

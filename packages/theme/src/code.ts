/**
 * The theme code: one JSON format for sharing a theme, pasting one back in, and the Figma plugin.
 *   { "kindling": "theme/1", "name": "...", "config": { accent, neutral, status, radius, scale, shadow, fonts }, "primitives": { six ramps } }
 * The config is the source of truth; the ramps are what it generates, carried so a plugin or a reader can apply them
 * without running the engine. Importing a code regenerates from the config and checks the ramps match.
 */
import { generateTheme, resolveConfig, ThemeConfigError, FONTS, NEUTRAL_IDS, PRESET_IDS, RADIUS_IDS, SHADOW_IDS, STATUS_IDS } from './theme.js';
import type { Theme, ThemeConfig } from './theme.js';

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

/** Parses a theme code (a JSON string or object) back into a theme. Throws ThemeConfigError for anything that is not one. */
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
  if (typeof code.config !== 'object' || code.config === null) throw new ThemeConfigError('the theme code has no config');
  const config = resolveConfig(code.config);
  const theme = generateTheme(config);
  if (code.primitives && JSON.stringify(code.primitives) !== JSON.stringify(theme.ramps)) {
    throw new ThemeConfigError('the ramps in the theme code do not match what its config generates; edit the config, not the ramps');
  }
  return { theme, name: typeof code.name === 'string' ? code.name : 'My theme' };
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

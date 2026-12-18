import { PRESETS, RADII, resolveConfig, parseThemeCode, STATUS_IDS, ThemeConfigError } from '@kindling-ds/theme';
import type { PartialThemeConfig, RadiusId, ThemeConfig } from '@kindling-ds/theme';

export const THEME_CODE = 'theme/1';
export interface State { name: string; config: ThemeConfig }

export const DEFAULT_NAME = 'My theme';
/** The resolved config without `preset`: a preset is only a starting point, the Studio compares configs to name one. */
export const configOf = (input: PartialThemeConfig = {}): ThemeConfig => {
  const { preset: _preset, ...config } = resolveConfig(input);
  return config as ThemeConfig;
};

export const defaultState = (): State => ({ name: DEFAULT_NAME, config: configOf({ preset: 'default' }) });

const cornerValue = (r: RadiusId): number | 'full' => (r === 'full' ? 'full' : RADII[r].values[0]);

/** The short flat code Copy and Paste exchange (and the share link carries). Status colours only when they differ from Kindling's. */
export function toShortCode(config: ThemeConfig): string {
  const o: Record<string, unknown> = {
    kindling: THEME_CODE,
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

export class CodeError extends Error {}

/** Reads either form of theme/1: the short flat code, or the engine's full code ({ kindling, name, config, primitives }). */
export function fromCode(input: unknown, fallbackName = DEFAULT_NAME): State {
  let j: unknown = input;
  if (typeof input === 'string') {
    try { j = JSON.parse(input); } catch { throw new CodeError('not JSON'); }
  }
  if (typeof j !== 'object' || j === null) throw new CodeError('not an object');
  const o = j as Record<string, any>;
  if (o.kindling !== THEME_CODE) throw new CodeError('not theme/1');
  try {
    if (o.config) {
      const { theme, name } = parseThemeCode(o);
      const { preset: _p, ...config } = theme.config;
      return { name: o.name ? name : fallbackName, config: config as ThemeConfig };
    }
    const partial: PartialThemeConfig = { accent: o.accent, neutral: o.neutral, shadow: o.shadows ?? o.shadow, fonts: o.fonts, status: o.status };
    if (o.corners !== undefined) {
      const id = (Object.keys(RADII) as RadiusId[]).find((k) => cornerValue(k) === (o.corners === 'full' ? 'full' : +o.corners));
      if (!id) throw new CodeError('corners');
      partial.radius = id;
    }
    if (o.scale !== undefined) partial.scale = o.scale <= 2 ? Math.round(o.scale * 100) : o.scale;
    return { name: typeof o.name === 'string' ? o.name : fallbackName, config: configOf(partial) };
  } catch (e) {
    if (e instanceof CodeError) throw e;
    if (e instanceof ThemeConfigError) throw new CodeError(e.message);
    throw new CodeError('invalid');
  }
}

/** The share link carries the theme code in the URL fragment: #theme=<base64url(short code)>. Nothing is sent to a server. */
const b64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64 = (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)));

export function toHash(state: State): string {
  const code = JSON.parse(toShortCode(state.config));
  if (state.name !== DEFAULT_NAME) code.name = state.name;
  return `#theme=${b64(JSON.stringify(code))}`;
}

export function fromHash(hash: string): State | null {
  const m = /^#theme=([\w-]+)$/.exec(hash);
  if (!m) return null;
  try { return fromCode(unb64(m[1]!)); } catch { return null; }
}

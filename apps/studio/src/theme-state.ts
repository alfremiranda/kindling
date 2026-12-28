import { resolveConfig, parseThemeCode, toShortCode, ThemeConfigError } from '@kindling-ds/theme';
import type { PartialThemeConfig, ThemeConfig } from '@kindling-ds/theme';

export const THEME_CODE = 'theme/1';
export interface State { name: string; config: ThemeConfig }

export const DEFAULT_NAME = 'My theme';
/** The resolved config without `preset`: a preset is only a starting point, the Studio compares configs to name one. */
export const configOf = (input: PartialThemeConfig = {}): ThemeConfig => {
  const { preset: _preset, ...config } = resolveConfig(input);
  return config as ThemeConfig;
};

export const defaultState = (): State => ({ name: DEFAULT_NAME, config: configOf({ preset: 'default' }) });

export { toShortCode };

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
    // the engine reads both forms: the short flat code Copy writes, and the full code
    const { theme } = parseThemeCode(o);
    const { preset: _p, ...config } = theme.config;
    return { name: typeof o.name === 'string' && o.name ? o.name : fallbackName, config: config as ThemeConfig };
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

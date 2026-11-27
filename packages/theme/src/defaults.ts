import primitives from '@kindling-ds/tokens/source/primitives.json' with { type: 'json' };
import semantic from '@kindling-ds/tokens/source/semantic.json' with { type: 'json' };
import component from '@kindling-ds/tokens/source/component.json' with { type: 'json' };
import layout from '@kindling-ds/tokens/source/layout.json' with { type: 'json' };
import motion from '@kindling-ds/tokens/source/motion.json' with { type: 'json' };
import type { TokenSources, Tree } from './resolve.js';

/** Kindling's own token source, as shipped in @kindling-ds/tokens. The default theme is exactly this. */
export const defaultSources: TokenSources = {
  primitives: primitives as unknown as Tree,
  semantic: semantic as unknown as Tree,
  component: component as unknown as Tree,
  layout: layout as unknown as Tree,
  motion: motion as unknown as Tree,
};

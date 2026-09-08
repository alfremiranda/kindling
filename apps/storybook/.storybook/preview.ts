import type { Preview } from '@storybook/web-components-vite';
import { addons } from 'storybook/preview-api';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
// Free variable fonts (kickoff decision: Inter Variable + Geist Mono). A product swaps these in its fork.
// Registered under the family names the tokens use ("Inter", "Geist Mono") — Fontsource's own index.css would
// register them as "Inter Variable" / "Geist Mono Variable", which the tokens never reference.
import interUrl from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';
import interItalicUrl from '@fontsource-variable/inter/files/inter-latin-wght-italic.woff2?url';
import geistMonoUrl from '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url';
import '@ds/tokens/tokens.css';
import '@ds/tokens/typography.css';
import '@ds/tokens/effects.css';
import '@ds/tokens/motion.css';
import './preview.css';

const fontFace = (family: string, url: string, style = 'normal') =>
  `@font-face { font-family: ${JSON.stringify(family)}; font-style: ${style}; font-weight: 100 900; font-display: swap; src: url(${url}) format("woff2-variations"); }`;
const fonts = document.createElement('style');
fonts.textContent = [fontFace('Inter', interUrl), fontFace('Inter', interItalicUrl, 'italic'), fontFace('Geist Mono', geistMonoUrl)].join('\n');
document.head.append(fonts);

type Globals = { theme?: string; device?: string; motion?: string };

/** Mode / Device / Motion become data attributes on <html> — exactly how tokens.css scopes them (05 §8, §9). */
function applyGlobals(g: Globals = {}) {
  const root = document.documentElement;
  root.setAttribute('data-theme', g.theme ?? 'light');
  root.setAttribute('data-device', g.device ?? 'desktop');
  if (g.motion === 'reduced') root.setAttribute('data-motion', 'reduced');
  else root.removeAttribute('data-motion');
}

// Story decorators never run on MDX-only docs pages (Foundations/Overview), so listen to the globals channel too.
// SET_GLOBALS fires once on load (URL `globals=` included); GLOBALS_UPDATED on every toolbar change.
const channel = addons.getChannel();
channel.on(SET_GLOBALS, ({ globals }: { globals: Globals }) => applyGlobals(globals));
channel.on(GLOBALS_UPDATED, ({ globals }: { globals: Globals }) => applyGlobals(globals));

const preview: Preview = {
  globalTypes: {
    theme: { description: 'Semantic mode', toolbar: { title: 'Mode', icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true } },
    device: { description: 'Layout mode', toolbar: { title: 'Device', icon: 'browser', items: ['desktop', 'tablet', 'mobile'], dynamicTitle: true } },
    motion: { description: 'Motion mode', toolbar: { title: 'Motion', icon: 'play', items: ['default', 'reduced'], dynamicTitle: true } },
  },
  initialGlobals: { theme: 'light', device: 'desktop', motion: 'default' },
  decorators: [
    (story, ctx) => {
      applyGlobals(ctx.globals as Globals);
      return story();
    },
  ],
  parameters: {
    backgrounds: { disable: true },
    options: {
      storySort: {
        order: [
          'Foundations',
          ['Overview', 'Colors', ['Primitives', 'Semantic'], 'Typography', 'Spacing', 'Radius', 'Size', 'Elevation', 'Opacity', 'Motion'],
          'Atoms',
          'Molecules',
          'Organisms',
          'Templates',
          'Examples',
        ],
      },
    },
    a11y: { test: 'error' },
  },
};
export default preview;

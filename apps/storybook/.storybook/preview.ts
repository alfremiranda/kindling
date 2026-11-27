import type { Preview } from '@storybook/web-components-vite';
import { addons } from 'storybook/preview-api';
import { GLOBALS_UPDATED, SET_GLOBALS, UPDATE_GLOBALS } from 'storybook/internal/core-events';
// Free variable fonts (kickoff decision: Inter Variable + Geist Mono). A product swaps these in its fork.
// Registered under the family names the tokens use ("Inter", "Geist Mono") — Fontsource's own index.css would
// register them as "Inter Variable" / "Geist Mono Variable", which the tokens never reference.
import interUrl from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';
import interItalicUrl from '@fontsource-variable/inter/files/inter-latin-wght-italic.woff2?url';
import geistMonoUrl from '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url';
import '@kindling-ds/tokens/tokens.css';
import '@kindling-ds/tokens/typography.css';
import '@kindling-ds/tokens/effects.css';
import '@kindling-ds/tokens/motion.css';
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

// Device → Viewport one-way sync (10-multidevice D2: breakpoints are "mirrored as Storybook viewports"). The
// `device` global scopes the Layout token values (data-device); the built-in viewport addon resizes the canvas
// to match, so switching Device shows both the token change and the pixel width it corresponds to. One-way only
// — picking a viewport from its own toolbar does not fight back by changing `device`.
const DEVICE_VIEWPORT: Record<string, string> = { mobile: 'kindlingMobile', tablet: 'kindlingTablet', desktop: 'kindlingDesktop' };
let lastDevice: string | undefined;
function syncViewport(g: Globals) {
  if (g.device && g.device !== lastDevice) {
    lastDevice = g.device;
    channel.emit(UPDATE_GLOBALS, { globals: { viewport: DEVICE_VIEWPORT[g.device] ?? 'kindlingDesktop' } });
  }
}
channel.on(SET_GLOBALS, ({ globals }: { globals: Globals }) => syncViewport(globals));
channel.on(GLOBALS_UPDATED, ({ globals }: { globals: Globals }) => syncViewport(globals));

const preview: Preview = {
  globalTypes: {
    theme: { description: 'Semantic mode', toolbar: { title: 'Mode', icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true } },
    device: { description: 'Layout mode', toolbar: { title: 'Device', icon: 'browser', items: ['desktop', 'tablet', 'mobile'], dynamicTitle: true } },
    motion: { description: 'Motion mode', toolbar: { title: 'Motion', icon: 'play', items: ['default', 'reduced'], dynamicTitle: true } },
  },
  initialGlobals: { theme: 'light', device: 'desktop', motion: 'default', viewport: 'kindlingDesktop' },
  decorators: [
    (story, ctx) => {
      applyGlobals(ctx.globals as Globals);
      return story();
    },
  ],
  parameters: {
    backgrounds: { disable: true },
    // Sizes and names are fixed by 10-multidevice D24 — one representative viewport per device, not the raw
    // breakpoint numbers (D2 covers those; they gate CSS, not a canvas size a real device ships).
    viewport: {
      options: {
        kindlingMobile: { name: 'Mobile', styles: { width: '390px', height: '844px' }, type: 'mobile' },
        kindlingTablet: { name: 'Tablet', styles: { width: '834px', height: '1194px' }, type: 'tablet' },
        kindlingDesktop: { name: 'Desktop', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
      },
    },
    options: {
      storySort: {
        order: [
          'Foundations',
          ['Overview', 'Colors', ['Primitives', 'Semantic'], 'Typography', 'Spacing', 'Radius', 'Size', 'Elevation', 'Opacity', 'Motion', 'Responsive'],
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

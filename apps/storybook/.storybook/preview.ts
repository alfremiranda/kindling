import type { Preview } from '@storybook/web-components-vite';
// Free variable fonts (kickoff decision: Inter Variable + Geist Mono). A product swaps these in its fork.
import '@fontsource-variable/inter';
import '@fontsource-variable/geist-mono';
import '@ds/tokens/tokens.css';
import '@ds/tokens/typography.css';
import '@ds/tokens/effects.css';
import '@ds/tokens/motion.css';
import './preview.css';

/** Mode and device are toolbar globals; the decorator writes them as data attributes, which is exactly how tokens.css scopes them (05 §8, §9). */
const preview: Preview = {
  globalTypes: {
    theme: { description: 'Semantic mode', toolbar: { title: 'Mode', icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true } },
    device: { description: 'Layout mode', toolbar: { title: 'Device', icon: 'browser', items: ['desktop', 'tablet', 'mobile'], dynamicTitle: true } },
    motion: { description: 'Motion mode', toolbar: { title: 'Motion', icon: 'play', items: ['default', 'reduced'], dynamicTitle: true } },
  },
  initialGlobals: { theme: 'light', device: 'desktop', motion: 'default' },
  decorators: [
    (story, ctx) => {
      const root = document.documentElement;
      root.setAttribute('data-theme', ctx.globals.theme ?? 'light');
      root.setAttribute('data-device', ctx.globals.device ?? 'desktop');
      if (ctx.globals.motion === 'reduced') root.setAttribute('data-motion', 'reduced'); else root.removeAttribute('data-motion');
      return story();
    },
  ],
  parameters: {
    backgrounds: { disable: true },
    options: { storySort: { order: ['Foundations', ['Colors', 'Typography', 'Spacing', 'Radius', 'Size', 'Elevation', 'Opacity', 'Motion'], 'Atoms', 'Molecules', 'Organisms', 'Templates', 'Examples'] } },
    a11y: { test: 'error' },
  },
};
export default preview;

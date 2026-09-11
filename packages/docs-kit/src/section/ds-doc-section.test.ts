import { describe, it, expect, afterEach } from 'vitest';
import { DsDocSection } from './ds-doc-section.js';

async function mount(opts: { heading?: string; body?: string } = {}): Promise<DsDocSection> {
  const el = document.createElement('ds-doc-section') as DsDocSection;
  if (opts.heading) el.setAttribute('heading', opts.heading);
  if (opts.body) el.append(document.createTextNode(opts.body));
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('ds-doc-section', () => {
  it('renders the heading as a real h2', async () => {
    const el = await mount({ heading: 'Accessibility' });
    expect(el.shadowRoot!.querySelector('h2')!.textContent).toBe('Accessibility');
  });

  it('omits the h2 when no heading is set', async () => {
    const el = await mount({ body: 'Just prose.' });
    expect(el.shadowRoot!.querySelector('h2')).toBeNull();
  });

  it('projects the default slot for the body', async () => {
    const el = await mount({ heading: 'Content', body: 'Names are Lucide ids, not meanings.' });
    const slot = el.shadowRoot!.querySelector('slot:not([name])') as HTMLSlotElement;
    const assigned = slot.assignedNodes({ flatten: true });
    expect(assigned.map((n) => n.textContent).join('')).toContain('Names are Lucide ids');
  });

  it('styles read tokens, never a literal value', () => {
    const cssText = DsDocSection.styles.toString();
    expect(cssText).toContain('var(--ds-color-foreground-strong)');
    expect(cssText).not.toMatch(/#[0-9a-f]{3,6}\b/i);
  });
});

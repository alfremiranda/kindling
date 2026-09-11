import { describe, it, expect, afterEach } from 'vitest';
import { DsDocCode } from './ds-doc-code.js';

async function mount(opts: { label?: string; code?: string } = {}): Promise<DsDocCode> {
  const el = document.createElement('ds-doc-code') as DsDocCode;
  if (opts.label) el.setAttribute('label', opts.label);
  const pre = document.createElement('pre');
  pre.innerHTML = `<code>${opts.code ?? '<ds-icon name="plus"></ds-icon>'}</code>`;
  el.append(pre);
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('ds-doc-code', () => {
  it('renders the label only when set', async () => {
    const withLabel = await mount({ label: 'HTML' });
    expect(withLabel.shadowRoot!.querySelector('.label')!.textContent).toBe('HTML');
    withLabel.remove();

    const withoutLabel = await mount();
    expect(withoutLabel.shadowRoot!.querySelector('.label')).toBeNull();
  });

  it('projects the slotted <pre><code> unchanged', async () => {
    const el = await mount({ code: 'const x = 1;' });
    const slot = el.shadowRoot!.querySelector('slot') as HTMLSlotElement;
    const assigned = slot.assignedElements();
    expect(assigned).toHaveLength(1);
    expect(assigned[0].tagName).toBe('PRE');
    expect(assigned[0].textContent).toContain('const x = 1;');
  });

  it('styles the slotted pre from tokens, never a literal value', () => {
    const cssText = DsDocCode.styles.toString();
    expect(cssText).toContain('var(--ds-typography-family-mono)');
    expect(cssText).not.toMatch(/#[0-9a-f]{3,6}\b/i);
  });
});

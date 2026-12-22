/** Studio/Swatch Select: Neutral, Headings and Body pickers, now the Kindling `ds-combobox` (select-only combobox, rulings 2026-12-11 and 2026-12-22).
 *  The component owns the popup, the keyboard and the roles. What Studio adds on top is only the preview:
 *  - in the list, each option carries its preview as slotted content, and fonts show their name in their own face;
 *  - in the trigger, which can only show the option's text, the preview is drawn from custom properties through the `value` part. */
export type Item = [value: string, name: string, fontFamily?: string];
interface Options { label: string; items: () => Item[]; value: string; preview: (item: Item, inTrigger: boolean) => string; onPick: (value: string) => void }

type Combobox = HTMLElement & { value: string; label: string; updateComplete: Promise<boolean> };

export function swatchSelect(host: HTMLElement, { label, items, value, preview, onPick }: Options) {
  const box = document.createElement('ds-combobox') as Combobox;
  box.className = 'pick';
  box.label = document.getElementById(label)?.textContent?.trim() ?? '';
  host.replaceChildren(box);
  let cur = value;

  const options = () => {
    box.replaceChildren(
      ...items().map((it) => {
        const o = document.createElement('ds-listbox-option');
        o.setAttribute('value', it[0]);
        if (it[2]) o.style.fontFamily = it[2];
        o.innerHTML = `<span class="row">${preview(it, false)}<span>${it[1]}</span></span>`;
        return o;
      }),
    );
  };
  // The trigger shows the chosen option's text. Its preview colours and its face are set on the host and read by studio.css through ::part(value).
  const paint = () => {
    const it = items().find((i) => i[0] === cur) ?? items()[0]!;
    const colours = [...preview(it, true).matchAll(/background:([^";]+)/g)].map((m) => m[1]!);
    colours.forEach((c, i) => box.style.setProperty(`--pick-c${i + 1}`, c));
    box.classList.toggle('has-preview', colours.length > 0);
    box.style.fontFamily = it[2] ?? '';
    box.value = it[0];
  };
  box.addEventListener('ds-change', (e) => {
    cur = (e as CustomEvent<{ value: string }>).detail.value;
    paint();
    onPick(cur);
  });
  options();
  paint();
  return {
    set: (v: string) => { cur = v; paint(); },
    redraw: () => { options(); paint(); },
  };
}

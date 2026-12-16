/** Studio/Swatch Select + Swatch Menu: one APG select-only combobox for Neutral, Headings and Body (ruling 2026-12-11 · Studio).
 *  The option name is plain text; the preview is visual only. ds-select stays native. */
export type Item = [value: string, name: string, fontFamily?: string];
interface Options { label: string; items: () => Item[]; value: string; preview: (item: Item, inTrigger: boolean) => string; onPick: (value: string) => void }

let menuSeq = 0;

export function swatchSelect(host: HTMLElement, { label, items, value, preview, onPick }: Options) {
  const id = 'sm' + ++menuSeq;
  host.innerHTML = `<button type="button" class="ssel" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}" aria-labelledby="${label} ${id}v"><span class="pv"></span><span class="nm" id="${id}v"></span><ds-icon name="chevron-down" size="sm"></ds-icon></button>`;
  const btn = host.firstElementChild as HTMLButtonElement;
  const menu = document.createElement('div');
  menu.className = 'smenu';
  menu.id = id;
  menu.setAttribute('popover', 'manual');
  menu.setAttribute('role', 'listbox');
  menu.setAttribute('aria-labelledby', label);
  menu.tabIndex = -1;
  document.getElementById('shell')!.appendChild(menu);
  let cur = value;
  let act = 0;
  const draw = () => {
    const it = items().find((i) => i[0] === cur) ?? items()[0]!;
    btn.querySelector('.pv')!.innerHTML = preview(it, true);
    const nm = btn.querySelector<HTMLElement>('.nm')!;
    nm.textContent = it[1];
    nm.style.fontFamily = it[2] ?? '';
  };
  const opts = () => [...menu.querySelectorAll<HTMLElement>('[role=option]')];
  const mark = (i: number) => {
    act = (i + opts().length) % opts().length;
    opts().forEach((o, j) => o.classList.toggle('act', j === act));
    btn.setAttribute('aria-activedescendant', opts()[act]!.id);
    opts()[act]!.scrollIntoView({ block: 'nearest' });
  };
  const close = () => {
    if (menu.matches(':popover-open')) menu.hidePopover();
    btn.setAttribute('aria-expanded', 'false');
    btn.removeAttribute('aria-activedescendant');
  };
  const pick = (i: number) => {
    cur = items()[i]![0];
    close();
    draw();
    onPick(cur);
    btn.focus();
  };
  const open = () => {
    menu.innerHTML = items()
      .map((it, i) => `<div role="option" id="${id}o${i}" aria-selected="${it[0] === cur}">${preview(it, false)}<span class="nm" style="font-family:${it[2] ?? 'inherit'}">${it[1]}</span><ds-icon name="check" size="sm"></ds-icon></div>`)
      .join('');
    opts().forEach((o, i) => {
      o.onmousedown = (e) => e.preventDefault();
      o.onclick = () => pick(i);
      o.onmousemove = () => mark(i);
    });
    const r = btn.getBoundingClientRect();
    Object.assign(menu.style, { left: r.left + 'px', top: r.bottom + 4 + 'px', width: r.width + 'px' });
    menu.showPopover();
    btn.setAttribute('aria-expanded', 'true');
    mark(Math.max(0, items().findIndex((i) => i[0] === cur)));
    const r2 = menu.getBoundingClientRect();
    if (r2.bottom > innerHeight - 8) menu.style.top = Math.max(8, r.top - 4 - r2.height) + 'px';
  };
  btn.addEventListener('click', () => (btn.getAttribute('aria-expanded') === 'true' ? close() : open()));
  btn.addEventListener('blur', () => setTimeout(close, 0));
  btn.addEventListener('keydown', (e) => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    if (!isOpen && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); open(); return; }
    if (!isOpen) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); mark(act + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); mark(act - 1); }
    else if (e.key === 'Home') { e.preventDefault(); mark(0); }
    else if (e.key === 'End') { e.preventDefault(); mark(-1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(act); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'Tab') pick(act);
    else if (e.key.length === 1) {
      const i = items().findIndex((it) => it[1].toLowerCase().startsWith(e.key.toLowerCase()));
      if (i >= 0) mark(i);
    }
  });
  draw();
  return { set: (v: string) => { cur = v; draw(); }, redraw: draw };
}

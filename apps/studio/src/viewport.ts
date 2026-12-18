/* Figma-style canvas navigation: wheel pans, Ctrl/Cmd+wheel (or trackpad pinch) zooms to the cursor,
   middle-drag or Space+drag pans, Ctrl/Cmd +/-, Shift+0 (100%), Shift+1 (fit all). */
export const MIN_ZOOM = 0.05;
export const MAX_ZOOM = 4;
export const clampZoom = (z: number) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z));

export type View = { x: number; y: number; z: number };

/** Zoom to `z` keeping the world point under screen point (px, py) fixed. */
export const zoomAt = (v: View, z: number, px: number, py: number): View => {
  const nz = clampZoom(z);
  const k = nz / v.z;
  return { z: nz, x: px - (px - v.x) * k, y: py - (py - v.y) * k };
};

export function initViewport(canvas: HTMLElement, world: HTMLElement, hud: HTMLElement) {
  let v: View = { x: 0, y: 0, z: 1 };
  let space = false;
  let drag: { id: number; sx: number; sy: number; vx: number; vy: number } | null = null;

  const apply = () => {
    world.style.transform = `translate(${v.x}px,${v.y}px) scale(${v.z})`;
    const s = 16 * v.z;
    canvas.style.backgroundSize = `${s}px ${s}px`;
    canvas.style.backgroundPosition = `${v.x}px ${v.y}px`;
    hud.textContent = `${Math.round(v.z * 100)}%`;
  };
  const rect = () => canvas.getBoundingClientRect();
  const center = () => { const r = rect(); return [r.width / 2, r.height / 2] as const; };
  const fit = () => {
    const r = rect(), w = world.offsetWidth, h = world.offsetHeight;
    const z = clampZoom(Math.min((r.width - 48) / w, (r.height - 48) / h));
    v = { z, x: (r.width - w * z) / 2, y: (r.height - h * z) / 2 };
    apply();
  };
  const isTyping = (t: EventTarget | null) =>
    t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || /^DS-(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

  canvas.addEventListener('wheel', (e) => {
    // let open dropdowns, listboxes and tooltips scroll on their own
    if (e.composedPath().some((n) => n instanceof Element && n !== canvas && n.matches(':popover-open'))) return;
    e.preventDefault();
    const r = rect();
    if (e.ctrlKey || e.metaKey) {
      // trackpad pinch arrives as ctrl+wheel with small deltas
      const dy = Math.max(-100, Math.min(100, e.deltaY * (e.deltaMode === 1 ? 16 : 1)));
      const k = Math.exp(-dy * 0.005); // a mouse notch is about 1.6x, a pinch is smooth
      v = zoomAt(v, v.z * k, e.clientX - r.left, e.clientY - r.top);
    } else {
      const m = e.deltaMode === 1 ? 16 : 1;
      v = { ...v, x: v.x - (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) * m, y: v.y - (e.shiftKey && !e.deltaX ? 0 : e.deltaY) * m };
    }
    apply();
  }, { passive: false });

  const startDrag = (e: PointerEvent) => {
    drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, vx: v.x, vy: v.y };
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add('panning');
    e.preventDefault();
  };
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button === 1 || (e.button === 0 && space)) startDrag(e);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    v = { ...v, x: drag.vx + e.clientX - drag.sx, y: drag.vy + e.clientY - drag.sy };
    apply();
  });
  const end = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    canvas.classList.remove('panning');
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  canvas.addEventListener('auxclick', (e) => { if (e.button === 1) e.preventDefault(); });

  addEventListener('keydown', (e) => {
    if (isTyping(e.target) || isTyping(document.activeElement)) return;
    const mod = e.ctrlKey || e.metaKey;
    if (e.code === 'Space' && !mod) { space = true; canvas.classList.add('pan-ready'); e.preventDefault(); return; }
    const [cx, cy] = center();
    if (mod && (e.key === '=' || e.key === '+')) { v = zoomAt(v, v.z * 1.25, cx, cy); apply(); e.preventDefault(); }
    else if (mod && (e.key === '-' || e.key === '_')) { v = zoomAt(v, v.z / 1.25, cx, cy); apply(); e.preventDefault(); }
    else if (mod && e.key === '0') { v = zoomAt(v, 1, cx, cy); apply(); e.preventDefault(); }
    else if (e.shiftKey && e.code === 'Digit0') { v = zoomAt(v, 1, cx, cy); apply(); e.preventDefault(); }
    else if (e.shiftKey && e.code === 'Digit1') { fit(); e.preventDefault(); }
  });
  addEventListener('keyup', (e) => { if (e.code === 'Space') { space = false; canvas.classList.remove('pan-ready'); } });
  addEventListener('blur', () => { space = false; canvas.classList.remove('pan-ready'); });
  // the browser's own page zoom would fight the canvas zoom on a pinch
  addEventListener('wheel', (e) => { if ((e.ctrlKey || e.metaKey) && e.target !== canvas && canvas.contains(e.target as Node)) e.preventDefault(); }, { passive: false });

  apply();
  return { fit, get view() { return v; }, set view(n: View) { v = n; apply(); } };
}

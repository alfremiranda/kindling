/* Kindling bonfire loader. No dependencies, no network.
   const fire = kindlingFire(element, { theme: 'light' | 'dark', size: 160 });
   fire.finish() calms the flame into the logo; fire.stop() removes it.
   With reduced motion on, it shows the finished logo and never moves. */
(function (root) {
  const DATA = {"F":"M 0.0 -890.0 C 45.0 -745.0 206.0 -650.0 171.0 -380.0 C 199.0 -446.0 200.0 -514.0 180.0 -575.0 C 243.0 -508.0 275.0 -371.7 275.0 -300.0 C 275.0 -158.6 150.0 -72.0 0.0 0.0 C -150.0 -72.0 -275.0 -158.6 -275.0 -300.0 C -275.0 -371.7 -243.0 -508.0 -180.0 -575.0 C -184.0 -508.0 -150.0 -448.0 -98.9 -394.3 C -43.8 -414.7 18.6 -403.5 52.6 -366.7 C 86.7 -330.0 89.4 -278.2 72.8 -246.1 C 56.1 -213.9 21.7 -206.0 1.7 -205.4 C 17.1 -210.0 31.4 -222.5 37.9 -239.8 C 44.4 -257.1 42.8 -279.0 31.3 -297.0 C 19.8 -315.0 -1.5 -328.6 -26.0 -330.4 C -50.5 -332.3 -77.8 -322.0 -96.5 -300.7 C -115.1 -279.4 -124.5 -247.2 -117.8 -215.2 C -111.0 -183.2 -87.8 -152.3 -53.7 -136.4 C -19.6 -120.5 25.0 -120.5 63.3 -141.0 C 101.6 -161.4 132.4 -202.5 140.0 -252.0 C 160.3 -384.2 -4.0 -451.6 -82.0 -552.3 C -161.3 -654.7 -162.8 -806.2 0.0 -890.0 Z","R":"M 0 50 C 110 0 210 -60 280 -140 C 304 -128 326 -106 338 -80 C 284 0 220 48 150 84 C 214 108 270 140 314 182 C 304 210 288 232 268 248 C 196 192 96 160 0 134 C -96 160 -196 192 -268 248 C -288 232 -304 210 -314 182 C -270 140 -214 108 -150 84 C -220 48 -284 0 -338 -80 C -326 -106 -304 -128 -280 -140 C -210 -60 -110 0 -0 50 Z","S1":"M 0 50 C 110 0 210 -60 280 -140 C 304 -128 326 -106 338 -80 C 284 0 220 48 150 84 L 0 134 C -96 160 -196 192 -268 248 C -288 232 -304 210 -314 182 C -270 140 -214 108 -150 84 Z","S2":"M -0 50 C -110 0 -210 -60 -280 -140 C -304 -128 -326 -106 -338 -80 C -284 0 -220 48 -150 84 L -0 134 C 96 160 196 192 268 248 C 288 232 304 210 314 182 C 270 140 214 108 150 84 Z","L":["#4B35D6",[[-20,-860,240,200,"#2563EB"],[230,-560,170,240,"#5B4BE8"],[-270,-440,170,230,"#7C3AED"],[-60,-600,130,170,"#3D56F0"],[250,-200,190,220,"#C042D8"],[-130,-70,280,160,"#F0569B"],[80,-10,170,90,"#FF9A8B"]]],"D":["#6A57F0",[[-20,-860,240,200,"#4C82FF"],[230,-560,170,240,"#7565F5"],[-270,-440,170,230,"#7C3AED"],[-60,-600,130,170,"#5B74FF"],[250,-200,190,220,"#C042D8"],[-130,-70,280,160,"#F0569B"],[80,-10,170,90,"#FF9A8B"]]]};
  const TAU = Math.PI * 2, LOOP = 4, INTRO = 2.6, H = 890;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = v => { v = clamp(v); return v * v * (3 - 2 * v); };
  const out = v => 1 - Math.pow(1 - clamp(v), 3);
  const keys = (t, k) => { // smooth keyframes [[time, value], ...]
    if (t <= k[0][0]) return k[0][1];
    for (let i = 1; i < k.length; i++) if (t < k[i][0]) return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * smooth((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]));
    return k[k.length - 1][1];
  };
  const rnd = i => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

  // Sample the logo outline once, and give every point a partner on a simple drop shape.
  const nums = DATA.F.match(/-?\d+\.?\d*/g).map(Number), pts = [], seg = [];
  for (let i = 0; i + 7 < nums.length; i += 6) {
    const [x0, y0, x1, y1, x2, y2, x3, y3] = nums.slice(i, i + 8), n = Math.round(clamp(Math.hypot(x3 - x0, y3 - y0) / 9, 10, 40));
    for (let j = 0; j < n; j++) {
      const t = j / n, u = 1 - t;
      pts.push([u*u*u*x0 + 3*u*u*t*x1 + 3*u*t*t*x2 + t*t*t*x3, u*u*u*y0 + 3*u*u*t*y1 + 3*u*t*t*y2 + t*t*t*y3]);
      seg.push(i / 6);
    }
  }
  const drop = (h, side) => [side * 235 * Math.sin(Math.PI * Math.pow(h, .62)), -H * h];
  const last = seg[seg.length - 1];
  const parts = [[0, 1, 1, .65, 1], [2, 3, .65, 0, 1], [4, 5, 0, .65, -1], [6, last, .65, 1, -1]];
  const seed = [];
  parts.forEach(([a, b, h0, h1, side]) => {
    const ids = seg.map((s, i) => i).filter(i => seg[i] >= a && seg[i] <= b); let L = 0; const acc = ids.map((i, k) => { if (k) L += Math.hypot(pts[i][0] - pts[i-1][0], pts[i][1] - pts[i-1][1]); return L; });
    ids.forEach((i, k) => { seed[i] = drop(h0 + (h1 - h0) * acc[k] / (L * (1 + 1 / ids.length)), side); });
  });

  // Air: waves that travel up the flame. Zero at the base, strongest at the tips.
  function air(x, y, t, amp) {
    const h = Math.max(0, -y / H), s = Math.pow(h, 1.35) * amp, p = t / LOOP;
    const near = (cx, cy, r) => Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (r * r));
    let dx = s * (40 * Math.sin(TAU * (.75 * h - 3 * p) + .3) + 19 * Math.sin(TAU * (1.5 * h - 5 * p) + 1.9 + x * .003) + 8 * Math.sin(TAU * (2.8 * h - 9 * p) + 4));
    dx += x * .055 * amp * h * Math.sin(TAU * (1.1 * h - 4 * p) + 1);
    let dy = -s * H * (.045 * Math.sin(TAU * -3 * p + 1.2) + .028 * Math.sin(TAU * -7 * p + .4));
    const l = near(-180, -575, 120), r = near(195, -560, 90);
    dy -= amp * (l * (24 * Math.sin(TAU * 4 * p) + 14 * Math.sin(TAU * 7 * p + 2)) + r * (22 * Math.sin(TAU * 5 * p + 2.4) + 12 * Math.sin(TAU * 8 * p)));
    dx += amp * (l * 13 * Math.sin(TAU * 5 * p + 1) + r * 9 * Math.sin(TAU * 6 * p + .5));
    return [x + dx, y + dy];
  }
  const f1 = v => v.toFixed(1);
  const dropPath = (x, y, w, h, lean) => `M${f1(x + lean)} ${f1(y - h)}C${f1(x + lean * .5 + w * .5)} ${f1(y - h * .5)} ${f1(x + w)} ${f1(y - h * .2)} ${f1(x + w * .8)} ${f1(y)}C${f1(x + w * .6)} ${f1(y + w * .8)} ${f1(x - w * .6)} ${f1(y + w * .8)} ${f1(x - w * .8)} ${f1(y)}C${f1(x - w)} ${f1(y - h * .2)} ${f1(x + lean * .5 - w * .5)} ${f1(y - h * .5)} ${f1(x + lean)} ${f1(y - h)}Z`;

  let uid = 0;
  function kindlingFire(el, opts = {}) {
    const dark = opts.theme === 'dark', size = opts.size || 160, id = 'kf' + (++uid);
    const [base, blobs] = dark ? DATA.D : DATA.L, wood = dark ? '#F5F5F5' : '#1B1B1F';
    const SPARK = dark ? ['#FFD9C2', '#FF9A8B', '#F77DB4'] : ['#FF7A66', '#F0569B', '#C042D8'];
    const EMBER = dark ? ['#FF9A8B', '#F77DB4', '#B79BFF'] : ['#F0569B', '#C042D8', '#6D55F0'];
    const nS = 44, nE = 12, nD = 3;
    el.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-420 -905 840 1170" height="${size}" role="img" aria-label="${opts.label || 'Loading'}" style="overflow:visible;display:block"><defs><clipPath id="${id}c"><path/></clipPath><clipPath id="${id}w"><path d="${DATA.R}"/></clipPath><filter id="${id}f" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="62"/></filter><radialGradient id="${id}g"><stop offset="0" stop-color="${dark ? '#C06BFF' : '#E25BC0'}" stop-opacity=".9"/><stop offset=".45" stop-color="#7C5CFF" stop-opacity=".35"/><stop offset="1" stop-color="#5B74FF" stop-opacity="0"/></radialGradient><radialGradient id="${id}h"><stop offset="0" stop-color="#FF7F7A"/><stop offset="1" stop-color="#F0569B" stop-opacity="0"/></radialGradient></defs>`
      + `<ellipse data-k="glow" fill="url(#${id}g)"/><g clip-path="url(#${id}c)"><rect x="-700" y="-1400" width="1400" height="1600" fill="${base}"/><g filter="url(#${id}f)">${blobs.map(b => `<ellipse data-k="b" cx="${b[0]}" cy="${b[1]}" rx="${b[2]}" ry="${b[3]}" fill="${b[4]}"/>`).join('')}</g></g>`
      + `<path data-k="d" fill="${blobs[0][4]}"/>`.repeat(nD)
      + `<g data-k="s1"><path d="${DATA.S1}" fill="${wood}"/></g><g data-k="s2"><path d="${DATA.S2}" fill="${wood}"/></g><g clip-path="url(#${id}w)"><ellipse data-k="heat" cx="0" cy="40" fill="url(#${id}h)"/></g>`
      + `<circle data-k="e"/>`.repeat(nE) + `<line data-k="s" stroke-linecap="round"/>`.repeat(nS) + `</svg>`;
    const q = k => [...el.querySelectorAll(`[data-k=${k}]`)], one = k => q(k)[0];
    const flame = el.querySelector(`#${id}c path`), glow = one('glow'), heat = one('heat'), s1 = one('s1'), s2 = one('s2'), B = q('b'), S = q('s'), E = q('e'), D = q('d');
    const set = (n, o) => { for (const k in o) n.setAttribute(k, o[k]); };

    // calm: 0 = burning, 1 = the still logo
    function render(t, calm = 0) {
      const live = 1 - calm, burn = t - INTRO;
      // 1. The sticks land, then strike twice.
      const strike = c => { const u = (t - c) / .2; return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; };
      const a = out(t / .34), b = out((t - .14) / .34), k = strike(.56) + strike(.9) * 1.25;
      const thud = t > .3 && t < .56 ? Math.sin((t - .3) / .26 * Math.PI) * 5 : 0;
      set(s1, { transform: `translate(${f1(-60 * (1 - a) - 9 * k)} ${f1(-190 * (1 - a) + thud)}) rotate(${f1(-16 * (1 - a) + 2 * k)} 0 92)`, opacity: clamp(t / .14) });
      set(s2, { transform: `translate(${f1(60 * (1 - b) + 22 * k)} ${f1(-190 * (1 - b) + thud - 8 * k)}) rotate(${f1(18 * (1 - b) - 5 * k)} 0 92)`, opacity: clamp((t - .14) / .14) });

      // 2. Sparks fly from the crossing on each strike.
      S.forEach((n, i) => {
        const second = i >= 14, t0 = (second ? .97 : .63) + rnd(i) * .08, life = .34 + rnd(i + 40) * .5, u = (t - t0) / life;
        if (u <= 0 || u >= 1 || calm === 1) return set(n, { opacity: 0 });
        const ang = -Math.PI / 2 + (i % 2 ? 1 : -1) * (.08 + rnd(i + 80) * 1.15), v = (second ? 1900 : 1300) * (.4 + rnd(i + 120) * .75), s = u * life;
        const at = s => [Math.cos(ang) * v * s * (1 - .35 * s), 40 + Math.sin(ang) * v * s + 1500 * s * s];
        const p = at(s), o = at(Math.max(0, s - .028));
        set(n, { x1: f1(o[0]), y1: f1(o[1]), x2: f1(p[0]), y2: f1(p[1]), stroke: SPARK[i % 3], 'stroke-width': f1((12 + rnd(i + 160) * 9) * (1 - u * .7)), opacity: f1(1 - u * u * u) });
      });

      // 3. A small flame catches, nearly dies, then takes.
      const g = Math.max(calm, keys(t, [[.98, 0], [1.14, .27], [1.3, .15], [1.44, .3], [1.56, .25], [2.08, 1.09], [2.36, .97], [2.6, 1]]));
      const m = Math.max(calm, smooth((t - 1.5) / .72)), gx = Math.pow(g, .72);
      const amp = live * keys(t, [[1, 1.7], [1.6, 1.8], [2.1, 1.5], [2.8, 1]]);
      let d = '';
      for (let i = 0; i < pts.length; i++) {
        const x = (seed[i][0] + (pts[i][0] - seed[i][0]) * m) * gx, y = (seed[i][1] + (pts[i][1] - seed[i][1]) * m) * g;
        const hs = g < 1 ? g : 1, w = air(x / Math.max(hs, .05), y / Math.max(hs, .05), t, amp);
        d += (i ? 'L' : 'M') + f1(w[0] * hs) + ' ' + f1(w[1] * hs);
      }
      flame.setAttribute('d', calm === 1 ? DATA.F : g > .01 ? d + 'Z' : 'M0 0');

      // 4. Colour rises through the flame.
      B.forEach((n, i) => {
        const p = t / LOOP, r = 1 + i % 3, w = live * m;
        set(n, { cx: f1((blobs[i][0] + w * 48 * Math.sin(TAU * (r * p + i * .37))) * Math.max(.35, gx)), cy: f1((blobs[i][1] + w * 85 * Math.sin(TAU * ((r + 1) * -p + i * .23))) * Math.max(.3, g)), rx: f1(blobs[i][2] * Math.max(.4, gx)), ry: f1(blobs[i][3] * Math.max(.4, g)) });
      });

      // 5. Pieces of flame break off the tip and vanish.
      D.forEach((n, i) => {
        const per = LOOP / nD, c = burn - i * per - .35, u = ((c % LOOP) + LOOP) % LOOP / .72;
        if (burn < .35 || u >= 1 || c < 0 || calm > .3) return set(n, { opacity: 0 });
        const born = t - u * .72, tip = air(0, -H, born, 1), sway = (rnd(i + 7) - .5) * 60, e = 1 - Math.pow(1 - u, 1.6);
        const w = 25 * Math.sin(Math.PI * Math.pow(u, .45)) * (1 + .25 * (i % 2));
        set(n, { d: dropPath(tip[0] + sway * e + 12 * Math.sin(u * 7 + i), tip[1] + 34 - 190 * e, w, w * 3, sway * .35), opacity: f1(clamp((1 - u) * 3)) });
      });

      // 6. Embers drift up around the flame.
      E.forEach((n, i) => {
        const life = 1.5 + rnd(i + 200) * .9, c = t - 1.7 - i * LOOP / nE, u = ((c % LOOP) + LOOP) % LOOP / life;
        if (c < 0 || u >= 1 || calm > .5) return set(n, { opacity: 0 });
        const side = i % 2 ? 1 : -1, x0 = side * (120 + rnd(i + 210) * 130), y0 = -30 - rnd(i + 220) * 90;
        set(n, { cx: f1(x0 + side * 90 * Math.sin(u * 2.1) * (.4 + rnd(i + 230)) + 26 * Math.sin(u * 9 + i * 2)), cy: f1(y0 - (620 + rnd(i + 240) * 330) * Math.pow(u, .9)), r: f1((9 + rnd(i + 250) * 8) * (1 - u * .75)), fill: EMBER[u < .3 ? 0 : u < .65 ? 1 : 2], opacity: f1(clamp(u * 8) * clamp((1 - u) * 2.2) * (.75 + .25 * Math.sin(u * 40 + i))) });
      });

      // 7. Light: a halo behind the flame and warmth on the wood.
      const fl = .84 + .1 * Math.sin(TAU * 5 * t / LOOP) + .06 * Math.sin(TAU * 11 * t / LOOP + 1), flash = clamp(1 - Math.abs(t - 1) / .1) * .9 + clamp(1 - Math.abs(t - .66) / .08) * .5;
      set(glow, { cx: 0, cy: f1(-330 * g), rx: f1(120 + 400 * g), ry: f1(120 + 500 * g), opacity: ((dark ? .42 : .2) * (g * fl + flash) * live).toFixed(3) });
      set(heat, { rx: f1(110 + 210 * g), ry: f1(70 + 90 * g), opacity: (clamp(clamp((t - .62) / .1) * .35 * clamp((1.02 - t) / .3 + .4) + g * .75) * fl * live * (t > .6 ? 1 : 0)).toFixed(3) });
    }

    const still = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, t0 = null, end = null, done;
    const tick = now => {
      if (t0 === null) t0 = now;
      const t = (now - t0) / 1000, calm = end === null ? 0 : smooth((now - end) / 480);
      render(t, calm);
      if (calm >= 1) { raf = 0; done(); } else raf = root.requestAnimationFrame(tick);
    };
    if (still) render(INTRO, 1); else if (!opts.manual) raf = root.requestAnimationFrame(tick);
    return {
      render,
      finish() { return new Promise(r => { done = r; if (!raf) return r(); end = root.performance.now(); }); },
      stop() { root.cancelAnimationFrame(raf); raf = 0; el.innerHTML = ''; }
    };
  }
  kindlingFire.INTRO = INTRO; kindlingFire.LOOP = LOOP;
  root.kindlingFire = kindlingFire;
})(window);

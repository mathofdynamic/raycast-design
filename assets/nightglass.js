/* Nightglass runtime: procedural light derived from --accent, line figures, and small tab behaviour. */
(() => {
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const rgb = v => { const c = document.createElement('canvas'); c.width = c.height = 1; const g = c.getContext('2d'); g.fillStyle = v; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data].slice(0, 3); };
  const css = (el, name) => { const p = document.createElement('i'); p.style.color = `var(${name})`; el.parentNode.appendChild(p); const v = getComputedStyle(p).color; p.remove(); return rgb(v); };
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = ss(0, 1, x - X), v = ss(0, 1, y - Y), h = (i, j) => hash(i + j * 57); return (h(X, Y) * (1 - u) + h(X + 1, Y) * u) * (1 - v) + (h(X, Y + 1) * (1 - u) + h(X + 1, Y + 1) * u) * v; };
  /* Five light forms, one material. <html data-light="arcs|bloom|ribbons|aperture|columns" data-seed="7"> sets the page;
     each canvas only names its place: data-art="hero" | "top" (inner pages, under the nav) | "foot" | "fill" (inside cards and windows).
     A form returns layers for a point: [r, k, dim]; r = 0 on the crisp lit edge, 1 where the grain dies; k = 0..1 along its length. */
  const FORMS = {
    arcs(place, w, h, R, text) {
      const P = { hero: [w / 2, h * 1.04, h * 1.04 - text + 70, 74, 6], top: [w / 2, -150, 236, 50, 5], foot: [w / 2, h + 150, 178, 32, 5], fill: [w * .74, h * 1.15, h * .5, h * .17, 6] }[place];
      const rings = Array.from({ length: P[4] }, (_, i) => ({ q: P[2] + i * P[3] + P[3] * .3 * R(i), W: P[3] * (.3 + .75 * R(i + 20)), a: (place === 'top' ? 1 : -1) * Math.PI / 2 + (R(i + 40) - .5) * 1.1, sp: .42 + .5 * R(i + 60), dim: 1 - i * .1 }));
      return (x, y, out) => { const dx = x - P[0], dy = y - P[1], q = Math.hypot(dx, dy), t = Math.atan2(dy, dx); for (const g of rings) { const r = (g.q - q) / g.W; if (r >= 0 && r < 1.4) { let d = t - g.a; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; out(r, 1 - (d / g.sp) ** 2, g.dim); } } };
    },
    bloom(place, w, h, R) {
      const down = place === 'top', rad = place === 'foot' ? w * .72 : Math.max(620, w * (.8 + .3 * R(1))), y0 = { hero: h * (w < 900 ? .9 : .8), top: 172, foot: h * .3, fill: h * .5 }[place], deep = { hero: 210, top: 170, foot: 120, fill: h * .5 }[place], ox = w * (.5 + (place === 'foot' ? 0 : (R(2) - .5) * .24)), reach = place === 'foot' ? .46 : .5;
      const cy = down ? y0 - rad : y0 + rad;
      return (x, y, out) => { const q = Math.hypot(x - ox, y - cy), k = 1 - ((x - ox) / (w * reach)) ** 2, r = (rad - q) / deep; if (r >= 0) out(r, k, 1); const e = (rad + 34 - q) / (deep * .1); if (e >= 0 && e < 1.4 && place !== 'foot') out(e, k * .8 - .15, .42); if (r < 0) out(-1, k, .24 * Math.exp(r * deep / 46)); };
    },
    ribbons(place, w, h, R) {
      const Y = { hero: w < 900 ? [.1, .15, .86, .93] : [.15, .25, .81, .9], top: [.1, .22, .33], foot: [.35, .56, .76], fill: [.14, .4, .66, .88] }[place], amp = { hero: w < 900 ? 16 : 56, top: 30, foot: 20, fill: h * .13 }[place], W = { hero: w < 900 ? 50 : 86, top: 58, foot: 42, fill: h * .24 }[place];
      const L = Y.map((v, i) => ({ y: v * h, f: 1.5 + 1.3 * R(i), p: 6.3 * R(i + 9), g: 2.2 + 2 * R(i + 18), q: 6.3 * R(i + 27), c: .5 + (R(i + 36) - .5) * .36, sp: .34 + .2 * R(i + 45), dim: 1 - (i % 2) * .22 }));
      return (x, y, out) => { const u = x / w * 6.283; for (const l of L) { const top = l.y + amp * Math.sin(u * l.f / 2 + l.p) + amp * .4 * Math.sin(u * l.f + l.q), fold = .16 + .84 * (.5 + .5 * Math.sin(u * l.g / 2 + l.q)) ** 1.4, r = (y - top) / (W * fold); if (r >= 0 && r < 1.4) out(r, 1 - ((x / w - l.c) / l.sp) ** 2, l.dim); } };
    },
    aperture(place, w, h, R, text) {
      const P = { hero: w < 900 ? [w / 2, h * .5, h * .4, 150, 17] : [w / 2, text + 128, Math.max(292, w * .215), 215, 13], top: [w / 2, -70, 130, 190, 15], foot: [w / 2, h + 24, 62, 128, 15], fill: [w * .64, h * .56, h * .22, h * .62, 12] }[place], step = 2 * Math.PI / P[4], twist = (R(1) > .5 ? 1 : -1) * (.5 + .5 * R(2)), len = Array.from({ length: P[4] }, (_, i) => P[3] * (.5 + .5 * R(i + 5))), wide = Array.from({ length: P[4] }, (_, i) => .3 + .55 * R(i + 30));
      return (x, y, out) => { const dx = x - P[0], dy = y - P[1], q = Math.hypot(dx, dy) - P[2]; if (q < 0 || q > P[3]) return; let t = (Math.atan2(dy, dx) - twist * q / P[3] + R(3) * 6.3) / step; t = ((t % P[4]) + P[4]) % P[4]; const i = Math.floor(t); if (q < len[i]) out((t - i) / wide[i], 1 - (2 * q / len[i] - 1) ** 2, 1); };
    },
    columns(place, w, h, R) {
      const hang = place === 'top', bw = { hero: w < 900 ? 40 : 84, top: 76, foot: 46, fill: Math.max(34, w * .085) }[place], E = [-bw * .4]; for (let i = 0; E[i] < w + bw; i++) E.push(E[i] + bw * (.62 + .76 * R(i)));
      const H = E.map((e, i) => { const c = Math.min(1, Math.abs(e / w - .5) * 2); return { hero: h * (w < 900 ? .08 + .16 * c + .1 * R(i + 50) : .1 + .62 * c ** 1.5 + .13 * R(i + 50)), top: 90 + 150 * R(i + 50) + 60 * c, foot: h * (.95 - .8 * c + .2 * R(i + 50) - .1), fill: h * (.25 + .7 * R(i + 50)) }[place]; });
      return (x, y, out) => { let i = 1; while (i < E.length - 1 && E[i] < x) i++; const v = (hang ? y : h - y) / Math.max(1, H[i]); if (v > 1) return; const c = Math.abs(x / w - .5) * 2, k = (1 - v) * 1.5; out((E[i] - x) / ((E[i] - E[i - 1]) * (.4 + .6 * R(i + 90))), Math.min(1, k) * (hang ? 1 - c ** 3 : 1), .62 + .38 * R(i + 70)); };
    },
  };
  function paint(c) {
    const w = c.width = c.clientWidth, h = c.height = c.clientHeight; if (!w || !h) return;
    const page = document.documentElement.dataset, tone = c.dataset.tone, seed = +(c.dataset.seed || page.seed || 7), place = c.dataset.art, form = FORMS[c.dataset.light || page.light] || FORMS.bloom;
    const B = tone === 'mono' ? [176, 180, 188] : css(c, tone === 'cool' ? '--cool' : '--accent'), C = tone === 'mono' ? [225, 228, 235] : css(c, '--cool');
    const avg = (B[0] + B[1] + B[2]) / 3, A = B.map(v => Math.max(0, Math.min(255, (avg + (v - avg) * 1.45) * .84)));
    const hot = mix(mix(B, A, .3), [255, 255, 255], .05), deep = mix(A, [0, 0, 0], .5), navy = mix(C, [4, 14, 38], .58).map((v, i) => tone === 'mono' ? v : Math.max(0, v * [.45, .8, 1.15][i]));
    const g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data, R = k => hash(seed * 13.7 + k * 5.1), at = form(place, w, h, R, w < 900 ? 200 : 300);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = (y * w + x) * 4, n = hash(x * 1.31 + y * 77.7 + seed);
      const out = (r, k, dim) => {
        if (k <= 0) return; let a, col;
        if (r < 0) { a = dim * k * (.8 + .4 * n); col = A; }
        else {
          const env = ss(0, .55, k), body = ss(1.12, .5, r + (n - .5) * .62) * (.55 + .45 * noise(x / 150 + seed, y / 130)); a = body * env * dim * Math.min(1, r * 60 + .5);
          const cool = ss(.4, .9, r + (n - .5) * .5) * (.3 + .7 * ss(.7, .1, k));
          col = mix(mix(mix(deep, A, ss(.05, .5, env * dim)), hot, ss(.02, .3, r) * ss(1, .4, r) * env), navy, cool);
        }
        if (place === 'top') a *= 1 - ss(230, 325, y);
        if (place === 'foot') a *= 1 - ss(.7, 1, Math.abs(2 * x / w - 1));
        if (a * 255 > d[p + 3]) { d[p] = col[0]; d[p + 1] = col[1]; d[p + 2] = col[2]; d[p + 3] = 255 * Math.min(1, a); }
      };
      at(x, y, out);
    }
    g.putImageData(im, 0, 0);
  }
  /* Isometric line figures for blueprint cells: <svg data-iso="layers|steps|orbit|blocks|grid"></svg> */
  const P = (x, y, z) => `${(x - y) * .866},${(x + y) * .5 - z}`;
  const slab = (x, y, z, a, b, t, k) => { const f = ['ng-i0', 'ng-i1', 'ng-i2'][k]; return `<g class="${f}"><path d="M${P(x, y + b, z)}L${P(x + a, y + b, z)}L${P(x + a, y + b, z - t)}L${P(x, y + b, z - t)}Z"/><path d="M${P(x + a, y, z)}L${P(x + a, y + b, z)}L${P(x + a, y + b, z - t)}L${P(x + a, y, z - t)}Z"/><path d="M${P(x, y, z)}L${P(x + a, y, z)}L${P(x + a, y + b, z)}L${P(x, y + b, z)}Z"/></g>`; };
  const disc = (x, y, r, t, k) => `<g class="ng-i${k}"><path d="M${x - r},${y}v${t}a${r},${r * .58} 0 0 0 ${2 * r},0v${-t}"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .58}"/></g>`;
  const FIG = {
    layers: () => slab(0, 0, 0, 190, 190, 10, 0) + slab(20, 20, 62, 150, 150, 10, 1) + slab(40, 40, 124, 110, 110, 10, 0) + slab(60, 60, 186, 70, 70, 10, 2),
    steps: () => [0, 1, 2, 3].map(i => slab(i * 56, 0, 26 + i * 34, 52, 120, 26 + i * 34, i === 3 ? 1 : 0)).join('') + slab(168, 34, 136, 52, 52, 8, 2),
    orbit: () => disc(0, 40, 130, 12, 0) + disc(0, 26, 88, 12, 1) + disc(0, 12, 44, 12, 0) + disc(96, 14, 17, 9, 2) + disc(-58, 58, 11, 7, 2),
    blocks: () => slab(0, 0, 60, 70, 70, 60, 0) + slab(80, 0, 100, 70, 70, 100, 1) + slab(80, 0, 108, 70, 70, 8, 2) + slab(0, 80, 30, 70, 70, 30, 0) + slab(80, 80, 60, 70, 70, 60, 0),
    grid: () => { let o = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) o += slab(i * 46, j * 46, 8 + (i === 2 && j === 1 ? 30 : 0), 40, 40, 8 + (i === 2 && j === 1 ? 30 : 0), i === 2 && j === 1 ? 2 : (i + j) % 3 ? 0 : 1); return o; },
  };
  document.querySelectorAll('svg[data-iso]').forEach(v => { v.innerHTML = (FIG[v.dataset.iso] || FIG.blocks)(); const b = v.getBBox(), m = 6; v.setAttribute('viewBox', `${b.x - m} ${b.y - m} ${b.width + 2 * m} ${b.height + 2 * m}`); v.style.width = b.width + 2 * m + 'px'; v.style.maxWidth = '100%'; v.style.overflow = 'visible';
    /* data-labels="Roof,Rooms,Ground": mono callouts with leader lines, alternating right and left, top to bottom */
    (v.dataset.labels || '').split(',').filter(Boolean).forEach((t, i, all) => { const y = b.y + b.height * (.14 + .7 * i / Math.max(1, all.length - 1)), r = i % 2 === 0, e = r ? b.x + b.width + 16 : b.x - 16, f = b.x + b.width * (r ? .66 : .34); v.insertAdjacentHTML('beforeend', `<g class="ng-call"><path d="M${f},${y}H${e}"/><circle cx="${f}" cy="${y}" r="1.6"/><text x="${e + (r ? 6 : -6)}" y="${y + 3.500}" text-anchor="${r ? 'start' : 'end'}">${t}</text></g>`); }); });
  /* Blueprint cells touching the frame get rules that run on past it */
  document.querySelectorAll('.ng-blue').forEach(g => [...g.children].forEach(c => { if (c.offsetLeft < 4) c.classList.add('at-l'); if (c.offsetLeft + c.offsetWidth > g.clientWidth - 4) c.classList.add('at-r'); }));
  /* Rail arrows: <button data-rail="prev|next"> inside the same section as .ng-rail */
  document.querySelectorAll('[data-rail]').forEach(b => b.addEventListener('click', () => b.closest('section').querySelector('.ng-rail').scrollBy({ left: b.dataset.rail === 'next' ? 416 : -416, behavior: 'smooth' })));
  const all = () => document.querySelectorAll('canvas[data-art]').forEach(paint);
  all(); let t, last = innerWidth; addEventListener('resize', () => { if (innerWidth === last) return; last = innerWidth; clearTimeout(t); t = setTimeout(all, 200); });
  /* Tabs: [data-tabs] holds buttons[aria-selected][data-show="id"]; prices switch with data-set="yearly" and [data-yearly][data-monthly]. */
  document.querySelectorAll('[data-tabs]').forEach(box => box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    box.querySelectorAll('button').forEach(o => { const on = o === b; o.setAttribute('aria-selected', on); const t = o.dataset.show && document.getElementById(o.dataset.show); if (t) t.hidden = !on; });
    /* Prices: <span data-monthly="$12" data-yearly="$10" data-max-monthly="$22" data-max-yearly="$18">. Period buttons: data-set="yearly"; level buttons inside a plan: data-level="" or "max". */
    if (b.dataset.set) document.documentElement.dataset.period = b.dataset.set;
    if (b.dataset.level !== undefined) b.closest('.ng-plan').dataset.level = b.dataset.level;
    if (b.dataset.set || b.dataset.level !== undefined) document.querySelectorAll('[data-monthly]').forEach(n => {
      const per = document.documentElement.dataset.period || 'yearly', lv = n.closest('.ng-plan')?.dataset.level, key = lv ? lv + per[0].toUpperCase() + per.slice(1) : per;
      n.textContent = n.dataset[key] ?? n.dataset[per] ?? '';
    });
  }));
})();

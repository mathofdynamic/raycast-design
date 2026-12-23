/* Nightglass runtime: procedural light art derived from --accent, plus small tab behaviour.
   <canvas class="ng-art" data-art="streaks|fins|silk" data-seed="3"></canvas> ; data-tone="mono" for grey light. */
(() => {
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const rgb = v => { const c = document.createElement('canvas'); c.width = c.height = 1; const g = c.getContext('2d'); g.fillStyle = v; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data].slice(0, 3); };
  const css = (el, name) => { const p = document.createElement('i'); p.style.color = `var(${name})`; el.parentNode.appendChild(p); const v = getComputedStyle(p).color; p.remove(); return rgb(v); };
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = ss(0, 1, x - X), v = ss(0, 1, y - Y), h = (i, j) => hash(i + j * 57); return (h(X, Y) * (1 - u) + h(X + 1, Y) * u) * (1 - v) + (h(X, Y + 1) * (1 - u) + h(X + 1, Y + 1) * u) * v; };
  /* Slats of the home hero, generated per brand: data-seed changes count, spacing, widths, reach and lean; data-flip mirrors the direction. */
  const slats = seed => {
    const r = k => hash(seed * 13.7 + k * 5.1), lean = .72 + .4 * r(1), step = 96 + 34 * r(2), rise = 58 + 26 * r(3), big = r(4) > .5 ? 2 : 1, out = [];
    for (let i = -5; i <= 5; i++) {
      const o = Math.abs(i - .4 * (big - 1)), w = o < big ? 104 + 44 * r(20 + i) : o < big + 1 ? 48 + 36 * r(20 + i) : o < big + 2 ? 14 + 14 * r(20 + i) : 3;
      out.push([i * step + 24 * (r(40 + i) - .5), -i * rise + 40 * (r(60 + i) - .5), w, 138 + 52 * r(80 + i)]);
    }
    return { lean, out };
  };
  function paint(c) {
    const w = c.width = c.clientWidth, h = c.height = c.clientHeight; if (!w || !h) return;
    const tone = c.dataset.tone, seed = +(c.dataset.seed || 3), kind = c.dataset.art;
    const B = tone === 'mono' ? [176, 180, 188] : css(c, tone === 'cool' ? '--cool' : '--accent'), C = tone === 'mono' ? [225, 228, 235] : css(c, '--cool');
    const avg = (B[0] + B[1] + B[2]) / 3, A = B.map(v => Math.max(0, Math.min(255, (avg + (v - avg) * 1.45) * .84)));
    const deep = mix(mix(A, [0, 0, 0], .5), C, .05), hot = mix(mix(B, A, .3), [255, 255, 255], .05), navy = mix(C, [4, 14, 38], .58).map((v, i) => tone === 'mono' ? v : Math.max(0, v * [.45, .8, 1.15][i])), side3 = tone ? A : css(c, '--tone-3');
    const g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
    const put = (x, y, col, a) => { const p = (y * w + x) * 4; if (a * 255 < d[p + 3]) return; d[p] = col[0]; d[p + 1] = col[1]; d[p + 2] = col[2]; d[p + 3] = 255 * a; };
    const R = (x, y) => hash(x * 1.31 + y * 77.7 + seed);
    if (kind === 'slats') {
      const z = Math.min(1, Math.max(.62, w / 1100)), P = slats(seed), flip = 'flip' in c.dataset;
      for (const [cx, cy, wd, reach] of P.out) {
        const L = reach * z, thin = wd < 4 ? .3 : 1;
        for (let y = Math.max(0, Math.ceil(h / 2 + cy * z - L)); y < Math.min(h, h / 2 + cy * z + L); y++) {
          const v = (y - h / 2 - cy * z) / L, k = 1 - v * v, ex = w / 2 + cx * z + v * L * P.lean, W = wd * z * ss(-1.02, -.35, v) * Math.pow(ss(1.04, -.1, v), .75) * 1.06 + .6;
          for (let s = 0; s < W * 1.3 + 1; s++) {
            const x0 = Math.floor(ex) - s, x = flip ? w - 1 - x0 : x0; if (x < 0 || x >= w) continue;
            const r = s / W, n = R(x, y), body = ss(1.12, .55, r + (n - .5) * .62), aa = s ? 1 : ex - Math.floor(ex);
            const a = body * ss(0, .16, k) * thin * aa; if (a < .05) continue;
            const ends = ss(.35, 1, Math.abs(v + .1)), cool = thin < 1 ? .9 : ss(.34, .8, r + (n - .5) * .5) * (.35 + .65 * ends);
            put(x, y, mix(mix(A.map(v => v * .92), hot, ss(.03, .45, r)), navy, cool), a);
          }
        }
      }
    } else if (kind === 'fins') {
      const tops = [58, 8, 6, 18, 40, 62];
      for (let i = 0; i < 6; i++) for (let y = tops[i]; y < h; y++) {
        const t = (y - tops[i]) / (h - tops[i]), ex = w * .1 + i * 95 + (y - tops[i]) * 1.18, wd = i ? 4 + (140 - i * 25) * ss(.12, .95, t) : 40 + 90 * t;
        for (let s = 0; s < wd; s++) {
          const x = Math.floor(ex) - s; if (x < 0 || x >= w) continue;
          const body = (1 - ss(wd * .4, wd, s)) * ss(0, .3, t) * (s ? 1 : ex - Math.floor(ex)), lit = 1 - ss(0, 10, s);
          const hue = mix(mix(A, deep, .45 - .35 * t), side3, i / 5 * .5 * (.4 + .6 * t));
          put(x, y, mix(hue, mix(hot, [255, 255, 255], .25), lit * .7 * ss(.3, 1, t)), Math.min(1, body * (.8 + lit * .2)));
        }
      }
    } else if (kind === 'silk') {
      for (let i = 0; i < 4; i++) for (let x = 0; x < w; x++) {
        const m = h * (.4 + i * .13) + Math.sin(x / w * 5 + i * 1.3 + seed) * h * .16, b = .2 + .8 * noise(x / 210 + i * 9, seed);
        for (let s = 0; s < h * .3; s++) { const y = Math.round(m + s); if (y >= 0 && y < h) put(x, y, A, Math.exp(-s / (h * .06)) * b * .75); }
      }
    } else {
      /* irregular bands: widths, reach, focus and brightness all vary; data-fill bleeds to every edge (cards, windows) */
      const fill = 'fill' in c.dataset, E = [-1400]; for (let i = 0; E[i] < 2600; i++) E.push(E[i] + 62 + 92 * hash(i * 2.7 + seed));
      const lo = 0, hi = w, slim = w < 700;
      for (let y = 0; y < h; y++) { let b = 0; for (let x = lo; x < hi; x++) {
        const u = x - w / 2 + 700 - y * .88; while (E[b + 1] <= u) b++; if (E[b] > u) continue;
        const bw = E[b + 1] - E[b], f = (u - E[b]) / bw, h1 = hash(b * 3.7 + seed), h2 = hash(b * 1.9 + seed * 2.3), pow = fill ? .6 + .4 * h1 : .55 + .5 * h1;
        const cx = Math.abs(x + (fill ? 0 : y * .1) - w * .47) / w, side = fill || slim ? 1 : 1 - ss(.14 + .08 * h2, .3, cx); if (!side) continue;
        const end = fill ? h * 1.6 : h * (.42 + .2 * h2), q = y + (1 - f) * 70, fall = 1 - ss(end * .45, end, q); if (!fall) continue;
        const soft = .25 + .5 * hash(b + seed), n = noise(y / 120 + b * 5.3 + f * .8, b * 3.1 + seed), m = noise(x / 90 + b, y / 70 + seed);
        const I = side * fall * pow * (.25 + .75 * ss(.2, .7, n)) * (.6 + .4 * m) * (.1 + .9 * ss(0, soft, f)) * (1 - ss(1 - 1.6 / bw, 1, f));
        const cool = ss(.62, .9, noise(x / 210 + seed, y / 150 + b * .7));
        put(x, y, mix(mix(mix(deep, A, ss(.1, .6, I)), hot, ss(.55, 1, f) * ss(.5, .9, I) * .8), navy, cool * .6), Math.min(1, I * 1.1 * (1 + (R(x, y) - .5) * .14)));
      } }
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

#!/usr/bin/env node
// Render a finished page at 1440 and 390 px and fail on layout defects.
// usage: node render_check.mjs <page.html> [more.html] [--out shots]
// Needs Playwright, resolved from the current folder (npm i playwright). CHROME_PATH overrides the browser.
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { pathToFileURL } from 'url';
const av = process.argv.slice(2), oi = av.indexOf('--out'), out = oi >= 0 ? av.splice(oi, 2)[1] : 'shots';
if (!av.length) { console.error('usage: node render_check.mjs <page.html> [more.html] [--out shots]'); process.exit(2); }
let pw; try { pw = createRequire(path.join(process.cwd(), 'x.js'))('playwright'); } catch { console.error('Playwright not found in this folder. Run: npm i playwright && npx playwright install chromium'); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
const b = await pw.chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}); let bad = 0;
for (const f of av) for (const w of [1440, 390]) {
  const m = w < 900, c = await b.newContext({ viewport: { width: w, height: m ? 844 : 900 }, deviceScaleFactor: m ? 2 : 1, isMobile: m, hasTouch: m }), p = await c.newPage(), fail = [];
  p.on('pageerror', e => fail.push('script error: ' + e.message));
  await p.goto(pathToFileURL(path.resolve(f)).href, { waitUntil: 'networkidle', timeout: 90000 }).catch(e => fail.push('load: ' + e.message.split('\n')[0]));
  const r = await p.evaluate(async W => {
    await document.fonts.ready; await new Promise(r => setTimeout(r, 500));
    // Mobile browsers widen the layout instead of scrolling, so compare with the requested width.
    const wide = Math.max(innerWidth, document.documentElement.scrollWidth), clipped = e => { for (let q = e.parentElement; q && q !== document.body; q = q.parentElement) if (getComputedStyle(q).overflowX !== 'visible') return true; return false; };
    const over = wide > W + 1 ? [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > W + 1 && !clipped(e); }).slice(0, 4).map(e => e.tagName.toLowerCase() + '.' + String(e.className.baseVal ?? e.className).split(' ')[0]) : [];
    const cut = [...document.querySelectorAll('h1,h2,h3,p,a.ng-btn')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.left < -1 || r.right > W + 1) && !clipped(e); }).slice(0, 4).map(e => e.textContent.trim().slice(0, 30));
    const art = [...document.querySelectorAll('canvas[data-art]')].filter(c => { if (!c.clientWidth) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i] > 60) return false; return true; }).map(c => c.dataset.art);
    return { wide, over, cut, art, fonts: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/"/g, '')), left: document.documentElement.innerHTML.includes('>>> PASTE') };
  }, w);
  if (r.wide > w + 1) fail.push(`sideways overflow: page is ${r.wide}px wide (${r.over.join(', ') || 'a pseudo-element'})`);
  if (r.cut.length) fail.push('text cut at the edge: ' + r.cut.join(' | ')); if (r.art.length) fail.push('empty light canvas: ' + r.art.join(', '));
  if (!r.fonts.includes('Inter')) fail.push('Inter did not load (check the network, then the font link)'); if (r.left) fail.push('PASTE markers left: run build.py');
  const n = path.join(out, path.basename(f).replace(/\.html?$/, '') + '-' + w + '.jpg'); await p.screenshot({ path: n, fullPage: true, type: 'jpeg', quality: 78, timeout: 120000 }).catch(e => fail.push('screenshot: ' + e.message.split('\n')[0]));
  console.log(`${fail.length ? 'FAIL' : 'ok  '} ${path.basename(f)} @${w} -> ${n}` + fail.map(x => '\n     ' + x).join('')); bad += fail.length; await c.close();
}
await b.close(); process.exit(bad ? 1 : 0);

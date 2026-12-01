// The hero's field (owner, 1 Dec 2026: the first screen "shouldn't be just blue solid ... something nice BUT
// EXTREMELY SIMPLE ... and mouse interactive"; then "improve the background as well"). The site's own field
// (src/motion/page-field.ts: 3 px squares on the page-wide 40 px grid, about one cell in five, some Green, never on
// words) carried into the hero, which that field leaves out, on a canvas behind the copy and the art. Three things
// move it, each quiet:
// - Under a fine pointer the grid lights up in a square around it: every point within reach shows a square that
//   grows, brightens and leans a few pixels towards the pointer, as if gathering there; the light fades behind it.
// - When the art says so (a `heroartripple` event: an answer coming in, a visitor's report), a square ripple runs
//   out through the field from that point, lighting the squares it passes.
// - Now and then one square of the field brightens and dims again, so the field is never quite still.
// The copy's words, buttons and links, and whatever the art covers (window.augurHeroArtCovers), stay clear. It
// draws only while something moves; reduced motion keeps the plain field, touch has no pointer light; print and
// forced colours hide it.
(() => {
const hero = document.querySelector('[data-home-hero]');
const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
if (!hero || !ctx) return;
const F = __FIELD__;
canvas.className = 'hero-field'; canvas.setAttribute('aria-hidden', 'true');
hero.prepend(canvas);
const hash = (c, r, salt) => { let h = Math.imul(c + 1, 73856093) ^ Math.imul(r + 1, 19349663) ^ Math.imul(salt, 83492791); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const reduced = matchMedia('(prefers-reduced-motion: reduce)'), fine = matchMedia('(hover: hover) and (pointer: fine)');
let cells = [], heat = new Float32Array(0), dpr = 1, raf = 0, last = 0, aim = false, px = -1e4, py = -1e4, lx = -1e4, ly = -1e4, visible = true;
let ripples = [], twinkles = [], clock = 0;

// Which grid points the hero holds, and which of them are clear of words, controls and the art.
const layout = () => {
const r = hero.getBoundingClientRect(), w = hero.clientWidth, h = hero.clientHeight;
if (!w || !h) return;
dpr = Math.min(2, window.devicePixelRatio || 1);
canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
const left = r.left + scrollX, top = r.top + scrollY, M = F.margin, blocked = [];
const range = document.createRange(), copy = hero.querySelector('.hero-copy');
if (copy) { const walk = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT); for (let n = walk.nextNode(); n; n = walk.nextNode()) { if (!n.nodeValue.trim()) continue; range.selectNodeContents(n); for (const b of range.getClientRects()) blocked.push(b); } }
for (const el of hero.querySelectorAll('a, button, [data-scroll-cue]')) blocked.push(el.getBoundingClientRect());
const clear = (x, y) => !blocked.some(b => b.width && x > b.left - M && x < b.right + M && y > b.top - M && y < b.bottom + M);
const covers = window.augurHeroArtCovers || (() => false);
cells = [];
for (let c = Math.ceil((left - F.offset) / F.grid); F.offset + c * F.grid < left + w; c++) for (let q = Math.ceil((top - F.offset) / F.grid); F.offset + q * F.grid < top + h; q++) {
const x = F.offset + c * F.grid - left, y = F.offset + q * F.grid - top, cx = r.left + x, cy = r.top + y;
if (!clear(cx, cy) || covers(cx, cy)) continue;
const on = hash(c, q, 1) < F.density, green = hash(c, q, 2) < F.green, step = Math.floor(hash(c, q, 3) * F.steps) / Math.max(1, F.steps - 1);
const [lo, hi] = green ? F.greenOpacity : F.paperOpacity;
cells.push({ x, y, on, green, a: on ? lo + (hi - lo) * step : 0 });
}
heat = new Float32Array(cells.length);
ripples = []; twinkles = [];
draw();
};

// One frame: each square's light is the most of the pointer's, a ripple's and a twinkle's.
const draw = () => {
ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
for (let k = 0; k < cells.length; k++) {
const c = cells[k];
let I = heat[k], R = 0;
for (const r of ripples) { const age = clock - r.at, d = Math.max(Math.abs(c.x - r.x), Math.abs(c.y - r.y)), front = age * F.rippleSpeed; R = Math.max(R, r.strength * Math.exp(-(((d - front) / F.rippleWidth) ** 2)) * Math.max(0, 1 - age / F.rippleLife)); }
for (const t of twinkles) if (t.k === k) R = Math.max(R, Math.sin(Math.PI * Math.min(1, (clock - t.at) / F.twinkle)) * .8);
I = Math.max(I, R);
if (!c.on && I < .01) continue;
// Lean towards the pointer, by the pointer's share of the light only.
let ox = 0, oy = 0;
if (heat[k] > .01) { const dx = lx - c.x, dy = ly - c.y, d = Math.hypot(dx, dy) || 1; ox = dx / d * F.pull * heat[k]; oy = dy / d * F.pull * heat[k]; }
const s = (F.size + F.lift * I) * dpr, a = Math.min(1, c.a + I * (c.green ? F.greenGlow : F.glow));
if (a < .01) continue;
ctx.globalAlpha = a; ctx.fillStyle = c.green && (c.on || I > .5) ? '#2ae7a8' : '#f5f5f8';
const e = Math.max(1, Math.round(s)), x = Math.round((c.x + ox) * dpr - e / 2), y = Math.round((c.y + oy) * dpr - e / 2);
ctx.fillRect(x, y, e, e);
}
ctx.globalAlpha = 1;
};

const frame = now => {
raf = 0;
const dt = last ? Math.min(.05, (now - last) / 1000) : 0;
last = now; clock += dt;
const r = hero.getBoundingClientRect(), x = px - r.left, y = py - r.top, keep = Math.exp(-dt / F.fade);
if (aim) { lx = x; ly = y; }
let live = false;
for (let k = 0; k < cells.length; k++) {
const c = cells[k], d = Math.max(Math.abs(c.x - x), Math.abs(c.y - y)), t = aim && d < F.reach ? Math.pow(1 - d / F.reach, 2) : 0;
heat[k] = Math.max(t, heat[k] * keep);
if (heat[k] > .01) live = true;
}
ripples = ripples.filter(rp => clock - rp.at < F.rippleLife);
twinkles = twinkles.filter(tw => clock - tw.at < F.twinkle);
draw();
if (live || aim || ripples.length || twinkles.length) raf = requestAnimationFrame(frame); else last = 0;
};
const wake = () => { if (!raf && !document.hidden && visible) raf = requestAnimationFrame(frame); };
hero.addEventListener('pointermove', e => {
if (e.pointerType !== 'mouse' || !fine.matches || reduced.matches || document.hidden) return;
px = e.clientX; py = e.clientY; aim = true; wake();
}, { passive: true });
hero.addEventListener('pointerleave', () => { aim = false; wake(); }, { passive: true });
hero.addEventListener('heroartripple', e => {
if (reduced.matches || !cells.length) return;
const r = hero.getBoundingClientRect();
ripples.push({ x: e.detail.x - r.left, y: e.detail.y - r.top, strength: Math.min(1, e.detail.strength ?? 1), at: clock });
wake();
});
// Twinkles: every so often one lit square of the field brightens and dims, while the hero is in view.
setInterval(() => {
if (reduced.matches || document.hidden || !visible || !cells.length) return;
for (let n = 0; n < 6; n++) { const k = Math.floor(Math.random() * cells.length); if (cells[k].on) { twinkles.push({ k, at: clock }); break; } }
wake();
}, F.twinkleEvery);
new IntersectionObserver(entries => { visible = entries.some(entry => entry.isIntersecting); }).observe(hero);

// Lay out again once fonts have settled, the art has mounted, or anything changes size (the announcement's
// drop-in moves the hero down the page).
let timer = 0;
const schedule = () => { clearTimeout(timer); timer = setTimeout(layout, 120); };
document.fonts?.ready.then(schedule, schedule); schedule();
hero.addEventListener('heroart', schedule);
new ResizeObserver(schedule).observe(document.body);
addEventListener('resize', schedule);
reduced.addEventListener('change', () => { aim = false; heat.fill(0); ripples = []; twinkles = []; draw(); });
})();

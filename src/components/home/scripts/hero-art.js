// The hero's art engine (hero experiments, owner, 1 Dec 2026: heroes "similar to thumbnail stuff", then "something
// user interactive"). Each picture is a scene in the blog covers' language: Paper squares that grow and brighten
// with light, one part in Green, on Navy. This file draws them; hero-art-a.js to hero-art-d.js are the scenes, and
// each registers itself with `augurHeroArt(name, make)`. Hero.astro names the scene in `data-hero-art` (G, the
// question on the map, since 1 Dec 2026) and, in development only, lets `?hero=a` to `g` pick another in the
// browser, so the sketches can be compared on the real page.
// A scene draws a 16:9 scene of 1600 x 900 units on a canvas in the hero's art layer, cropped like object-fit:
// cover at 90% 50% (home-extra.css places and fades the layer), at every width. The markup is a still of the
// scene, rendered from its code; no-JavaScript visitors keep it, reduced motion draws the scene's still state and
// stops, and the scene plays while the hero is on screen and the tab is visible, holding its frame otherwise.
// On a first-visit arrival the scene builds itself (heroTimeline.art). Print and forced colours hide the layer.
// Interaction is an extra, never needed to see the idea: under a fine pointer the squares near it grow and
// brighten, as if it were a light; a click or a tap is passed to the scene, and so is a drag where the scene takes
// one. The layer itself never takes the pointer; the hero listens, and links, buttons and the copy are left alone.
(() => {
const box = document.querySelector('[data-hero-art]');
const hero = box && box.closest('[data-home-hero]');
const INTRO = __ART__;
let started = false;
window.augurHeroArt = (name, make) => { if (box && hero && !started && box.dataset.heroArt === name) { started = true; start(make); } };

const start = make => {
const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
if (!ctx || !('IntersectionObserver' in window) || !('ResizeObserver' in window) || !document.fonts) return;
const VW = 1600, VH = 900, FPS = 60, NAVY = '#0e0e21', PAPER = [245, 245, 248], GREEN = [42, 231, 168];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = x => { const t = clamp(x); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const pulse = (x, w) => Math.exp(-(x / w) * (x / w));
const inOut = x => { const t = clamp(x); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const outCubic = x => 1 - Math.pow(1 - clamp(x), 3);
const seeded = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// Ink: how much of each P-unit cell a drawing covers, from 0 to 1, on a COLS x ROWS grid.
const ink = (P, paint) => {
const c = document.createElement('canvas'); c.width = VW; c.height = VH;
const g = c.getContext('2d', { willReadFrequently: true });
g.fillStyle = '#fff'; paint(g);
const cols = Math.ceil(VW / P), rows = Math.ceil(VH / P), d = g.getImageData(0, 0, VW, VH).data, cover = new Float32Array(cols * rows);
for (let py = 0; py < VH; py++) { const row = (py / P | 0) * cols; for (let px = 0; px < VW; px++) { const a = d[(py * VW + px) * 4 + 3]; if (a) cover[row + (px / P | 0)] += a; } }
for (let k = 0; k < cover.length; k++) cover[k] /= 255 * P * P;
return { cover, cols, rows, P, at: (i, j) => i < 0 || j < 0 || i >= cols || j >= rows ? 0 : cover[j * cols + i] };
};
const FONT = s => `600 ${s}px Sora, ui-sans-serif, system-ui, sans-serif`;
const measure = (text, size) => { const g = document.createElement('canvas').getContext('2d'); g.font = FONT(size); return g.measureText(text); };

// Drawing: squares and bars are batched by colour and opacity, and their edges are snapped to device pixels, so
// neighbours share an edge exactly and a closed block has no seams. `g` mixes Paper (0) into Green (1).
let view = [1, 0, 0];
const batches = new Map(), colours = new Map();
const rect = (x0, y0, x1, y1, a, g = 0) => {
if (a <= .01 || x1 - x0 <= .1 || y1 - y0 <= .1) return;
const qa = Math.round(clamp(a) * 40), qg = Math.round(clamp(g) * 20);
if (!qa) return;
const key = qa * 21 + qg;
let list = batches.get(key); if (!list) batches.set(key, list = []);
const X0 = Math.round(view[0] * x0 + view[1]), X1 = Math.round(view[0] * x1 + view[1]), Y0 = Math.round(view[0] * y0 + view[2]), Y1 = Math.round(view[0] * y1 + view[2]);
list.push(X0, Y0, Math.max(1, X1 - X0), Math.max(1, Y1 - Y0));
};
const put = (x, y, s, a, g = 0) => { if (s > .2) rect(x - s / 2, y - s / 2, x + s / 2, y + s / 2, a, g); };
const flush = () => {
for (const [key, list] of batches) {
const qa = key / 21 | 0, qg = key % 21;
let fill = colours.get(qg);
if (!fill) colours.set(qg, fill = `rgb(${PAPER.map((v, n) => Math.round(lerp(v, GREEN[n], qg / 20))).join(',')})`);
ctx.globalAlpha = qa / 40; ctx.fillStyle = fill;
ctx.beginPath(); for (let n = 0; n < list.length; n += 4) ctx.rect(list[n], list[n + 1], list[n + 2], list[n + 3]); ctx.fill();
}
batches.clear(); ctx.globalAlpha = 1;
};
// Words: queued while the scene draws and set over the squares. `size` is in scene units, so words scale with the
// picture, but never under `min` CSS pixels (12 by default), so they stay readable on a phone. `font` is 'body'
// (Schibsted Grotesk 400) or 'display' (Sora 600); `plate` sets a Navy block behind them, for words over the Earth.
let dpr = 1, texts = [];
const FAMILY = { body: ['400', '"Schibsted Grotesk", ui-sans-serif, system-ui, sans-serif'], display: ['600', 'Sora, ui-sans-serif, system-ui, sans-serif'] };
const devicePx = (size, min = 12) => Math.max(size * view[0], min * dpr);
const fontOf = (font, px) => `${FAMILY[font || 'body'][0]} ${px}px ${FAMILY[font || 'body'][1]}`;
const tctx = document.createElement('canvas').getContext('2d');
const textWidth = (str, size, font, min) => { tctx.font = fontOf(font, devicePx(size, min)); return tctx.measureText(str).width / view[0]; };
const wrap = (str, width, size, font, min) => { const lines = []; let line = ''; for (const w of str.split(' ')) { const next = line ? line + ' ' + w : w; if (line && textWidth(next, size, font, min) > width) { lines.push(line); line = w; } else line = next; } if (line) lines.push(line); return lines; };
const text = (str, x, y, o = {}) => { if ((o.a ?? 1) > .01) texts.push({ str, x, y, o }); };
// A word's real size in scene units, once the floor has had its say: for spacing lines.
const unit = (size, min = 12) => devicePx(size, min) / view[0];
// CSS pixels in scene units, for padding that should not shrink on a phone.
const cssUnits = n => n * dpr / view[0];
// Panels: filled boxes (square corners, in scene units) set over the squares and under the words.
let panels = [];
const fill = (x0, y0, x1, y1, colour, a = 1) => { if (a > .01) panels.push([x0, y0, x1, y1, colour, a]); };
const flushPanels = () => {
ctx.setTransform(1, 0, 0, 1, 0, 0);
for (const [x0, y0, x1, y1, colour, a] of panels) { ctx.globalAlpha = clamp(a); ctx.fillStyle = colour; const X0 = Math.round(view[0] * x0 + view[1]), Y0 = Math.round(view[0] * y0 + view[2]); ctx.fillRect(X0, Y0, Math.round(view[0] * x1 + view[1]) - X0, Math.round(view[0] * y1 + view[2]) - Y0); }
panels = []; ctx.globalAlpha = 1;
};
const flushText = () => {
ctx.setTransform(1, 0, 0, 1, 0, 0);
for (const { str, x, y, o } of texts) {
const px = devicePx(o.size || 18, o.min), X = view[0] * x + view[1], Y = view[0] * y + view[2], a = clamp(o.a ?? 1), g = o.g || 0;
ctx.font = fontOf(o.font, px); ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic';
if (o.plate) { const w = ctx.measureText(str).width, pad = px * .45, left = o.align === 'center' ? X - w / 2 : o.align === 'right' ? X - w : X; ctx.globalAlpha = a * .88; ctx.fillStyle = NAVY; ctx.fillRect(Math.round(left - pad), Math.round(Y - px * (o.base === 'middle' ? .5 : .95) - pad * .6), Math.round(w + pad * 2), Math.round(px * 1.25 + pad * 1.2)); }
ctx.globalAlpha = a; ctx.fillStyle = o.ink || `rgb(${PAPER.map((v, n) => Math.round(lerp(v, GREEN[n], g))).join(',')})`;
ctx.fillText(str, Math.round(X), Math.round(Y));
}
texts = []; ctx.globalAlpha = 1;
};

// The visitor's light: a fine pointer over the art carries a soft light that grows and brightens the squares
// under it; a tap leaves a short flash where it lands.
let lens = 0, lx = 0, ly = 0, px = 0, py = 0, aim = false, flashAt = -9, fx = 0, fy = 0, clock = 0;
const LIGHT = 120;
const light = (x, y) => {
let L = lens > .01 ? lens * pulse(Math.hypot(x - lx, y - ly), LIGHT) : 0;
const f = clock - flashAt;
if (f < 1.2) L = Math.max(L, pulse(Math.hypot(x - fx, y - fy) - f * 260, 70) * (1 - f / 1.2) * .8);
return L;
};
const pointer = { x: 0, y: 0, active: false };

// The Earth, which every scene draws: the globe screened into squares on a P-unit grid, lit from the top left and a
// little in front, its pole leaning right by `tilt`, turning west to east so places travel to the right. Land is
// large Paper squares, the sea small faint ones, and the night side and the rim fade into Navy, so no round
// outline shows. Coastlines are simplified rings of [longitude, latitude], painted once onto a 720 x 360 map
// (half a degree a pixel) whose coverage the squares read.
const LAND = [
[-168,66,-162,70,-156,71.3,-141,69.6,-128,70,-115,68.5,-95,72,-82,73,-80,69,-87,66,-94,61,-92,57,-82,55,-79,52,-77,58,-78,62,-72,62,-64,60,-61,56,-56,52,-59,48,-66,45,-70,43,-70,41.5,-74,40.5,-76,38,-76,35,-81,31.5,-80,27,-80.5,25.2,-82,27,-83,29.8,-87,30.3,-90,29.2,-94,29.6,-97,27.8,-97.5,25,-97.7,22,-96,19,-94.5,18.4,-91,18.8,-90.4,21,-87,21.5,-88,17,-88.5,15.8,-84,15.8,-83.5,11,-81.7,9,-79.5,9.5,-77.4,8.6,-78,7,-80,7.4,-81,8,-83,8.3,-85.7,10,-86,11.5,-87.5,13,-91,13.9,-94,16,-97,15.8,-100,16.8,-104.5,19,-105.6,20.4,-105.4,22,-108,25,-110,27.5,-112.6,31,-114.7,31.7,-114,30,-111,25,-110,23,-112,24.5,-114,27,-115,29.5,-117,32.5,-118.5,34,-120.6,34.6,-122.4,37.2,-124,40,-124.4,43,-124,46.2,-124.7,48.4,-123,49,-127,50.5,-130,54,-133,57,-137,58.5,-140,59.8,-146,60.5,-151,59.3,-154,57.5,-157,56.5,-162,55,-164,54.6,-160,58.5,-162,60,-165,62,-165,64.5],
[-73,78,-60,82,-35,83.5,-20,82,-18,77,-22,72,-22,70,-26,68,-34,66,-40,65,-43,60,-48,61,-52,64,-54,67,-55,70,-58,75,-66,76],
[-80,73.5,-72,72,-65,68,-62,66.5,-66,64,-73,66,-78,69],
[-120,74,-100,79,-85,82,-65,82.5,-75,78,-90,76,-100,73,-110,72],
[-80,-2,-81,-5,-79,-8,-76.5,-14,-71,-18,-70.3,-23,-71.5,-30,-71.7,-37,-73.5,-42,-74,-47,-75.5,-50,-73,-53.5,-68.5,-55.5,-66,-55,-68.5,-52,-69,-50,-65.8,-47.5,-67.5,-46,-65,-42,-62,-39,-57.5,-38,-56.7,-36.4,-58.5,-34.5,-53.5,-34,-51,-31,-48.5,-27,-48.5,-25.5,-44.5,-23,-41,-22,-39,-17.5,-39,-13.5,-37,-11,-35,-7.5,-35,-5.2,-37.5,-4.6,-40,-3,-44,-2.3,-48,-1,-50,0,-51,4,-54,5.8,-57,6,-60,8.3,-62,10.7,-64.5,10.2,-68,10.5,-71,12.3,-72.3,11.5,-75.5,10.5,-77.3,8.5,-77.4,7,-78,3,-79,1],
[-9,37,-6,36.2,-2,36.7,0,38.7,0.5,40.5,3.2,42,3.5,43.3,7,43.6,9,44.4,10.5,43,12.5,41.5,15.6,38,16.2,38.7,18.5,40.2,16.9,41.2,14,42.7,12.3,44.6,13.7,45.6,15,44.5,19.4,41.8,19.5,40,21,38.4,22.8,36.5,24,38,23,39.5,26.5,40.8,26.2,39.4,26.3,38.2,27.6,37,29.2,36.7,30.6,36.6,32.5,36.1,34.7,36.8,36.2,36.6,35.9,35.9,35.9,34.7,35.5,33.9,34.9,32.8,34.2,31.2,34.9,29.5,34.6,28.1,35.2,28.1,36.5,26.2,37.5,24.8,38.5,23.7,39.1,21.8,40.2,20.2,41.2,18.6,42.8,16.4,42.7,15.7,43.5,12.7,45.4,13,49,14.2,52.2,16,55.3,17.6,56.6,18.6,57.8,19,58.5,20.5,59.8,22.4,58.8,23.5,57.4,23.9,56.4,24.9,56,26,54,24.1,52.6,24.2,51.6,24.3,51,24.5,50.5,25.2,50.1,26.6,48.8,27.6,48,29,47.8,30.6,48.6,30,50.1,30.2,52,27.8,54.7,26.5,56.4,27.2,57.4,25.7,61.5,25.1,66.5,25.4,68.4,23.6,70,22.9,69.2,22.3,70.5,20.8,72.6,21.4,72.9,20.8,72.8,19.2,73.5,16,74.7,13,75.7,11.4,76.6,8.9,77.3,8.1,78,8.6,79.8,10.3,80.2,13.5,80.3,15.9,82,17,85,19.3,86.2,20,87,21.4,88.8,21.6,90.5,22.2,91.8,22.2,92.4,20.6,94.3,18.5,94.2,16,95.5,15.8,97.4,17,98,15,98.7,12.5,98.3,10.6,98.5,8.2,100.3,6.5,100.3,4.5,101.4,2.8,103.5,1.3,104.2,1.4,103.5,2.8,103.4,4.5,102.5,6,101,6.8,100.3,7.5,99.5,9.2,99.2,11,100,13.4,100.9,12.6,102.3,12.2,103,11,104.8,10.3,105,8.6,107,10.4,109,11.6,109.3,13,108.8,15.4,106.6,17.3,105.7,18.7,106.5,20.5,108,21.6,109.5,21.5,110.2,20.1,110.5,21,113.8,22.4,116.5,23,118,24.4,119.5,25.5,120.5,27.2,121.5,29,121.9,30.8,121,32.2,119.2,35,120.3,36,122.5,37.4,119.5,37.1,118.8,37.5,117.6,38.4,118,39.2,121,40.9,121.5,40.2,125,39.8,125,38,126.8,37.8,126.3,36.7,126.5,34.4,129,35.1,129.5,36.2,128,39,129.6,41,131,42.6,133,42.8,135.5,43.7,138.5,46.6,140.5,48.5,141.5,51,141,53.2,137.5,53.8,135,54.7,138,55,140.5,57.7,143,59.3,148,59.4,152,59,155,59.3,159,61.8,160,60.5,158,58,156.8,57.8,155.5,57,156,53.5,156.6,51,158.5,52.8,160,54,162,56,163,57.8,163.5,59.8,170,60,174,61.8,178.5,62.5,177,64.5,180,65,180,69,176,69.8,170,70,167,69.6,163,69.7,160,70.8,155,71,150,71.6,147,72.3,141,72.7,137,71.5,131,71,128,73,124,73.2,118,73.6,113.5,73.6,112,76.2,107,76.8,104.3,77.7,101,77,96,76,87,74.8,80.5,73.6,77,72.2,74,68,72.5,72.7,68.5,72.5,66,69.5,61,69.8,59,68.5,53,68.7,46,68,44,68.4,41,67.7,36,69,33,69.3,31,70.2,28.5,70.9,25,71.1,21.5,70.2,18.5,69.7,16,68.6,14.6,67.6,13,66,11,64.8,8,63.5,5.3,62.5,5,61,5.2,59,6,58.1,8,58.1,9.5,58.9,10.6,59,11.8,58,12.5,56.7,12.8,55.6,14.2,55.4,16,56.2,16.5,57,18,59,18.8,60,17.3,61,17.5,62.3,19,63.5,21.5,64.7,24.5,65.8,25.3,65,21.5,63.2,21.5,61.5,22.5,60.2,25,60.3,30,60,28,59.7,24.4,59.4,23.5,57.2,21,57,21.2,55.2,18.5,54.6,14,54,11,54.2,10.5,56,10.5,57.7,8.2,57,8.6,55.5,8.5,53.8,5,53.4,4,51.6,2.5,51.1,1.5,50,-1.5,48.7,-4.7,48.5,-2.5,47.3,-1.2,46,-1.8,43.4,-9.3,43.2,-9,39],
[-5.7,50,-3,50.6,1.4,51.2,1.7,52.7,0.2,53.5,-0.5,54.5,-1.6,55.6,-2,57,-1.8,57.6,-3.5,58.6,-5,58.6,-6.2,57.5,-5.6,56.2,-6.2,55.5,-4.9,54.8,-3.2,54.9,-3.4,54,-2.9,53.3,-4.7,52.8,-4.2,51.7,-5.3,51.7,-3.1,51.2],
[-6,52.2,-6.2,53.9,-5.6,54.6,-7.3,55.4,-8.5,54.4,-10,54.2,-9.8,53.2,-10.2,51.8,-8.5,51.6],
[-24,65.5,-22,66.4,-16,66.5,-13.6,65.2,-15,64.3,-18,63.4,-22.5,63.8],
[-17,21,-17,14.7,-16.7,12.4,-15,11,-13.2,9,-11,6.8,-7.5,4.4,-4,5.2,1,5.9,3,6.3,4.5,6.3,6,4.3,8.5,4.6,9.7,3.5,9.5,1.5,9.3,-0.5,11.8,-4.5,12.3,-6,13.2,-8.8,13.6,-11.8,12.5,-14.5,11.8,-17.3,14.5,-22.8,15.2,-27.2,16.5,-28.6,18.2,-31.6,18.4,-34,20,-34.8,22.5,-33.9,25.6,-34,27.4,-33.2,30,-31.3,31.3,-29.4,32.5,-28.5,32.9,-26.2,35.4,-24.1,35.5,-21.5,34.7,-19.7,36.8,-17.8,39.4,-16.7,40.6,-14.2,40.5,-10.5,39.3,-8,39.2,-4.7,41,-1.9,43.1,0.4,46,2.4,48.2,4.8,49.8,8.3,51.2,11.6,48.5,11.3,45,10.4,43.2,11.7,42.6,13.4,41,14.5,39.4,15.8,38.5,18,37.3,21,36.9,22,35.6,23.9,34.4,26.2,33.6,27.8,32.4,29.8,32.3,31.3,29,30.9,25,31.6,23.2,32.2,20,30.8,19.6,30.5,18.8,30.4,15.6,31.6,13,32.8,11.1,33.3,10.1,34.3,11,35.7,10.8,36.9,8.4,36.9,6.2,37.1,3,36.8,-0.6,35.8,-2.2,35.2,-5.9,35.8,-6.6,34,-9.6,32.5,-9.8,30,-11.5,28,-13.2,27.6,-14.6,25.6,-16.6,22.8],
[44,-25,47,-25,48.5,-20,49.5,-16,50.3,-15.5,49,-12,47.5,-14,44.5,-16.2,44,-20,43.3,-22.5],
[114,-22,113.5,-26,115,-34,117.8,-35,123.5,-33.9,126,-32.3,131,-31.5,134,-32.8,137.6,-33.5,138.4,-34.6,139.6,-37.2,141,-38.3,144.3,-38.2,146.4,-39,150,-37.5,150.8,-34.8,152.5,-32,153.6,-28.2,153.1,-25.5,150.8,-22.5,149.2,-21,146.3,-19,145.4,-15,143.6,-14,142.5,-10.7,141.6,-13,141.5,-15.5,140.8,-17.4,139,-17.2,136.5,-15.6,135.4,-14.7,136.8,-12.2,133,-11.3,131,-12.2,129.5,-14.8,127,-13.9,125,-14.6,123.4,-17,122.2,-18.2,120,-19.8,117,-20.6],
[144.5,-40.8,148.3,-40.9,148.2,-43.2,146,-43.6,144.7,-41.6],
[172.7,-34.4,174.5,-36,176,-37.5,178.3,-37.7,177,-39.3,176,-41.3,174.8,-41.2,174.6,-39.8,173.8,-39.2,174.6,-37],
[172.7,-40.5,174.2,-41.7,172.8,-43.6,171.2,-44.5,170.6,-45.9,169,-46.6,166.5,-46,167,-45,168.4,-44,170.8,-42.8],
[130,31.3,131.3,31.4,132,33.2,134.7,33.8,136,33.5,137,34.6,139,34.8,140.8,35.7,141,38,142,39.5,141.5,41.4,140,40.5,139.8,38.5,138.5,37.3,137,37,136,35.8,133,35.5,131,34.5,130,33.5],
[140,42,141.5,41.8,143.3,42,145.5,43.3,144,44.2,141.7,45.4,141.3,43.3],
[120.2,22.6,121,22,121.9,25,121,25.2],
[95.3,5.6,97.5,5.2,100.3,2.3,103.7,-1,106,-3.2,106,-5.8,104.6,-5.9,102.3,-4,100.3,-0.8,98.6,1.7],
[109,1.5,109.5,-0.5,110.2,-3,114.5,-4,116.5,-3,117.6,0,119,1,117.8,4.2,119.2,5.3,117,7,115.4,5.4,113,3.2,111,1.8],
[105.2,-6.8,108,-6.5,111,-6.5,114.5,-7.7,114.3,-8.7,110,-8.1,106.4,-7.4],
[119.5,-5.5,120.5,-2,119.5,0,120.9,1.3,124.9,1.5,121.5,0.5,123.3,-0.8,121.3,-1.8,122.8,-4.6,121,-3,120.4,-5.5],
[131,-1,134,-1,138,-1.8,141,-2.6,145,-4.2,147.5,-6,147.9,-8,150,-10.3,147,-10.1,146,-8.2,143.5,-9,141,-9.1,139,-8.1,138,-8.4,137.7,-5.5,135,-4.4,132.7,-4],
[120.5,18.5,122.3,18.4,122.2,16.3,121.5,15.5,124,13,123,13.6,121.5,13.9,120.6,14.5,120,16],
[122,7,126,6.3,126.6,7.5,125.5,9.8,123.5,8.6],
[79.8,6,81.8,7.2,80.2,9.8],
[-85,21.8,-82,23.1,-77,21.8,-74.2,20.2,-77.6,19.9,-80,21.6],
[-74.4,18.5,-71.6,19.9,-68.4,18.6,-71.5,17.6],
[51.5,71.5,55,70.5,57,70.7,54,73,56,74.5,61,76,68,76.9,59,75.5,55,72.6],
[11,78.5,17,76.6,22,77.5,27,79,20,80.3,12,79.8],
[-180,-90,180,-90,180,-72,150,-68,120,-66.5,90,-66.5,60,-67,30,-69.5,0,-70,-30,-73,-60,-64,-58,-63,-62,-66,-68,-72,-90,-73,-120,-74,-150,-77,-180,-78]
];
const MW = 720, MH = 360;
let landMap = null;
const landAt = (lon, lat) => {
if (!landMap) {
const c = document.createElement('canvas'); c.width = MW; c.height = MH;
const g = c.getContext('2d', { willReadFrequently: true });
g.fillStyle = '#fff';
for (const ring of LAND) { g.beginPath(); for (let n = 0; n < ring.length; n += 2) { const x = (ring[n] + 180) / 360 * MW, y = (90 - ring[n + 1]) / 180 * MH; n ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill(); }
const d = g.getImageData(0, 0, MW, MH).data;
landMap = new Float32Array(MW * MH);
for (let k = 0; k < landMap.length; k++) landMap[k] = d[k * 4 + 3] / 255;
}
let u = Math.floor((lon / (2 * Math.PI) + .5) * MW) % MW; if (u < 0) u += MW;
return landMap[clamp(Math.floor((.5 - lat / Math.PI) * MH), 0, MH - 1) * MW + u];
};
const earth = ({ x: GX, y: GY, r: R, P = 10, tilt = 20, turn = 20, spin = -2 * Math.PI / 80 }) => {
const T = tilt * Math.PI / 180, PX = Math.sin(T), PY = -Math.cos(T), E1X = Math.cos(T), E1Y = Math.sin(T);
const LX = -.52, LY = -.58, LZ = .63, LN = Math.hypot(LX, LY, LZ);
const shine = (nx, ny, nz) => Math.max(0, (nx * LX + ny * LY + nz * LZ) / LN);
const cells = [];
for (let j = Math.floor((GY - R) / P); j <= Math.ceil((GY + R) / P); j++) for (let i = Math.floor((GX - R) / P); i <= Math.ceil((GX + R) / P); i++) {
const x = (i + .5) * P, y = (j + .5) * P, nx = (x - GX) / R, ny = (y - GY) / R, rr = nx * nx + ny * ny;
if (rr >= 1) continue;
const nz = Math.sqrt(1 - rr);
cells.push({ x, y, i, j, nz, lam: shine(nx, ny, nz), rim: smooth(nz * 3.2), lat: Math.asin(clamp(nx * PX + ny * PY, -1, 1)), lon: Math.atan2(nx * E1X + ny * E1Y, nz) });
}
const E = {
GX, GY, R, P, cells, shine, turn: turn * Math.PI / 180, speed: spin, base: spin, held: false, land: landAt,
// A place on the sphere to the picture at the current turn: its point and its normal.
project: (lon, lat, at = E.turn) => {
const lv = lon - at, cl = Math.cos(lat), e1 = cl * Math.sin(lv), e2 = cl * Math.cos(lv), p = Math.sin(lat);
const nx = e1 * E1X + p * PX, ny = e1 * E1Y + p * PY;
return { x: GX + nx * R, y: GY + ny * R, nx, ny, nz: e2 };
},
// The place under a point of the picture, or null off the Earth.
at: (x, y) => {
const nx = (x - GX) / R, ny = (y - GY) / R, rr = nx * nx + ny * ny;
if (rr >= 1) return null;
return [Math.atan2(nx * E1X + ny * E1Y, Math.sqrt(1 - rr)) + E.turn, Math.asin(clamp(nx * PX + ny * PY, -1, 1))];
},
inside: (x, y) => Math.hypot(x - GX, y - GY) < R,
// A place on land, on the lit side facing the viewer.
pick: (random, least = .45) => {
for (let n = 0; n < 80; n++) {
const c = cells[Math.floor(random() * cells.length)];
if (c.nz < least || c.lam < least) continue;
if (landAt(c.lon + E.turn, c.lat) > .5) return [c.lon + E.turn, c.lat];
}
return null;
},
// A cell's square at the current turn, with the visitor's light L: [size, opacity, land?].
square: (c, L = 0) => {
const f = landAt(c.lon + E.turn, c.lat), lam = c.lam;
if (f > .05) return [Math.min(P * .82, P * (.22 + .6 * lam) * Math.sqrt(Math.min(1, f * 1.4)) + P * .2 * L), Math.min(1, (.16 + .84 * lam) * c.rim + .3 * L), true];
return [P * (.12 + .16 * lam + .14 * L), Math.min(1, (.05 + .2 * (.1 + .9 * lam) * lam) * c.rim + .16 * L), false];
},
// `tint`, if given, says how far each cell's square turns Green (0 to 1).
draw: (fade = 1, tint) => { for (const c of cells) { const r = api.reveal(c.x, c.y), sq = E.square(c, light(c.x, c.y)); put(c.x, c.y, sq[0] * r, sq[1] * r * fade, tint ? tint(c) : 0); } },
// Its own pace, plus what a drag adds, coasting back.
step: dt => { if (!E.held) { E.speed += (E.base - E.speed) * (1 - Math.exp(-dt * 2.2)); E.turn += E.speed * dt; } },
drag: dx => { E.held = true; E.turn -= dx / R; E.speed = lerp(E.speed, clamp(-dx / R / .016, -1.2, 1.2), .5); },
release: () => { E.held = false; }
};
return E;
};

const api = { VW, VH, NAVY, clamp, smooth, lerp, pulse, inOut, outCubic, seeded, ink, FONT, measure, put, rect, text, textWidth, wrap, unit, px: cssUnits, fill, light, pointer, earth, build: 1, still: false,
// The arrival's reveal: a front runs diagonally from the top left of the art's box over `span` units.
reveal: (x, y, x0 = 760, y0 = 120, span = 1300) => api.build >= 1 ? 1 : smooth((api.build * 1.45 - ((x - x0) + (y - y0)) / span) / .45) };
const scene = make(api);
const STILL = scene.still || 0;

let glow = null;
const makeGlow = () => {
const G = scene.glow || [1150, 450, 560];
glow = ctx.createRadialGradient(view[0] * G[0] + view[1], view[0] * G[1] + view[2], 0, view[0] * G[0] + view[1], view[0] * G[1] + view[2], view[0] * G[2]);
glow.addColorStop(0, 'rgba(52,60,140,.26)'); glow.addColorStop(1, 'rgba(52,60,140,0)');
};
const draw = (t, dt) => {
// The canvas is clear, so the hero's field (hero-field.js) shows through around the art; the still under it is
// hidden once the canvas has drawn.
ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
ctx.clearRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = glow; ctx.fillRect(0, 0, canvas.width, canvas.height);
scene.frame(t, dt);
flush(); flushPanels(); flushText();
};

// Size the canvas to the layer (layout size, so the arrival's scale doesn't count) and crop the scene like cover.
const size = () => {
const w = box.clientWidth, h = box.clientHeight;
dpr = Math.min(2, window.devicePixelRatio || 1);
if (!w || !h) return false;
const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
const s = Math.max(w / VW, h / VH);
view = [s * dpr, (w - VW * s) * .9 * dpr, (h - VH * s) / 2 * dpr];
// The part of the scene the layer shows, so a scene can keep its words inside it.
api.seen = [-view[1] / view[0], -view[2] / view[0], (pw - view[1]) / view[0], (ph - view[2]) / view[0]];
makeGlow();
return true;
};
const toScene = (x, y) => {
const r = box.getBoundingClientRect(), w = box.clientWidth, h = box.clientHeight;
if (!r.width || !w) return null;
const dpr = canvas.width / w;
return [((x - r.left) * w / r.width * dpr - view[1]) / view[0], ((y - r.top) * h / r.height * dpr - view[2]) / view[0]];
};

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const entering = hero.dataset.heroArrival === 'entering';
let time = entering ? 0 : STILL, buildFrom = 0, last = 0, drawn = 0, raf = 0, visible = false, printing = false, mounted = false, ready = false;
api.build = entering ? 0 : 1;
hero.addEventListener('heroreplay', () => { api.build = 0; buildFrom = 0; time = 0; if (scene.replay) scene.replay(); });
const running = () => ready && visible && !document.hidden && !reduced.matches;
const halt = () => { if (raf) cancelAnimationFrame(raf); raf = 0; last = 0; };
const frame = now => {
raf = 0;
if (!running()) { sync(); return; }
const dt = last ? Math.min(.05, (now - last) / 1000) : 0;
last = now;
if (api.build < 1) {
if (hero.dataset.heroArrival !== 'entering') api.build = 1;
else { if (!buildFrom && document.documentElement.dataset.intro !== 'loading') buildFrom = now + INTRO.delay; api.build = buildFrom ? clamp((now - buildFrom) / INTRO.build) : 0; }
}
if (api.build >= 1 || !scene.holdDuringBuild) time += dt;
clock += dt;
lens += ((aim ? 1 : 0) - lens) * (1 - Math.exp(-dt * 8)); lx += (px - lx) * (1 - Math.exp(-dt * 18)); ly += (py - ly) * (1 - Math.exp(-dt * 18));
if (now - drawn >= 1000 / FPS - 2) { draw(time, dt); drawn = now; }
raf = requestAnimationFrame(frame);
};
const sync = () => {
if (!ready) return;
if (printing) { halt(); return; }
if (!mounted) { if (!size()) return; canvas.setAttribute('aria-hidden', 'true'); box.append(canvas); mounted = true; draw(time, 0); const still = box.querySelector('img'); if (still) still.style.visibility = 'hidden'; hero.dispatchEvent(new Event('heroart')); }
if (reduced.matches) { halt(); api.still = true; api.build = 1; time = STILL; aim = false; lens = 0; draw(time, 0); box.dataset.art = 'still'; return; }
api.still = false;
if (!running()) { halt(); box.dataset.art = 'paused'; return; }
box.dataset.art = 'running';
if (!raf) raf = requestAnimationFrame(frame);
};

// The pointer. The hero listens; links, buttons and the copy keep theirs. A fine pointer lights the squares and,
// where the scene takes one, drags; a press that barely moves is a tap, whatever the pointer.
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const ignore = target => target instanceof Element && !!target.closest('a, button, input, .hero-copy');
let down = null, dragging = false;
const setCursor = c => { if (hero.style.cursor !== c) hero.style.cursor = c; };
const live = () => mounted && box.dataset.art === 'running';
hero.addEventListener('pointermove', e => {
if (!live()) return;
const p = toScene(e.clientX, e.clientY);
const mouse = e.pointerType === 'mouse' && fine.matches;
if (!p || ignore(e.target) && !dragging) { aim = false; pointer.active = false; setCursor(''); return; }
px = p[0]; py = p[1]; pointer.x = p[0]; pointer.y = p[1];
const inside = p[0] >= 0 && p[0] <= VW && p[1] >= 0 && p[1] <= VH;
aim = mouse && inside; pointer.active = aim;
if (down && dragging) { if (scene.drag) scene.drag(p[0] - down.x, p[1] - down.y, e); down.x = p[0]; down.y = p[1]; down.moved = true; }
else if (down && Math.hypot(e.clientX - down.cx, e.clientY - down.cy) > 6) { down.moved = true; if (mouse && scene.drag && down.grab) { dragging = true; hero.setPointerCapture?.(e.pointerId); } }
if (mouse) setCursor(dragging ? 'grabbing' : inside && scene.hit ? scene.hit(p[0], p[1]) || '' : '');
if (scene.hover) scene.hover(aim ? p : null);
}, { passive: true });
hero.addEventListener('pointerleave', () => { aim = false; pointer.active = false; if (!dragging) setCursor(''); if (scene.hover) scene.hover(null); }, { passive: true });
hero.addEventListener('pointerdown', e => {
if (!e.isPrimary || e.button > 0 || ignore(e.target) || !live()) return;
const p = toScene(e.clientX, e.clientY);
if (!p) return;
down = { x: p[0], y: p[1], cx: e.clientX, cy: e.clientY, at: performance.now(), moved: false, grab: !!(scene.drag && (scene.grab ? scene.grab(p[0], p[1]) : scene.hit && scene.hit(p[0], p[1]) === 'grab')) };
// A press on something the scene drags (the Earth) is the scene's, not the page's: no text selection starts from
// it, even when the drag runs on across the copy. A press anywhere else keeps the browser's own behaviour.
if (down.grab && e.pointerType === 'mouse') e.preventDefault();
}, { passive: false });
hero.addEventListener('selectstart', e => { if (down && down.grab) e.preventDefault(); });
const up = e => {
if (!down) return;
const p = toScene(e.clientX, e.clientY), was = down;
down = null;
if (dragging) { dragging = false; if (scene.release) scene.release(); hero.releasePointerCapture?.(e.pointerId); setCursor(''); return; }
if (!p || was.moved || performance.now() - was.at > 600 || ignore(e.target)) return;
flashAt = clock; fx = p[0]; fy = p[1];
if (scene.tap) scene.tap(p[0], p[1]);
};
hero.addEventListener('pointerup', up, { passive: true });
hero.addEventListener('pointercancel', () => { down = null; if (dragging) { dragging = false; if (scene.release) scene.release(); } }, { passive: true });

// The scenes read their shapes from Sora, so they wait for the font (the headline preloads it).
// A ripple for the field (hero-field.js): a scene point and a strength, sent as page coordinates.
api.ripple = (x, y, strength = 1) => {
const r = box.getBoundingClientRect(), w = box.clientWidth;
if (!mounted || !w) return;
const k = r.width / w / dpr;
hero.dispatchEvent(new CustomEvent('heroartripple', { detail: { x: r.left + (view[0] * x + view[1]) * k, y: r.top + (view[0] * y + view[2]) * k, strength } }));
};
// Where the art stands, for the field: a point of the page (client pixels) the scene says it covers.
window.augurHeroArtCovers = (x, y) => { if (!mounted || !scene.covers) return false; const p = toScene(x, y); return !!p && scene.covers(p[0], p[1]); };
Promise.all([document.fonts.load(FONT(100), '?Yes'), document.fonts.load('400 16px "Schibsted Grotesk"', 'Yes')]).catch(() => {}).then(() => { if (scene.init) scene.init(); ready = true; sync(); });
new IntersectionObserver(entries => { visible = entries.some(entry => entry.isIntersecting); sync(); }).observe(hero);
new ResizeObserver(() => { if (mounted && size()) draw(time, 0); }).observe(box);
document.addEventListener('visibilitychange', sync);
reduced.addEventListener('change', sync);
addEventListener('beforeprint', () => { printing = true; sync(); });
addEventListener('afterprint', () => { printing = false; sync(); });
addEventListener('pageshow', event => { if (event.persisted) sync(); });
};
})();

// Hero art F, the answer assembled (hero-art.js draws it, its Earth and its words). A, made a little less
// abstract: above the Earth stand the question (one of the homepage's own, applications.ts) and its answer as a
// word screened into squares, only faintly there at first. Reports rise from places all over the day side and
// each one lands on a slice of the word, which lights up where it lands, until the whole word reads; then the
// Green full stop sets it, as on the blog covers. It holds, fades back to its ghost, and the next question comes:
//   0 to .6 s the question, 1.4 to 5.2 s fourteen reports set off, about 6.7 s the full stop,
//   6.7 to 10.8 s the answer holds, 10.8 to 11.6 s it fades, 11.6 to 13 s the Earth alone.
// Interaction: drag the Earth to turn it; a click or tap on it sends a report of the visitor's own from that place,
// which lights the next dark slice. The still is the first question, answered.
augurHeroArt('f', A => {
const { clamp, smooth, lerp, pulse, inOut, put, light, text } = A;
const QUESTIONS = __QUESTIONS__;
const P = 8, LOOP = 13, LEFT = 910, TOP = 150, TS = 20, YH = 118, BASE = 335;
const SEND = [1.4, 5.2], COUNT = 14, FLY = 1.4, STOP = 6.55, FADE = [10.8, 11.6];
const random = A.seeded(808);
let E, words = [], reports = [], mine = [], loopNo = -1, now = 0;

// Each answer once: its squares in slices, left to right, and its full stop.
const prepare = answer => {
const m = A.measure('Y', 100), size = YH / m.actualBoundingBoxAscent * 100, w = A.measure(answer, size);
const x = LEFT + w.actualBoundingBoxLeft, ink = A.ink(P, g => { g.font = A.FONT(size); g.fillText(answer, x, BASE); });
const cells = [];
for (let j = 0; j < ink.rows; j++) for (let i = 0; i < ink.cols; i++) {
const v = ink.at(i, j);
if (v < .12) continue;
const cx = (i + .5) * P, cy = (j + .5) * P, l = clamp(1 - .75 * (cy - (BASE - YH)) / YH - .12 * (cx - LEFT) / (w.width || 1), .15, 1), f = Math.min(1, v * 1.3);
cells.push({ x: cx, y: cy, s: P * (.34 + .54 * l) * Math.sqrt(f), a: (.32 + .68 * l) * Math.min(1, .45 + f) });
}
cells.sort((m, n) => m.x - n.x);
// Slices: the word cut left to right into one slice a report, and the reports take them in a shuffled order.
const slices = Array.from({ length: COUNT }, (_, n) => cells.slice(Math.floor(n * cells.length / COUNT), Math.floor((n + 1) * cells.length / COUNT)));
const order = slices.map((_, n) => n).sort(() => random() - .5);
const k = Math.max(2, Math.round(YH * .2 / P)), sx = Math.round((x + w.actualBoundingBoxRight + size * .07) / P) * P;
return { answer, cells, slices, order, stop: { x: sx + k * P / 2, y: BASE - k * P / 2, size: k * P } };
};

const init = () => {
E = A.earth({ x: 1120, y: 578, r: 204 });
words = QUESTIONS.map(q => prepare(q.answer));
for (let n = 0; n < COUNT; n++) reports.push({ at: SEND[0] + (SEND[1] - SEND[0]) * n / (COUNT - 1) + (random() - .5) * .12 });
};

const path = (f, u) => { const e = inOut(u), q = 1 - e; return [q * q * q * f.sx + 3 * q * q * e * f.lx + 3 * q * e * e * f.ex + e * e * e * f.ex, q * q * q * f.sy + 3 * q * q * e * f.ly + 3 * q * e * e * (f.ey + 160) + e * e * e * f.ey]; };
const launch = (f, lon, lat, slice) => {
const p = E.project(lon, lat), mid = slice.length ? slice[Math.floor(slice.length / 2)] : { x: LEFT, y: BASE };
Object.assign(f, { lon, lat, slice, sx: p.x, sy: p.y, lx: p.x + p.nx * 60, ly: p.y + p.ny * 60 - 20, ex: mid.x, ey: mid.y });
};

const frame = (t, dt) => {
now = t;
const loop = A.still ? 0 : Math.floor(t / LOOP), u = A.still ? 8.5 : t % LOOP, n = loop % QUESTIONS.length, Q = QUESTIONS[n], W = words[n];
if (loop !== loopNo) { loopNo = loop; W.lit = new Map(); W.order.forEach((s, k) => W.lit.set(s, reports[k].at + FLY)); for (const r of reports) r.lon = undefined; mine = []; }
if (A.still) E.turn = 20 * Math.PI / 180; else E.step(dt);
E.draw();
const gone = smooth((u - FADE[0]) / (FADE[1] - FADE[0]));
// Reports: from a lit place on land up into their slice of the word.
const flying = [];
if (!A.still) {
reports.forEach((r, k) => { if (u >= r.at && r.lon === undefined) { const p = E.pick(random); if (p) launch(r, p[0], p[1], W.slices[W.order[k]]); else r.lon = null; } if (r.lon != null) flying.push([r, u - r.at]); });
for (const m of mine) flying.push([m, u - m.at]);
}
for (const [f, age] of flying) {
if (age < 0 || age > FLY + .4) continue;
const p = E.project(f.lon, f.lat), mark = age < .25 ? smooth(age / .25) : 1 - smooth((age - .4) / .5);
if (p.nz > 0 && mark > 0) put(p.x, p.y, P * 1.3, mark * smooth(p.nz * 4), 1);
const v = age / FLY;
if (v >= 1) continue;
const h = path(f, v);
put(h[0], h[1], P * 1.15, 1, 1);
for (let s = 1; s < 4; s++) { const b = path(f, clamp(v - s * .022)); put(b[0], b[1], P * (.8 - .12 * s), .55 * Math.pow(.6, s - 1), 1); }
}
// The word: a faint ghost; each slice lights up as its report lands, its squares turning Green for a moment.
W.slices.forEach((slice, s) => {
const at = A.still ? 0 : W.lit.get(s), lit = smooth((u - at) / .3) * (1 - gone), flash = pulse(u - at - .08, .14);
for (const c of slice) {
const r = A.reveal(c.x, c.y), L = light(c.x, c.y);
put(c.x, c.y, lerp(P * .22, c.s, lit) * (1 + .25 * L) * r, Math.min(1, lerp(.16, c.a, lit) + .45 * flash + .25 * L) * r, flash * .9);
}
});
// The full stop, once every slice has landed.
const done = Math.max(...W.order.map(s => W.lit.get(s) ?? 0)), set = A.still ? 1 : smooth((u - Math.max(done, STOP)) / .3) * (1 - gone);
put(W.stop.x, W.stop.y, W.stop.size * (.6 + .4 * set), set, 1);
// The question, over the word, left-aligned with it.
const shown = A.still ? 1 : smooth(u / .6) * (1 - gone);
// It grows upward from its place over the word, so on a phone, where words keep a readable size, it never
// runs into the word.
const lines = A.wrap(Q.question, 470, TS, 'body', 13), lh = A.unit(TS, 13) * 1.3, top = Math.min(TOP, BASE - YH - 34 - (lines.length - 1) * lh);
lines.forEach((line, k) => text(line, LEFT, top + k * lh, { size: TS, min: 13, a: .85 * shown * A.reveal(LEFT, TOP) }));
};

return {
still: 8.5, glow: [1110, 440, 640], init, frame,
covers: (x, y) => (E && Math.hypot(x - E.GX, y - E.GY) < E.R + 24) || (x > LEFT - 30 && x < LEFT + 520 && y > TOP - 40 && y < BASE + 30),
hit: (x, y) => E && E.inside(x, y) ? 'grab' : '',
drag: dx => E.drag(dx), release: () => E.release(),
// The visitor's report lights the first slice still dark when it lands.
tap: (x, y) => {
const p = E.at(x, y), u = now % LOOP, W = words[Math.floor(now / LOOP) % QUESTIONS.length];
if (!p || !W.lit || u > STOP - FLY - .1) return;
const lands = u + FLY, s = W.order.find(k => W.lit.get(k) > lands);
if (s === undefined) return;
W.lit.set(s, lands);
const f = { at: u }; launch(f, p[0], p[1], W.slices[s]); mine.push(f);
}
};
});

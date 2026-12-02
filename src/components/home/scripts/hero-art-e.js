// Hero art E, reports with their word (hero-art.js draws it, its Earth and its words). A, made a little less
// abstract: the empty square above the Earth sits beside its question, one of the homepage's own (applications.ts).
// Reports rise from places all over the day side, each carrying the word it reports, and fill the square; when it
// is full it closes into one Green square with the answer written in it. It holds, the question and the answer
// fade, and the next question takes their place:
//   0 to .6 s the question, 1.4 to 5.2 s sixteen reports set off, about 6.5 s the square closes,
//   6.9 to 10.8 s the answer holds, 10.8 to 11.6 s it fades, 11.6 to 13 s the Earth alone.
// Interaction: drag the Earth to turn it; a click or tap on it sends a report of the visitor's own from that place.
// The still is the first question, answered.
augurHeroArt('e', A => {
const { clamp, smooth, lerp, pulse, inOut, put, light, text } = A;
const QUESTIONS = __QUESTIONS__;
const P = 10, LOOP = 13, K = 8, BX = 930, BY = 160, TX = BX + K * P + 26, TW = 300, TS = 21;
const SEND = [1.4, 5.2], COUNT = 16, FLY = 1.4, CLOSE = [6.5, 6.9], FADE = [10.8, 11.6];
const random = A.seeded(321);
let E, block = [], reports = [], mine = [], loopNo = -1, now = 0;

const init = () => {
E = A.earth({ x: 1120, y: 562, r: 214 });
for (let b = 0; b < K; b++) for (let a = 0; a < K; a++) block.push({ x: BX + (a + .5) * P, y: BY + (b + .5) * P, rank: random() });
block.sort((m, n) => m.rank - n.rank);
for (let n = 0; n < COUNT; n++) {
const at = SEND[0] + (SEND[1] - SEND[0]) * n / (COUNT - 1) + (random() - .5) * .12;
const cells = block.slice(Math.floor(n * block.length / COUNT), Math.floor((n + 1) * block.length / COUNT));
for (const c of cells) c.plan = at + FLY;
reports.push({ at, cells });
}
};

const path = (f, u) => { const e = inOut(u), q = 1 - e; return [q * q * q * f.sx + 3 * q * q * e * f.lx + 3 * q * e * e * f.ex + e * e * e * f.ex, q * q * q * f.sy + 3 * q * q * e * f.ly + 3 * q * e * e * (f.ey + 140) + e * e * e * f.ey]; };
const launch = (f, lon, lat) => { const p = E.project(lon, lat); Object.assign(f, { lon, lat, sx: p.x, sy: p.y, lx: p.x + p.nx * 60, ly: p.y + p.ny * 60 - 20, ex: f.cells.length ? f.cells[0].x : BX + K * P / 2, ey: f.cells.length ? f.cells[0].y : BY + K * P }); };

const frame = (t, dt) => {
now = t;
const loop = A.still ? 0 : Math.floor(t / LOOP), u = A.still ? 8.5 : t % LOOP, Q = QUESTIONS[loop % QUESTIONS.length];
if (loop !== loopNo) { loopNo = loop; for (const c of block) c.turn = c.plan; for (const r of reports) r.lon = undefined; mine = []; }
if (A.still) E.turn = 20 * Math.PI / 180; else E.step(dt);
E.draw();
// Reports: a Green square carrying its word, from a lit place on land up into its cell of the square.
const flying = [];
if (!A.still) {
for (const r of reports) { if (u >= r.at && r.lon === undefined) { const p = E.pick(random); if (p) launch(r, p[0], p[1]); else r.lon = null; } if (r.lon != null) flying.push([r, u - r.at]); }
for (const m of mine) flying.push([m, u - m.at]);
}
for (const [f, age] of flying) {
if (age < 0 || age > FLY + .4) continue;
const p = E.project(f.lon, f.lat), mark = age < .25 ? smooth(age / .25) : 1 - smooth((age - .4) / .5);
if (p.nz > 0 && mark > 0) put(p.x, p.y, P * 1.05, mark * smooth(p.nz * 4), 1);
const v = age / FLY;
if (v >= 1) continue;
const h = path(f, v);
put(h[0], h[1], P * .95, 1, 1);
for (let s = 1; s < 4; s++) { const b = path(f, clamp(v - s * .022)); put(b[0], b[1], P * (.66 - .1 * s), .55 * Math.pow(.6, s - 1), 1); }
text(Q.answer, h[0] + 11, h[1] + 4, { size: 14, min: 11, a: .75 * smooth(v * 6) * (1 - smooth((v - .6) / .2)) });
}
// The square: empty cells that turn Green as their reports land, then close into one square with the answer in it.
const gone = smooth((u - FADE[0]) / (FADE[1] - FADE[0])), closed = smooth((u - CLOSE[0]) / (CLOSE[1] - CLOSE[0])) * (1 - gone), settle = pulse(u - CLOSE[1] - .05, .14);
for (const c of block) {
const r = A.reveal(c.x, c.y), g = smooth((u - c.turn) / .25) * (1 - gone), flash = u < CLOSE[0] ? pulse(u - c.turn - .05, .12) : 0, L = light(c.x, c.y);
put(c.x, c.y, lerp(lerp(P * .34, P * .72, g), P + .5, closed) * (1 + .2 * L) * r, Math.min(1, lerp(.26, .9, g) + .1 * closed + .5 * flash + .3 * settle + .25 * L) * r, g);
}
if (closed > .5) text(Q.answer, BX + K * P / 2, BY + K * P / 2 + 1, { font: 'display', size: 26, min: 14, align: 'center', base: 'middle', a: smooth((closed - .5) * 2), ink: A.NAVY });
// The question, beside its square, top-aligned with it.
const lines = A.wrap(Q.question, TW, TS, 'body', 13), shown = A.still ? 1 : smooth(u / .6) * (1 - gone);
const lh = A.unit(TS, 13) * 1.3;
lines.forEach((line, n) => text(line, TX, BY + A.unit(TS, 13) * .78 + n * lh, { size: TS, min: 13, a: .85 * shown * A.reveal(TX, BY) }));
};

return {
still: 8.5, glow: [1120, 470, 620], init, frame,
covers: (x, y) => (E && Math.hypot(x - E.GX, y - E.GY) < E.R + 24) || (x > BX - 30 && x < TX + TW + 30 && y > BY - 30 && y < BY + K * P + 40),
hit: (x, y) => E && E.inside(x, y) ? 'grab' : '',
drag: dx => E.drag(dx), release: () => E.release(),
tap: (x, y) => {
const p = E.at(x, y), u = now % LOOP;
if (!p || u > CLOSE[0] - FLY - .1) return;
const lands = u + FLY, cells = block.filter(c => c.turn > lands).slice(0, 4);
for (const c of cells) c.turn = lands;
const f = { at: u, cells };
launch(f, p[0], p[1]); mine.push(f);
}
};
});

// Hero art A, many places, one answer (hero-art.js draws it and its Earth). The Earth turns below an empty square of
// cells. Reports rise from places all over its day side, one after another, and fly up into the square; each one
// that lands turns a few cells Green, until the square is full and closes into one solid Green square: the
// answer, gathered from everywhere. It holds, opens back into empty cells, and the next question begins:
//   0 to 1.2 s the empty square, 1.2 to 5 s twenty-two reports set off, about 6.6 s the square closes,
//   7 to 10.7 s the answer holds, 10.7 to 11.5 s it opens again.
// Interaction: drag the Earth to turn it; a click or tap on it sends a report of the visitor's own from that place,
// which fills the next empty cells. The still is the answer, closed, over Africa and Europe.
augurHeroArt('a', A => {
const { clamp, smooth, lerp, pulse, inOut, put, light } = A;
const P = 10, LOOP = 12, K = 8, BX = 1110, BY = 196;
const SEND = [1.2, 5], COUNT = 22, FLY = 1.45, CLOSE = [6.6, 7.05], OPEN = [10.7, 11.5];
const random = A.seeded(9001);
let E, block = [], reports = [], mine = [], loopNo = -1;

const init = () => {
E = A.earth({ x: 1110, y: 556, r: 216 });
// The square's cells, in the order the reports fill them.
const i0 = Math.round(BX / P - K / 2), j0 = Math.round(BY / P - K / 2);
for (let b = 0; b < K; b++) for (let a = 0; a < K; a++) block.push({ x: (i0 + a + .5) * P, y: (j0 + b + .5) * P, rank: random() });
block.sort((m, n) => m.rank - n.rank);
// When each report sets off, and which cells it fills.
for (let n = 0; n < COUNT; n++) {
const at = SEND[0] + (SEND[1] - SEND[0]) * n / (COUNT - 1) + (random() - .5) * .12;
const cells = block.slice(Math.floor(n * block.length / COUNT), Math.floor((n + 1) * block.length / COUNT));
for (const c of cells) c.plan = at + FLY;
reports.push({ at, cells });
}
};

// A report's path: from the place, out along the Earth's normal, then up into its cell.
const path = (f, u) => {
const e = inOut(u), q = 1 - e, c2x = f.ex, c2y = f.ey + 150;
return [q * q * q * f.sx + 3 * q * q * e * f.lx + 3 * q * e * e * c2x + e * e * e * f.ex, q * q * q * f.sy + 3 * q * q * e * f.ly + 3 * q * e * e * c2y + e * e * e * f.ey];
};
const launch = (f, lon, lat) => {
const p = E.project(lon, lat);
f.lon = lon; f.lat = lat; f.sx = p.x; f.sy = p.y; f.lx = p.x + p.nx * 60; f.ly = p.y + p.ny * 60 - 20; f.ex = f.cells.length ? f.cells[0].x : BX; f.ey = f.cells.length ? f.cells[0].y : BY + K * P / 2;
};
let now = 0;
const frame = (t, dt) => {
now = t;
const loop = Math.floor(t / LOOP), u = A.still ? 8.8 : t % LOOP;
if (loop !== loopNo) { loopNo = loop; for (const c of block) c.turn = c.plan; for (const r of reports) r.lon = undefined; mine = []; }
if (A.still) E.turn = 20 * Math.PI / 180; else E.step(dt);
E.draw();
// Reports set off from a lit place on land when their time comes.
const flying = [];
if (!A.still) {
for (const r of reports) { if (u >= r.at && r.lon === undefined) { const p = E.pick(random); if (p) launch(r, p[0], p[1]); else r.lon = null; } if (r.lon != null && r.lon !== undefined) flying.push([r, u - r.at]); }
for (const m of mine) flying.push([m, u - m.at]);
}
for (const [f, age] of flying) {
if (age < 0 || age > FLY + .4) continue;
// The place lights Green while the report leaves it.
const p = E.project(f.lon, f.lat), mark = age < .25 ? smooth(age / .25) : 1 - smooth((age - .4) / .5);
if (p.nz > 0 && mark > 0) put(p.x, p.y, P * 1.05, mark * smooth(p.nz * 4), 1);
const v = age / FLY;
if (v >= 1) continue;
const h = path(f, v);
put(h[0], h[1], P * .95, 1, 1);
for (let s = 1; s < 5; s++) { const b = path(f, clamp(v - s * .022)); put(b[0], b[1], P * (.68 - .08 * s), .6 * Math.pow(.6, s - 1), 1); }
}
// The square: empty cells, each turning Green as its report lands, then closing into one square, holding, and
// opening back into empty cells.
const closed = u < OPEN[0] ? smooth((u - CLOSE[0]) / (CLOSE[1] - CLOSE[0])) : 1 - smooth((u - OPEN[0]) / (OPEN[1] - OPEN[0]));
const settled = pulse(u - CLOSE[1] - .05, .14);
for (const c of block) {
const r = A.reveal(c.x, c.y), g = u < OPEN[0] ? smooth((u - c.turn) / .25) : 1 - smooth((u - OPEN[0]) / (OPEN[1] - OPEN[0]));
const flash = u < CLOSE[0] ? pulse(u - c.turn - .05, .12) : 0, L = light(c.x, c.y);
put(c.x, c.y, lerp(lerp(P * .34, P * .72, g), P + .5, closed) * (1 + .2 * L) * r, Math.min(1, lerp(.26, .9, g) + .1 * closed + .5 * flash + .3 * settled + .25 * L) * r, g);
}
};

return {
still: 8.8, glow: [1110, 470, 620], init, frame,
covers: (x, y) => (E && Math.hypot(x - E.GX, y - E.GY) < E.R + 24) || (Math.abs(x - BX) < K * P / 2 + 30 && Math.abs(y - BY) < K * P / 2 + 30),
hit: (x, y) => E && E.inside(x, y) ? 'grab' : '',
drag: dx => E.drag(dx), release: () => E.release(),
// The visitor's report fills the next cells not yet planned to fill before it lands.
tap: (x, y) => {
const p = E.at(x, y), u = now % LOOP;
if (!p || u > CLOSE[0] - FLY - .1) return;
const lands = u + FLY, cells = block.filter(c => c.turn > lands).slice(0, 3);
for (const c of cells) c.turn = lands;
const f = { at: u, cells };
launch(f, p[0], p[1]);
mine.push(f);
}
};
});

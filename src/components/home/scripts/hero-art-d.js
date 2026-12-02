// Hero art D, the world in one square (hero-art.js draws it and its Earth). The Earth turns; then it stops and
// unrolls into a flat map of the whole world, the side facing the viewer first and the far side opening out at
// the edges. The map holds; then every square of land slides in towards the middle, turning Green, and they close
// into one solid Green square: the whole world gathered into one answer. It holds, then opens back out into the
// Earth, which turns again:
//   0 to 3.2 s the Earth turns, 3.2 to 5 s it unrolls, 5 to 6.4 s the map, 6.4 to 8.4 s the land gathers,
//   8.4 to 11.4 s the one square, 11.4 to 13.2 s it opens back into the Earth, 13.2 to 14 s the Earth turns.
// Interaction: drag the Earth while it turns; a click or a tap on it starts the gathering at once. The still is the
// Earth over Africa and Europe.
augurHeroArt('d', A => {
const { clamp, smooth, lerp, pulse, inOut, put, light } = A;
const P = 10, LOOP = 14, GX = 1150, GY = 450, R = 236;
const UNROLL = [3.2, 5], GATHER = [6.4, 8.4], UNFOLD = [11.4, 13.2];
// The map: 68 x 34 cells, two to one like the world, centred on the Earth; the answer: K x K cells in the middle.
const MC = 68, MR = 34, MW = MC * P, MH = MR * P, MX = GX - MW / 2, MY = GY - MH / 2, K = 10;
const random = A.seeded(55);
let E, cells = [], block = [], start = 0, centre = 0, seq = -1;

const init = () => {
E = A.earth({ x: GX, y: GY, r: R });
const b0x = GX - K * P / 2, b0y = GY - K * P / 2;
for (let b = 0; b < K; b++) for (let a = 0; a < K; a++) block.push({ x: b0x + (a + .5) * P, y: b0y + (b + .5) * P });
for (let v = 0; v < MR; v++) for (let u = 0; u < MC; u++) {
const l = clamp(1 - .5 * v / MR - .15 * u / MC, .2, 1);
cells.push({ mx: MX + (u + .5) * P, my: MY + (v + .5) * P, dlon: ((u + .5) / MC - .5) * 2 * Math.PI, lat: (.5 - (v + .5) / MR) * Math.PI, l, jitter: random() });
}
};

// Fix the sequence to the Earth as it stands: where each map cell sits on the globe, how it is lit there, whether
// it is land, and which cell of the answer it will fill.
const prepare = () => {
centre = E.turn;
const land = [];
for (const c of cells) {
// Antarctica would lie along the map's foot as a flat band, so the map leaves out the far south.
const lon = centre + c.dlon, p = E.project(lon, c.lat, centre), f = c.lat < -1.08 ? 0 : E.land(lon, c.lat);
c.f = f; c.front = p.nz > 0;
const n = Math.hypot(p.nx, p.ny) || 1;
c.gx = c.front ? p.x : GX + p.nx / n * R; c.gy = c.front ? p.y : GY + p.ny / n * R;
const lam = E.shine(p.nx, p.ny, Math.max(0, p.nz)), rim = smooth(Math.max(0, p.nz) * 3.2);
c.gs = f > .05 ? P * (.26 + .64 * lam) * Math.sqrt(Math.min(1, f * 1.4)) : P * (.12 + .16 * lam);
c.ga = c.front ? (f > .05 ? (.16 + .84 * lam) * rim : (.05 + .2 * lam) * rim) : 0;
c.ms = f > .05 ? P * (.34 + .52 * c.l) * Math.sqrt(Math.min(1, f * 1.4)) : P * .14;
c.ma = f > .05 ? .3 + .7 * c.l : .1;
c.unroll = Math.abs(c.dlon) / Math.PI * .55;
if (f > .05) land.push(c);
}
// The land fills the answer row by row, so the top of the world goes to the top of the square.
land.sort((m, n) => m.my - n.my || m.mx - n.mx);
const far = Math.hypot(MW / 2, MH / 2);
land.forEach((c, n) => { const b = block[Math.floor(n * block.length / land.length)]; c.bx = b.x; c.by = b.y; c.gather = (1 - Math.hypot(c.mx - GX, c.my - GY) / far) * .7 + c.jitter * .1; });
for (const c of cells) if (c.f <= .05) c.bx = undefined;
};

let now = 0;
const frame = (t, dt) => {
now = t;
if (A.still) { E.turn = 20 * Math.PI / 180; E.draw(); return; }
let u = t - start;
if (u >= LOOP) { start += LOOP * Math.floor(u / LOOP); u = t - start; }
// The Earth stands still from the moment it starts to unroll until it has closed again.
if (u >= UNROLL[0] && seq !== start) { seq = start; prepare(); }
if (u < UNROLL[0] || u >= UNFOLD[1]) {
E.step(dt);
E.draw(u >= UNFOLD[1] ? smooth((u - UNFOLD[1]) / .3) : 1);
if (u < UNFOLD[1] + .3 && u >= UNFOLD[1]) for (const c of cells) if (c.front && c.f > .05) put(c.gx, c.gy, c.gs, c.ga * (1 - smooth((u - UNFOLD[1]) / .3)));
return;
}
const lit = (x, y, s, a, g = 0) => { const L = light(x, y); put(x, y, s * (1 + .3 * L), Math.min(1, a + .25 * L), g); };
if (u < GATHER[0]) {
// Unrolling: from the globe to the map, the middle first; the far side opens out from the rim.
const fade = smooth((u - UNROLL[0]) / .25);
E.draw(1 - fade);
for (const c of cells) {
const m = inOut((u - UNROLL[0] - c.unroll) / (UNROLL[1] - UNROLL[0] - .55));
const a = lerp(c.ga * fade, c.ma, c.front ? m : smooth(m * 1.6));
lit(lerp(c.gx, c.mx, m), lerp(c.gy, c.my, m), lerp(c.gs, c.ms, m), a);
}
return;
}
if (u < UNFOLD[0]) {
// Gathering: the land slides in to its cell of the answer, turning Green, the far edges last; the sea fades.
const g0 = GATHER[1] - GATHER[0] - .8;
for (const c of cells) {
if (c.bx === undefined) { const a = c.ma * (1 - smooth((u - GATHER[0]) / .6)); if (a > .01) lit(c.mx, c.my, c.ms, a); continue; }
const m = inOut((u - GATHER[0] - (.7 - c.gather)) / g0);
if (m >= 1 && u > GATHER[1] + .05) continue;
lit(lerp(c.mx, c.bx, m), lerp(c.my, c.by, m), lerp(c.ms, P * .9, m), lerp(c.ma, 1, m), smooth((m - .3) / .6));
}
// The answer: its cells close as the land reaches them, then hold as one square.
const closed = smooth((u - GATHER[1] + .25) / .3), settle = pulse(u - GATHER[1] - .1, .15);
if (closed > 0) for (const b of block) lit(b.x, b.y, lerp(P * .9, P + .5, closed), Math.min(1, closed + .35 * settle), 1);
return;
}
// Opening back into the Earth: the land leaves the answer for its place on the globe, Paper again.
const o = UNFOLD[1] - UNFOLD[0] - .5;
for (const c of cells) {
if (c.bx === undefined) { if (c.front) { const a = c.ga * smooth((u - UNFOLD[1] + .6) / .6); if (a > .01) lit(c.gx, c.gy, c.gs, a); } continue; }
const m = inOut((u - UNFOLD[0] - c.gather * .7) / o);
if (!c.front && m > .5) continue;
lit(lerp(c.bx, c.gx, m), lerp(c.by, c.gy, m), lerp(P * .9, c.gs, m), c.front ? lerp(1, c.ga, m) : 1 - smooth(m * 2), 1 - smooth(m * 1.4));
}
};

return {
still: 0, glow: [GX, GY, 620], init, frame,
covers: (x, y) => E && Math.hypot(x - E.GX, y - E.GY) < E.R + 24,
hit: (x, y) => { const u = now - start; return E && E.inside(x, y) && (u < UNROLL[0] - .3 || u > UNFOLD[1] + .3) ? 'grab' : ''; },
drag: dx => { const u = now - start; if (u < UNROLL[0] - .3 || u > UNFOLD[1] + .3) E.drag(dx); },
release: () => E.release(),
// A click on the turning Earth starts the gathering now.
tap: (x, y) => { const u = now - start; if (!E.inside(x, y) || !(u < UNROLL[0] - .3 || u > UNFOLD[1] + .3)) return; start = now - UNROLL[0]; seq = -1; }
};
});

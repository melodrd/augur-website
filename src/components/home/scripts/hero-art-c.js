// Hero art C, built by everyone (hero-art.js draws it and its Earth). A large Earth whose squares never stay: all
// the time new ones stream in from every side, Green while they travel and Paper once they land, and each sends
// the square it replaces drifting away, fading, so the whole picture is a slow flow of squares gathering into one
// world, and the world holds. On arrival it
// gathers itself from squares scattered across the scene.
// Interaction: a fine pointer pushes the squares aside as it passes, opening a square hole that closes behind it; drag to turn the
// Earth; a click or a tap sends a square shock out from where it lands, scattering them, and the Earth gathers
// itself again. The still is the Earth at rest over Africa and Europe.
augurHeroArt('c', A => {
const { smooth, lerp, inOut, outCubic, put, light, pointer } = A;
const P = 10;
// New squares a second, how long one takes to arrive, and how long a leaving one takes to fade.
const RENEW = 34, ARRIVE = 1.5, LEAVE = 1.1;
// The squares hang on springs around their places: stiffness and damping (a little bounce).
const K = 34, DAMP = 2 * .42 * Math.sqrt(K), RP = 120, SPEED = 760, REACH = 430;
const random = A.seeded(777);
let E, squares = [], leavers = [], bursts = [], debt = 0;

const init = () => {
E = A.earth({ x: 1150, y: 450, r: 268 });
squares = E.cells.map(c => {
// Where it comes from on arrival: out along its own direction from the centre, at a random distance.
const ang = Math.atan2(c.y - E.GY, c.x - E.GX) + (random() - .5) * .9, far = 180 + random() * 420;
return { c, from: null, t0: -9, sx: c.x + Math.cos(ang) * far, sy: c.y + Math.sin(ang) * far * .8, wait: Math.hypot(c.x - E.GX, c.y - E.GY) / E.R * .45 + random() * .25, dx: 0, dy: 0, vx: 0, vy: 0 };
});
};

// A new square sets off towards a place from out beyond the Earth's edge; when it lands, the square that held
// the place leaves, drifting outward and fading, so the land never shows a gap.
let incoming = [];
const inbound = (q, t, rnd) => { const ox = q.c.x - E.GX, oy = q.c.y - E.GY, d = Math.hypot(ox, oy) || 1, ang = Math.atan2(oy, ox) + (rnd() - .5) * 1.1, far = E.R - d + 140 + rnd() * 320; return { q, x: q.c.x + Math.cos(ang) * far, y: q.c.y + Math.sin(ang) * far, ux: ox / d, uy: oy / d, t0: t }; };
const renew = t => {
let q = null;
for (let n = 0; n < 6 && !q; n++) { const s = squares[Math.floor(random() * squares.length)]; if (!s.busy && (E.square(s.c)[2] || n > 4)) q = s; }
if (!q) return;
q.busy = true; incoming.push(inbound(q, t, random));
};
const shock = (x, y, t, power) => bursts.push({ x, y, t, power, reached: new Set() });

let now = 0;
const frame = (t, dt) => {
now = t;
const still = A.still, building = A.build < 1;
if (still) {
// The still: the Earth at rest, with a few new squares frozen on their way in, so the stream still shows.
E.turn = 20 * Math.PI / 180; leavers = []; bursts = [];
for (const q of squares) { q.dx = q.dy = q.vx = q.vy = 0; q.busy = false; }
const pick = A.seeded(99);
incoming = [];
for (let n = 0; n < 160; n++) { const q = squares[Math.floor(pick() * squares.length)]; if (E.square(q.c)[2]) incoming.push(inbound(q, t - ARRIVE * (.25 + pick() * .5), pick)); }
}
else {
E.step(dt);
if (!building) { debt += RENEW * dt; while (debt >= 1) { debt--; renew(t); } }
}
// Shocks: a square front runs out; each square it reaches is thrown along its offset over the square distance,
// so the scattered squares open into a square, not a ring.
for (let n = bursts.length - 1; n >= 0; n--) {
const b = bursts[n], front = (t - b.t) * SPEED;
if (front > REACH + 60) { bursts.splice(n, 1); continue; }
for (let k = 0; k < squares.length; k++) {
if (b.reached.has(k)) continue;
const q = squares[k], ddx = q.c.x - b.x, ddy = q.c.y - b.y, d = Math.max(Math.abs(ddx), Math.abs(ddy));
if (d > front || d > REACH) continue;
b.reached.add(k);
const f = b.power * 1000 * Math.pow(1 - d / REACH, 1.2) / (d || 1);
q.vx += ddx * f + (random() - .5) * 120 * b.power; q.vy += ddy * f + (random() - .5) * 120 * b.power;
}
}
// Springs, with the pointer pushing, in small steps.
const steps = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / steps, push = pointer.active && !still;
for (let s = 0; s < steps; s++) for (const q of squares) {
let ax = -K * q.dx - DAMP * q.vx, ay = -K * q.dy - DAMP * q.vy;
// The push runs over the square distance, so the hole it opens is square.
if (push) { const ex = q.c.x + q.dx - pointer.x, ey = q.c.y + q.dy - pointer.y, d = Math.max(Math.abs(ex), Math.abs(ey)); if (d < RP && d > .1) { const f = 5200 * Math.pow(1 - d / RP, 1.6); ax += ex / d * f; ay += ey / d * f; } }
q.vx += ax * h; q.vy += ay * h; q.dx += q.vx * h; q.dy += q.vy * h;
}
// The squares that are leaving drift outward and fade.
for (let n = leavers.length - 1; n >= 0; n--) {
const l = leavers[n], u = (t - l.t0) / LEAVE;
if (u >= 1) { leavers.splice(n, 1); continue; }
const e = outCubic(u);
put(l.x + l.ux * 60 * e, l.y + l.uy * 60 * e, l.s * (1 - .6 * u), l.a * (1 - u) * .8);
}
// The Earth's squares: at their places, or (on arrival) gathering from across the scene.
for (const q of squares) {
const L = light(q.c.x + q.dx, q.c.y + q.dy), sq = E.square(q.c, L);
let x = q.c.x, y = q.c.y, s = sq[0], a = sq[1];
if (building) { const u = inOut((A.build * 1.5 - q.wait) / .8); x = lerp(q.sx, x, u); y = lerp(q.sy, y, u); a *= smooth(u * 1.6); s *= .5 + .5 * u; }
const moved = Math.min(1, Math.hypot(q.dx, q.dy) / 60);
put(x + q.dx, y + q.dy, s * (1 - .25 * moved), a);
}
// The new squares: Green on their way in, Paper as they settle; landing, they send the old square away.
for (let n = incoming.length - 1; n >= 0; n--) {
const f = incoming[n], q = f.q, u = (t - f.t0) / ARRIVE;
if (u >= 1 && !still) { const sq = E.square(q.c); leavers.push({ x: q.c.x + q.dx, y: q.c.y + q.dy, ux: f.ux, uy: f.uy, s: sq[0], a: sq[1], t0: t }); q.busy = false; incoming.splice(n, 1); continue; }
const e = inOut(u), sq = E.square(q.c), x = lerp(f.x, q.c.x + q.dx, e), y = lerp(f.y, q.c.y + q.dy, e);
put(x, y, lerp(P * .75, sq[0], smooth((u - .7) / .3)), lerp(.95, sq[1], smooth((u - .8) / .2)) * smooth(u * 5), 1 - smooth((u - .65) / .35));
}
};

return {
still: 0, glow: [1150, 450, 640], init, frame,
covers: (x, y) => E && Math.hypot(x - E.GX, y - E.GY) < E.R + 40,
hit: (x, y) => E && E.inside(x, y) ? 'grab' : '',
drag: dx => E.drag(dx), release: () => E.release(),
tap: (x, y) => shock(x, y, now, 1),
replay: () => { for (const q of squares) { q.dx = q.dy = q.vx = q.vy = 0; q.busy = false; } leavers = []; incoming = []; }
};
});

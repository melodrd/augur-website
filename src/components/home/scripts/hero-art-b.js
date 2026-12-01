// Hero art B, the real world to onchain (hero-art.js draws it and its Earth). The Earth turns slowly; beside it
// hangs a chain of five links, face-on and edge-on in turn. Every few seconds something happens somewhere on the
// day side: a Green square marks the place, lifts off and travels to the next face-on link of the chain, which
// lights Green and fades again.
// Interaction: drag the Earth (a fine pointer) to turn it, and it coasts back to its own pace; a click or tap on
// it sends an answer from that place to the chain. The still is the Earth over Africa and Europe, the middle link lit.
augurHeroArt('b', A => {
const { clamp, smooth, lerp, pulse, inOut, put, light } = A;
const P = 10, EVERY = 3.4, FLY = 1.5;
const random = A.seeded(4242);
let E;

// The chain: five links hanging in a column right of the Earth, level with it, as squares on the grid. Each link
// knows its squares, so it can light Green.
const CHX = 1440, LINKS = [{ y: 262, face: true }, { y: 356, face: false }, { y: 450, face: true }, { y: 544, face: false }, { y: 638, face: true }];
const LW = 80, LH = 124, LS = 20;
let links = [];
const init = () => {
E = A.earth({ x: 1075, y: 450, r: 252 });
links = LINKS.map(L => {
const cells = [];
for (let j = Math.floor((L.y - LH / 2) / P); j < Math.ceil((L.y + LH / 2) / P); j++) for (let i = Math.floor((CHX - LW / 2) / P); i < Math.ceil((CHX + LW / 2) / P); i++) {
const x = (i + .5) * P, y = (j + .5) * P, dx = Math.abs(x - CHX), dy = Math.abs(y - L.y);
if (dx > LW / 2 || dy > LH / 2) continue;
if (!(L.face ? dx > LW / 2 - LS || dy > LH / 2 - LS : dx < LS / 2 + 1)) continue;
const l = clamp(1 - .7 * (y - 200) / 500 - .25 * (x - (CHX - LW / 2)) / LW, .15, 1);
cells.push({ x, y, s: P * (.34 + .52 * l), a: .3 + .7 * l });
}
return { ...L, cells, lit: -9 };
});
};

// Answers on their way: from a place on the Earth to a face-on link, top to bottom in turn.
let flights = [], next = 1.2, target = 0, pending = [];
const send = (lon, lat, t) => { const faces = links.map((k, n) => k.face ? n : -1).filter(n => n >= 0); flights.push({ lon, lat, at: t, link: faces[target % faces.length] }); target++; };
const curve = (f, u, ex, ey) => { const e = inOut(u), q = 1 - e; return [q * q * q * f.sx + 3 * q * q * e * f.lx + 3 * q * e * e * (ex - 90) + e * e * e * ex, q * q * q * f.sy + 3 * q * q * e * f.ly + 3 * q * e * e * (ey - 60) + e * e * e * ey]; };

const frame = (t, dt) => {
if (A.still) E.turn = 20 * Math.PI / 180;
else {
E.step(dt);
if (t >= next) { next = t + EVERY; const p = E.pick(random); if (p) send(p[0], p[1], t); }
for (const p of pending.splice(0)) send(p[0], p[1], t);
}
E.draw();
// The chain: a link that has just taken an answer is Green, fading back over three seconds.
for (let n = 0; n < links.length; n++) {
const k = links[n], age = A.still ? (n === 2 ? .4 : 9) : t - k.lit, g = age < 0 ? 0 : age < .25 ? smooth(age / .25) : 1 - smooth((age - 1.2) / 2.2), flash = age >= 0 ? pulse(age - .05, .12) : 0;
for (const c of k.cells) { const r = A.reveal(c.x, c.y), L = light(c.x, c.y); put(c.x, c.y, lerp(c.s, P * .96, g) * (1 + .35 * L) * r, Math.min(1, lerp(c.a, 1, g) + .3 * L + .4 * flash) * r, g); }
}
// Answers: the place lights Green, the square lifts off along the Earth's surface normal and flies to its link.
for (let n = flights.length - 1; n >= 0; n--) {
const f = flights[n], age = t - f.at, p = E.project(f.lon, f.lat);
if (age > FLY + .6) { flights.splice(n, 1); continue; }
const mark = age < .3 ? smooth(age / .3) : 1 - smooth((age - FLY) / .6);
if (p.nz > 0) put(p.x, p.y, P * 1.1, mark * smooth(p.nz * 4), 1);
if (f.sx === undefined) { f.sx = p.x; f.sy = p.y; f.lx = p.x + p.nx * 70; f.ly = p.y + p.ny * 70 - 30; }
const u = (age - .2) / FLY;
if (u <= 0 || u >= 1) { if (u >= 1 && links[f.link].lit < f.at) links[f.link].lit = t; continue; }
const k = links[f.link], ex = CHX - (k.face ? LW : LS) / 2 - 4, ey = k.y, head = curve(f, u, ex, ey);
put(head[0], head[1], P * 1.05, 1, 1);
for (let s = 1; s < 5; s++) { const b = curve(f, clamp(u - s * .025), ex, ey); put(b[0], b[1], P * (.72 - .08 * s), .6 * Math.pow(.6, s - 1), 1); }
}
};

return {
still: 0, glow: [1130, 450, 600], init, frame,
covers: (x, y) => (E && Math.hypot(x - E.GX, y - E.GY) < E.R + 24) || (Math.abs(x - CHX) < LW / 2 + 30 && y > 170 && y < 730),
hit: (x, y) => E && E.inside(x, y) ? 'grab' : '',
drag: dx => E.drag(dx), release: () => E.release(),
tap: (x, y) => { const p = E.at(x, y); if (p) pending.push(p); }
};
});

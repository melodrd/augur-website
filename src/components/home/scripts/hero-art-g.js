// Hero art G, the question on the map (owner, 1 Dec 2026: "G it is. Improve. Polish. Iterate"; hero-art.js draws
// it, its Earth and its words). The Earth turns to the place a question is about and pins it there: a Green square
// with a tile beside it holding the question and its status. It follows Augur Lituus's design as the site tells it
// (FAQ "How does Augur Lituus resolve an outcome?", whitepaper §2, §2.1, §4.1): the question goes out to the world,
// small Green squares running from the pin to places all over the day side; one reporter answers, a Green square arcing
// back to the pin; the answer is then open to challenge for a while, five small squares draining in the tile; no
// challenge comes, so it is final: the answer takes its Green full stop, as on the blog covers, the land and sea round
// the place turn softly Green, and a ripple runs out through the hero's field (hero-field.js). For a question marked `reported`, the first report is
// wrong: a challenger stakes twice as much on the other answer, a larger Paper square arcing in from elsewhere, the
// window opens again, and the challenge's answer becomes final. It holds, the tile fades, and the Earth turns to the
// next question (data/hero-questions.ts: farming, forests, research, oceans, wildlife, health, energy, climate,
// space, water and travel; four answers are No).
// Interaction (a fine pointer): over the Earth a square target follows the pointer with the place's latitude and
// longitude; while the question waits for its report the target is Green, and a click makes the visitor the
// reporter, from that place, with the true answer; once the answer is final, a click on the Earth or the tile moves
// on to the next question; the answer holds while the pointer rests on the tile; dragging turns the Earth, which
// eases back to the place after a moment. A tap does what a click does. The still is the first question, final.
augurHeroArt('g', A => {
const { clamp, smooth, lerp, pulse, inOut, outCubic, put, rect, text, fill } = A;
const QUESTIONS = __QUESTIONS__;
const TILE = '#1d1d30', P = 10, FACE = -.4;
// When things happen, in seconds from the question's start: the turn, the tile, the question going out (OUT
// squares over SPREAD, each taking OUTFLY), the report setting off, its flight, the challenge window, a challenge
// setting off after the report lands, how long the answer holds, and the fade.
// The answer's field on the Earth: how far it spreads (radians of arc), how Green it gets, how long it takes.
const FIELD = .36, GLOW = .7, SPREAD_FIELD = 1.6;
// The opening (owner, 1 Dec 2026: "the world should move a bit faster at the start otherwise it looks static"): the
// Earth arrives turned OPENING[2] radians away and spins in to the first place over the arrival (OPENING[0] seconds,
// heroTimeline.art.build) and OPENING[1] more, fast at first and easing as it gets there. DRIFT (radians a second) keeps
// it turning while an answer holds.
const OPENING = [1.4, 2.2, 2.4], DRIFT = .02;
const TURN = [0, 1.5], SHOW = [1, 1.5], ASK = 1.6, OUT = 10, SPREAD = .8, OUTFLY = 1, REPORT = 2.9, FLY = 1.3, WINDOW = 2.4, CHALLENGE = .7, HOLD = 4.2, HIDE = .6;
// Type, in scene units, each with its floor in CSS pixels: the tile's note, its question, its answer.
const NOTE = [15, 11], ASKS = [20, 13], SAY = [30, 19];
const random = A.seeded(1212);
const QS = QUESTIONS.map(q => ({ ...q, lon: q.at[0] * Math.PI / 180, lat: q.at[1] * Math.PI / 180 }));
let E, n = -1, start = 0, now = 0, released = -9, panel = null, q = null, replayed = false;

// The Earth on a 7-unit grid: finer than the other scenes', and as fine as the hand-drawn coastlines bear.
const init = () => { E = A.earth({ x: 1090, y: 470, r: 258, P: 7, turn: 0 }); E.turn = QS[0].lon - FACE + (A.still ? 0 : OPENING[2]); };
const vec = (lon, lat) => [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)];
const apart = (a, b) => Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1));
// A point on the arc between two places, lifted off the surface in the middle; and whether it is in front of the Earth.
const arc = (va, vb, u) => {
const d = apart(va, vb) || 1e-6, s = Math.sin(d), k1 = Math.sin((1 - u) * d) / s, k2 = Math.sin(u * d) / s;
const v = [va[0] * k1 + vb[0] * k2, va[1] * k1 + vb[1] * k2, va[2] * k1 + vb[2] * k2];
const p = E.project(Math.atan2(v[1], v[0]), Math.asin(clamp(v[2], -1, 1))), lift = 1 + Math.sin(Math.PI * u) * (.06 + .24 * d / Math.PI);
return [E.GX + p.nx * E.R * lift, E.GY + p.ny * E.R * lift, p.nz > 0 || Math.hypot(p.nx * lift, p.ny * lift) > 1];
};
// A place on land in the light, at least `far` radians from the pin.
const somewhere = (Q, far = .45) => { const pin = vec(Q.lon, Q.lat); for (let k = 0; k < 10; k++) { const c = E.pick(random, .3); if (c && apart(vec(c[0], c[1]), pin) > far) return c; } return null; };

// The next question: its places and its times. `times` is rebuilt when the visitor reports.
const plan = () => {
const land = q.report.at + FLY;
q.reportLands = land;
if (q.challenge) { q.challenge.at = land + CHALLENGE; q.challengeLands = q.challenge.at + FLY; q.final = q.challengeLands + WINDOW; }
else q.final = land + WINDOW;
q.end = q.final + HOLD + HIDE + .4;
};
const ask = (k, t) => {
n = k % QS.length; start = t; panel = null;
const Q = QS[n], from = E.turn; let to = Q.lon - FACE;
while (to - from > Math.PI) to -= 2 * Math.PI; while (from - to > Math.PI) to += 2 * Math.PI;
q = { Q, from, to, outs: [], pulses: [], report: { at: REPORT, mine: false }, challenge: Q.reported ? { at: 0 } : null };
plan();
};
// Where the squares go and come from is chosen once the Earth has turned, so they start on the lit side.
const place = () => {
if (q.placed) return;
q.placed = true;
const pin = vec(q.Q.lon, q.Q.lat);
for (let k = 0; k < OUT; k++) { const c = somewhere(q.Q); if (c) q.outs.push({ at: ASK + SPREAD * k / (OUT - 1), va: pin, vb: vec(c[0], c[1]), lon: c[0], lat: c[1] }); }
// The report comes back from one of the places the question reached; a challenge from another.
const back = q.outs[Math.floor(random() * q.outs.length)] || { lon: q.Q.lon + 1, lat: q.Q.lat };
if (!q.report.mine) Object.assign(q.report, { lon: back.lon, lat: back.lat });
if (q.challenge) { const c = q.outs.find(o => o !== back) || back; Object.assign(q.challenge, { lon: c.lon, lat: c.lat }); }
};

// A square pulse: small squares along the sides of a square growing out from a point, fading as it grows.
const shell = (x, y, from, to, u, a, g = 1) => {
if (u < 0 || u > 1) return;
const half = lerp(from, to, outCubic(u)) / 2, alpha = a * (1 - smooth(u)), step = 9;
if (alpha < .02) return;
for (let d = -half; d <= half; d += step) { put(x + d, y - half, 2.4, alpha, g); put(x + d, y + half, 2.4, alpha, g); put(x - half, y + d, 2.4, alpha, g); put(x + half, y + d, 2.4, alpha, g); }
};
// Corner ticks around a square, for the visitor's target.
const target = (x, y, size, a, g = 0) => {
const h = size / 2, t = 2.2, l = 7;
for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const cx = x + sx * h, cy = y + sy * h; rect(Math.min(cx, cx - sx * l), cy - t / 2, Math.max(cx, cx - sx * l), cy + t / 2, a, g); rect(cx - t / 2, Math.min(cy, cy - sy * l), cx + t / 2, Math.max(cy, cy - sy * l), a, g); }
};
const degrees = (lon, lat) => { let l = (lon * 180 / Math.PI) % 360; if (l > 180) l -= 360; if (l < -180) l += 360; const b = lat * 180 / Math.PI; return `${Math.abs(b).toFixed(1)}° ${b >= 0 ? 'N' : 'S'}, ${Math.abs(l).toFixed(1)}° ${l >= 0 ? 'E' : 'W'}`; };
// A travelling square with a short fading trail.
const flight = (va, vb, v, size, a, g) => {
const h = arc(va, vb, inOut(v));
if (h[2]) put(h[0], h[1], size, a, g);
for (let k = 1; k < 6; k++) { const b = arc(va, vb, inOut(clamp(v - k * .028))); if (b[2]) put(b[0], b[1], size * (.72 - .1 * k), a * .55 * Math.pow(.62, k - 1), g); }
};

const frame = (t, dt) => {
now = t;
if (!q) { ask(0, t); q.first = true; }
// Scrolling back up replays the hero's arrival and resets the clock: the current question starts again, spinning in.
if (replayed) { replayed = false; ask(n, t); q.first = true; E.turn = q.to + OPENING[2]; }
if (A.still) { if (n !== 0) ask(0, t); start = t - q.final - 2; E.turn = q.to; }
let u = t - start;
// While the pointer rests on the tile after the answer, the answer waits for it.
if (!A.still && panel && panel.hover && u > q.final + .5 && u < q.end - HIDE - .4) { start += dt; u = t - start; }
if (u >= q.end) { ask(n + 1, t); u = 0; }
const Q = q.Q;
if (u > TURN[1] - .2 || A.still) place();
// The Earth turns to the place and drifts slowly; after a drag it waits a moment, then eases back.
if (!A.still && !E.held) {
// The first question's turn runs on from the arrival, which holds the scene's clock: arrival and turn are one spin.
const opening = q.first ? (A.build < 1 ? A.build * OPENING[0] : OPENING[0] + u) / (OPENING[0] + OPENING[1]) : 1;
const aim = (q.first ? q.to + OPENING[2] * (1 - outCubic(opening)) - Math.max(0, u - OPENING[1]) * DRIFT : lerp(q.from, q.to, inOut((u - TURN[0]) / (TURN[1] - TURN[0]))) - Math.max(0, u - TURN[1]) * DRIFT), back = smooth((t - released - 1.2) / .8);
E.turn += (aim - E.turn) * (1 - Math.exp(-dt * 7 * back));
}
// The answer's field (owner, 1 Dec 2026: "plague some radius/field with green ... like the answer affected that
// area. something subtle"): once the answer is final, the land and sea round the place turn softly Green, spreading
// out from the pin and fading with the tile. Each cell's edge sits a little nearer or further than its neighbours',
// so the field ends in a dithered edge of squares, never a round outline.
const settled = A.still ? 1 : outCubic((u - q.final) / SPREAD_FIELD), lasting = A.still ? 1 : u < q.final ? 0 : 1 - smooth((u - (q.end - HIDE - .4)) / HIDE);
let tint;
if (settled > 0 && lasting > 0) {
const pcl = Math.cos(Q.lat), psl = Math.sin(Q.lat), R = FIELD * settled;
tint = c => {
if (c.cl === undefined) { c.cl = Math.cos(c.lat); c.sl = Math.sin(c.lat); c.dz = ((Math.sin(c.i * 12.9898 + c.j * 78.233) * 43758.5453) % 1 + 1) % 1; }
const ang = Math.acos(clamp(c.cl * pcl * Math.cos(c.lon + E.turn - Q.lon) + c.sl * psl, -1, 1));
return ang > R ? 0 : GLOW * lasting * (1 - smooth((ang - R * .25) / (R * (.5 + .45 * c.dz))));
};
}
E.draw(1, tint);
const pin = E.project(Q.lon, Q.lat), seen = smooth((pin.nz - .1) * 5), gone = A.still ? 0 : smooth((u - (q.end - HIDE - .4)) / HIDE);
const final = A.still ? 1 : smooth((u - q.final) / .3);
const reported = u >= q.reportLands, challenged = q.challenge && u >= q.challengeLands;
// The question going out: small Green squares from the pin to places all over the day side, each place
// flashing as its square lands; the one report that comes back is larger.
if (!A.still) for (const o of q.outs) {
const v = (u - o.at) / OUTFLY;
if (v > 0 && v < 1) flight(o.va, o.vb, v, P * .6, .8, 1);
const s = E.project(o.lon, o.lat), flash = pulse(u - o.at - OUTFLY - .05, .18);
if (flash > .02 && s.nz > 0) put(s.x, s.y, P * .8, flash * .8 * smooth(s.nz * 4), 1);
}
// The report: one Green square from one of those places to the pin; the visitor's carries the target.
const arrive = (who, size, g) => {
if (who.lon === undefined) return;
const age = u - who.at, s = E.project(who.lon, who.lat), va = vec(who.lon, who.lat), vb = vec(Q.lon, Q.lat);
const mark = age < .25 ? smooth(age / .25) : 1 - smooth((age - .35) / .5);
if (age > 0 && s.nz > 0 && mark > 0) { put(s.x, s.y, size * 1.1, mark * smooth(s.nz * 4), g); if (who.mine) target(s.x, s.y, P * 2.8, mark * .9, 1); }
const v = age / FLY;
if (v > 0 && v < 1) flight(va, vb, v, size, 1, g);
};
if (!A.still) { arrive(q.report, P * 1.05, 1); if (q.challenge) arrive(q.challenge, P * 1.5, 0); }
// The pin, with a pulse for each square that lands on it and a larger one when the answer is final.
const show = seen * (1 - gone) * (A.still ? 1 : smooth((u - SHOW[0]) / (SHOW[1] - SHOW[0])));
if (!A.still) {
shell(pin.x, pin.y, 14, 70, (u - q.reportLands) / .8, .6 * show);
if (q.challenge) shell(pin.x, pin.y, 14, 100, (u - q.challengeLands) / .8, .8 * show, 0);
shell(pin.x, pin.y, 14, 110, (u - q.final) / .9, .55 * show);
if (final > 0 && !q.rippled) { q.rippled = true; A.ripple(pin.x, pin.y, 1); }
}
// The pin stays small: the field shows the answer; the pin only pops a little as it settles.
const pop = A.still ? 1 : clamp(final + Math.sin(Math.PI * clamp((u - q.final) / .5)) * .3 * (1 - final * .3), 0, 1.3), size = lerp(12, 15, pop);
const hit = Math.max(pulse(u - q.reportLands - .04, .1), q.challenge ? pulse(u - q.challengeLands - .04, .1) : 0);
put(pin.x, pin.y, size * (1 + .14 * hit), show, 1);

// The tile: the question, then its status, on one left edge with even padding.
const pad = A.px(14), gap = A.px(8), askH = A.unit(...ASKS) * 1.28, sayH = A.unit(...SAY);
const lines = A.wrap(Q.question, Math.max(300, A.px(210)), ASKS[0], 'body', ASKS[1]);
const answerW = Math.max(A.textWidth('Yes', SAY[0], 'display', SAY[1]), A.textWidth('No', SAY[0], 'display', SAY[1]));
const rowW = answerW + A.px(10) + gap * 2 + A.textWidth('Open to challenge', NOTE[0], 'body', NOTE[1]) + gap + A.px(11) * 5;
const width = Math.max(rowW, ...lines.map(l => A.textWidth(l, ASKS[0], 'body', ASKS[1]))) + pad * 2;
const height = pad + lines.length * askH + gap * 1.25 + sayH + pad;
const appear = A.still ? 1 : smooth((u - SHOW[0]) / (SHOW[1] - SHOW[0]));
// Beside the pin, anchored to its full size so the tile stays put when it grows; where the layer is too narrow for
// that (a phone), under the pin, inside the part of the scene the layer shows.
const view = A.seen || [0, 0, A.VW, A.VH], edge = A.px(12);
let x0 = pin.x + 8 + A.px(16), y0 = pin.y - pad - askH * .5;
if (x0 + width > view[2] - edge) { x0 = clamp(pin.x - width / 2, view[0] + edge, view[2] - edge - width); y0 = pin.y + 8 + A.px(12); }
x0 -= (1 - appear) * A.px(10);
const a = show;
panel = { x0, y0, x1: x0 + width, y1: y0 + height, hover: A.pointer.active && A.pointer.x > x0 && A.pointer.x < x0 + width && A.pointer.y > y0 && A.pointer.y < y0 + height };
fill(x0, y0, x0 + width, y0 + height, TILE, .96 * a);
let y = y0 + pad;
lines.forEach((line, k) => text(line, x0 + pad, y + askH * (k + .78), { size: ASKS[0], min: ASKS[1], a: .95 * a }));
y += lines.length * askH + gap * 1.25;
const mid = y + sayH / 2, X = x0 + pad;
// The status: waiting for a report; then the reported answer, open to challenge, with five squares draining as the
// window closes; then the answer, final, with its Green full stop.
if (!A.still && !reported) text('Waiting for a report', X, mid, { size: NOTE[0], min: NOTE[1], base: 'middle', a: .55 * a });
else {
const word = challenged || A.still || !q.challenge ? Q.answer : Q.reported, opened = challenged ? q.challengeLands : q.reportLands;
const change = challenged ? smooth((u - q.challengeLands) / .35) : 1, come = A.still ? 1 : smooth((u - q.reportLands) / .3) * (q.challenge && u >= q.challengeLands - .3 && !challenged ? 1 - smooth((u - q.challengeLands + .3) / .3) : 1) * (challenged ? change : 1);
const ww = A.textWidth(word, SAY[0], 'display', SAY[1]), lift = (1 - come) * A.px(6);
text(word, X - A.px(1.5), mid + lift, { font: 'display', size: SAY[0], min: SAY[1], base: 'middle', a: lerp(.82, 1, final) * come * a });
// The full stop: a Green square on the word's baseline, popping in with a square pulse when the answer is final.
const stop = A.px(8) * (A.still ? 1 : clamp(final + Math.sin(Math.PI * clamp((u - q.final) / .45)) * .35, 0, 1.35)), sx = X + ww + A.px(2) + A.px(4), sy = mid + sayH * .26 - A.px(4);
if (stop > .1) { fill(sx - stop / 2, sy - stop / 2, sx + stop / 2, sy + stop / 2, '#2ae7a8', a); if (!A.still) shell(sx, sy, A.px(8), A.px(40), (u - q.final) / .6, .8 * a); }
const noteX = X + ww + A.px(10) + gap * 2;
// The note hands over in turn, never overlapping: the window's note is gone before "Final" comes in.
const outgoing = A.still ? 0 : 1 - smooth((u - q.final + .22) / .2), incoming = A.still ? 1 : smooth((u - q.final - .02) / .25);
if (outgoing > 0) {
const note = challenged ? 'Challenged' : 'Open to challenge', left = clamp(1 - (u - opened) / WINDOW);
text(note, noteX, mid + A.px(1), { size: NOTE[0], min: NOTE[1], base: 'middle', a: .55 * a * come * outgoing });
// The window: five squares shrinking away in turn, from the left, until the window closes.
const sq = A.px(7), stepX = A.px(11), sx0 = noteX + A.textWidth(note, NOTE[0], 'body', NOTE[1]) + gap;
for (let k = 0; k < 5; k++) { const s = sq * smooth((left * 5 - (4 - k)) * 1.4); if (s > .2) fill(sx0 + k * stepX + (sq - s) / 2, mid - s / 2, sx0 + k * stepX + (sq + s) / 2, mid + s / 2, '#2ae7a8', .85 * a * come * outgoing); }
}
if (incoming > 0) text('Final', noteX, mid + A.px(1), { size: NOTE[0], min: NOTE[1], base: 'middle', a: .55 * a * incoming });
}
// The visitor's target: corner ticks round the cell under the pointer, with its latitude and longitude; Green while
// a click would make the visitor the reporter.
const p = A.pointer;
if (!A.still && p.active && !E.held && E.inside(p.x, p.y) && !panel.hover) {
const at = E.at(p.x, p.y), cx = (Math.floor(p.x / P) + .5) * P, cy = (Math.floor(p.y / P) + .5) * P;
target(cx, cy, P * 2.6, .9, open(u) ? 1 : 0);
if (at) {
// The latitude and longitude sit right of the target, or left of it where they would cover the tile.
const label = degrees(at[0], at[1]), lw = A.textWidth(label, NOTE[0], 'body', NOTE[1]) + A.px(12), ly = cy + A.unit(NOTE[0], NOTE[1]) * .35;
let lx = cx + P * 1.3 + A.px(16);
const covers = lx - A.px(6) < panel.x1 && lx + lw > panel.x0 && cy + A.px(14) > panel.y0 && cy - A.px(14) < panel.y1;
if (covers) lx = cx - P * 1.3 - A.px(16) - lw + A.px(12);
text(label, lx, ly, { size: NOTE[0], min: NOTE[1], a: .7, plate: true });
}
}
};

// A click makes the visitor the reporter while the question waits for its report (and its report has not set off).
const open = u => q && !q.report.mine && u >= ASK && u < q.report.at - .05;
const onTile = (x, y) => panel && x > panel.x0 && x < panel.x1 && y > panel.y0 && y < panel.y1;
return {
still: 0, glow: [1090, 470, 640], holdDuringBuild: true, init, frame, replay: () => { replayed = true; },
covers: (x, y) => (E && Math.hypot(x - E.GX, y - E.GY) < E.R + 30) || onTile(x, y),
hit: (x, y) => E && (E.inside(x, y) || onTile(x, y)) ? 'pointer' : '',
grab: (x, y) => E && E.inside(x, y),
drag: dx => E.drag(dx), release: () => { E.release(); released = now; },
tap: (x, y) => {
const u = now - start;
if (u >= q.final && (onTile(x, y) || E.inside(x, y))) { ask(n + 1, now); return; }
const at = E.at(x, y);
if (!at || !open(u)) return;
// The visitor reports the true answer, so no challenge follows.
Object.assign(q.report, { at: u, lon: at[0], lat: at[1], mine: true });
q.challenge = null;
plan();
A.ripple(x, y, .45);
}
};
});

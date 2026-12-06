/** The hero's picture (Overview.astro), drawn in the language of the blog covers and the homepage hero (owner,
 * 2 December 2026: "I'd like to rework the products hero animation. Something similar to homepage animation
 * style"): one thing screened into Paper squares on a fixed grid, each square as large and as bright as the light
 * on that part of it, one part in Green, on Navy, with the covers' faint light behind it. No sheen, edge glow or
 * soft shadow on the solids: depth comes only from the size of the squares.
 * The thing is small pieces of information coming together into one answer (owner, the same day: "Can we have
 * something that implies the small pieces of information coming together?"; of this: "Love it. Build it. Polish
 * it a little bit. Make it interactive."). Nothing waits in the air: a piece is either on its way in or in its
 * place.
 *   The pieces: twenty-seven cubes in three tones, Paper, Mist and dark. Each sets off inside the picture, fading
 *   in, and comes in along the straight line out from its own place in the block, with a short streak behind it,
 *   slowing as it arrives: the middle one first, from above, then the faces, the edges and the corners, each ring
 *   sweeping round. When the last is in, the block closes its seams and settles (owner: "When the cube is formed we
 *   should have a wave too like 'settled!' mood"): it gives a small bounce, a square wave of light runs out from
 *   its middle across the block and the floor, and the block turns Green behind the wave, one colour where there
 *   were three. It holds, the tones come back, it fades away from the top left across, and the pieces come in
 *   again.
 *   The light: one lamp, up and to the left. Each face of each piece is shaded by how squarely it meets that light,
 *   every frame. Each piece has a dark core, and its faces are drawn a little inside their edges, so the seams show
 *   as clean dark lines.
 *   The setting: a square of floor under the block that fades into the dark; the Green block lights the floor
 *   round its foot.
 * Every square is at least SPECK of a cell, and nothing switches on or off from one frame to the next: whatever
 * comes and goes (a piece fading in, an edge the pieces only partly cover, the block fading away) grows fainter or
 * stronger, never smaller (owner, of a finer grid with a frame of fine lines: "I still can see the tiny squares and
 * sometimes the blocks glitches with flashes!"). So the frame of fine lines is gone, the streaks are drawn a cell
 * at a time as squares of one size, and the grid is 6px a cell, finer than the first 7px, coarser than a 5px try.
 * The block sways slowly from one three-quarter view to another, never square on, and rises and falls a little.
 * Handling it is an extra: under a fine pointer the squares near it grow and brighten, as on the homepage, the
 * block leans toward the pointer and its pieces ease apart; dragging turns it, and it keeps the spin it was thrown
 * with for a moment; a click or a tap on the block sends its pieces back out along their lines, and they come in
 * again, with a square flash where it lands. While it is handled the block stays whole.
 * It draws only while it is on screen and the tab is visible. Under reduced motion it draws the finished block
 * once and stops; without JavaScript and in print the page shows a still of the same frame (Overview.astro). */

type Vec = [number, number, number];
interface Piece { at: Vec; dir: Vec; tone: number; start: number; out: number }

const PAPER: Vec = [245, 245, 248], GREEN: Vec = [42, 231, 168];
// The three tones, as a share of full light: Mist, Paper and the dark one (Mist half into Navy).
const TONES = [.76, 1, .56];
// A piece's edge as a share of the picture's side; how far apart the pieces stand, centre to centre, as a share of
// that edge: fused, while they come in, and eased apart under the pointer; how far from the block's middle they
// set off, which keeps every piece inside the picture; the floor.
const EDGE = .132, TIGHT = 1.07, OPEN = 1.15, LOOSE = 1.2, FROM = 3, FLOOR_Y = 2.55, FLOOR = 3.6;
// The smallest square drawn, as a share of a cell. Dark faces are drawn fainter as well as smaller, so that they
// never come down to specks.
const SPECK = .4;
// The view: the perspective (CSS px, as `perspective` would be) and the resting tilt. It does not spin all the
// way round: seen square on, a block screened into squares reads as a flat wall, so it sways between two
// three-quarter views (SWAY degrees either side of TURN, once every SWING seconds).
const FOCAL = 1500, REST = -26, TURN = -40, SWAY = 20, SWING = 18, RAD = Math.PI / 180;
const LAMP: Vec = (() => { const v: Vec = [-.39, -.74, .55], n = Math.hypot(...v); return [v[0] / n, v[1] / n, v[2] / n]; })();
// A face is drawn this far inside its own edges (a share of its side), so the seams show.
const INSET = .075;
// Seconds: nothing in the frame; between one piece setting off and the next; a piece's way in; the streak behind
// it; the block closing; how long the Green takes on each piece as the wave passes, then held; the colour going;
// fading away; the pieces sent out by a click, and between one and the next. WAVE is how fast the settling wave
// runs, as a share of the picture's side a second.
const T = { empty: .5, stagger: .12, fly: 1, streak: .16, close: .35, sweep: .3, hold: 4.4, green: .4, fade: 1.2, burst: .5, scatter: .012 };
const WAVE = .55;
const FACES: { n: Vec; c: Vec[] }[] = [
 { n: [0, -1, 0], c: [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]] },
 { n: [0, 1, 0], c: [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]] },
 { n: [0, 0, 1], c: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]] },
 { n: [0, 0, -1], c: [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]] },
 { n: [1, 0, 0], c: [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]] },
 { n: [-1, 0, 0], c: [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]] },
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const pulse = (x: number, w: number) => Math.exp(-(x / w) * (x / w));
// Fast at first, then slowing all the way in; and the reverse, for leaving.
const arrive = (x: number) => 1 - Math.pow(1 - clamp(x), 4);
const leave = (x: number) => Math.pow(clamp(x), 3);

const pieces: Piece[] = [];
[-1, 0, 1].forEach(j => [-1, 0, 1].forEach(k => [-1, 0, 1].forEach(i => {
 const length = Math.hypot(i, j, k);
 pieces.push({
  at: [i, j, k],
  // The line it comes in along: straight out from its place, or, for the middle one, from above.
  dir: length ? [i / length, j / length, k / length] : [0, -1, 0],
  // One of three tones, so that no two neighbours along a line are alike.
  tone: (((i + j + k) % 3) + 3) % 3,
  start: 0, out: 0,
 });
})));
// The order they come in: by ring (the middle, the faces, the edges, the corners), each ring sweeping round, the
// lower first; a click sends them out the other way round.
const ring = (piece: Piece) => Math.abs(piece.at[0]) + Math.abs(piece.at[1]) + Math.abs(piece.at[2]);
const order = [...pieces].sort((a, b) => ring(a) - ring(b) || Math.atan2(a.at[2], a.at[0]) - Math.atan2(b.at[2], b.at[0]) || b.at[1] - a.at[1]);
order.forEach((piece, n) => { piece.start = n * T.stagger + ring(piece) * .12; piece.out = (order.length - 1 - n) * T.scatter; });
const BUILT = Math.max(...pieces.map(piece => piece.start)) + T.fly;
const BURST = Math.max(...pieces.map(piece => piece.out)) + T.burst;

type Phase = 'empty' | 'build' | 'close' | 'whole' | 'fade' | 'burst';

export function startOverviewArt(art: HTMLElement, options: { still?: boolean; from?: 'still' } = {}): (() => void) | undefined {
 const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
 const buffer = document.createElement('canvas'), bctx = buffer.getContext('2d', { willReadFrequently: true });
 if (!ctx || !bctx) return;
 canvas.setAttribute('aria-hidden', 'true');
 canvas.className = 'po-canvas';

 // The grid and the view, set from the picture's size; the cells the streaks pass through, marked every frame.
 let W = 0, P = 6, cols = 0, rows = 0, dpr = 1, side = 0;
 let streaks = new Float32Array(0);
 let glow: CanvasGradient | null = null;
 const size = () => {
  const w = art.clientWidth;
  if (!w) return false;
  dpr = Math.min(2, window.devicePixelRatio || 1);
  W = w; side = W * EDGE;
  P = W >= 500 ? 6 : W >= 380 ? 5.5 : 5;
  cols = Math.ceil(W / P); rows = cols;
  buffer.width = cols; buffer.height = rows;
  streaks = new Float32Array(cols * rows);
  const pw = Math.round(W * dpr);
  if (canvas.width !== pw) { canvas.width = pw; canvas.height = pw; }
  // The covers' faint light behind the thing, eased out to nothing well inside the picture's edges.
  glow = ctx.createRadialGradient(pw / 2, pw * .46, 0, pw / 2, pw * .46, pw * .5);
  [[0, .2], [.35, .13], [.65, .05], [1, 0]].forEach(([at, a]) => glow!.addColorStop(at!, `rgba(52,60,140,${a})`));
  return true;
 };

 // The state of the picture.
 // `from: 'still'` starts the loop on the frame the page's still shows (the block finished and Green, past its
 // bounce), so the canvas takes over from the still without a jump; it then holds, fades and comes in again.
 const settledStart = options.still || options.from === 'still';
 let phase: Phase = settledStart ? 'whole' : 'empty', since = options.still ? 99 : settledStart ? 1.4 : .2, clock = 0, forced = false;
 let yaw = TURN, pitch = REST, spin = 0, gap = settledStart ? TIGHT : OPEN, held = false, over = false;
 const lean = [0, 0], aim = [0, 0];
 // The pointer's light, and the square wave of light from a click or from the block settling.
 let lens = 0, lx = 0, ly = 0, px = 0, py = 0, waveAt = -9, wx = 0, wy = 0, power = 0;
 // When each piece turns Green: as the settling wave reaches it. How Green each was when a click sent the pieces
 // out, so the colour goes rather than vanishing.
 const greenAt = new Map<Piece, number>(), greenWas = new Map<Piece, number>();
 let swept = 1;
 const go = (next: Phase) => { phase = next; since = 0; };
 // Last frame's view, so the wave can start from where the block is on screen.
 let cb = 1, sb = 0, ca = 1, sa = 0, lift = 0;
 const turn = (p: Vec): Vec => {
  const x = p[0] * cb + p[2] * sb, z1 = -p[0] * sb + p[2] * cb;
  return [x, p[1] * ca - z1 * sa, p[1] * sa + z1 * ca];
 };
 const project = (p: Vec): [number, number] => { const k = FOCAL / (FOCAL - p[2]); return [W / 2 + p[0] * k, W / 2 + p[1] * k]; };
 const wave = (x: number, y: number, strength: number) => { waveAt = clock; wx = x; wy = y; power = strength; };
 const settled = () => {
  const middle = turn([0, 0, 0]); middle[1] += lift;
  const [cx, cy] = project(middle);
  wave(cx, cy, .6);
  for (const piece of pieces) {
   const p = turn(piece.at.map(v => v * side * TIGHT) as Vec); p[1] += lift;
   const [x, y] = project(p);
   greenAt.set(piece, Math.max(Math.abs(x - cx), Math.abs(y - cy)) / (WAVE * W) - .05);
  }
  swept = Math.max(...greenAt.values()) + T.sweep;
 };
 const advance = (dt: number) => {
  since += dt; clock += dt;
  if (phase === 'empty' && since >= T.empty) go('build');
  else if (phase === 'build' && since >= BUILT) go('close');
  else if (phase === 'close' && since >= T.close) { go('whole'); settled(); }
  else if (phase === 'whole' && forced) { pieces.forEach(piece => greenWas.set(piece, greenOf(piece))); go('burst'); }
  else if (phase === 'whole' && since >= swept + T.hold && !over && !held) go('fade');
  else if (phase === 'fade' && since >= T.fade) go('empty');
  else if (phase === 'burst' && since >= BURST) go('build');
  forced = false;
 };
 // How far a piece has come in (0 where it sets off, 1 in its place), or -1 while it is not there. `lag` looks
 // back in time, for the streak.
 const reach = (piece: Piece, lag = 0) => {
  if (phase === 'empty') return -1;
  if (phase === 'build') { const u = (since - lag - piece.start) / T.fly; return u < 0 ? -1 : arrive(u); }
  if (phase === 'burst') { const u = (since - lag - piece.out) / T.burst; return u >= 1 ? -1 : 1 - leave(u); }
  return 1;
 };
 // How much of it shows: fading in as it sets off, and out as it leaves.
 const shownOf = (piece: Piece) => {
  if (phase === 'build') return smooth((since - piece.start) / .3);
  if (phase === 'burst') return 1 - smooth((since - piece.out) / T.burst * 1.6 - .6);
  return 1;
 };
 // How Green it is.
 const greenOf = (piece: Piece) => {
  if (phase === 'whole') return smooth((since - (greenAt.get(piece) ?? 0)) / T.sweep);
  if (phase === 'fade') return 1 - smooth(since / T.green);
  if (phase === 'burst') return (greenWas.get(piece) ?? 0) * (1 - smooth(since / .25));
  return 0;
 };

 // Where a cell's line of sight meets the floor, in the floor's own (turned) plane: true, with [x, z] left in `hit`,
 // or false. The ray runs from the eye (0, 0, FOCAL) through the screen point (x, y, 0), turned back into the scene.
 // The floor stays where it is while the block rises and falls above it. This runs for every empty cell in every
 // frame, so it allocates nothing: the eye, turned back, is worked out once a frame (`eyeBack`, after the view is
 // set), and the ray's direction in place, by the same sums as a turn back.
 const hit: [number, number] = [0, 0];
 let ox = 0, oy = 0, oz = 0;
 // The eye sits on the view's axis, FOCAL back, so only the turn moves it.
 const eyeBack = () => { const z1 = FOCAL * ca; ox = -z1 * sb; oy = FOCAL * sa; oz = z1 * cb; };
 const floorAt = (sx: number, sy: number) => {
  const dx = sx - W / 2, dy = sy - W / 2, dz = -FOCAL;
  const y = dy * ca + dz * sa, z1 = -dy * sa + dz * ca, d0 = dx * cb - z1 * sb, d2 = dx * sb + z1 * cb;
  if (Math.abs(y) < 1e-6) return false;
  const t = (FLOOR_Y * side - oy) / y;
  if (t <= 0) return false;
  hit[0] = ox + d0 * t; hit[1] = oz + d2 * t;
  return true;
 };

 const light = (x: number, y: number) => {
  let L = lens > .01 ? lens * pulse(Math.hypot(x - lx, y - ly), 84) : 0;
  const f = clock - waveAt;
  if (f < 1.2) L = Math.max(L, pulse(Math.max(Math.abs(x - wx), Math.abs(y - wy)) - f * WAVE * W, W * .06) * (1 - f / 1.2) * power);
  return L;
 };

 const batches = new Map<number, number[]>(), fills = new Map<number, string>();
 const square = (x: number, y: number, s: number, a: number, g: number) => {
  if (a < .02) return;
  s = Math.max(s, P * SPECK);
  const qa = Math.round(clamp(a) * 40), qg = Math.round(clamp(g) * 12);
  if (!qa) return;
  const key = qa * 13 + qg;
  let list = batches.get(key); if (!list) batches.set(key, list = []);
  const X0 = Math.round((x - s / 2) * dpr), Y0 = Math.round((y - s / 2) * dpr), X1 = Math.round((x + s / 2) * dpr), Y1 = Math.round((y + s / 2) * dpr);
  list.push(X0, Y0, Math.max(1, X1 - X0), Math.max(1, Y1 - Y0));
 };

 const draw = () => {
  // Rising and falling, with a small bounce as the block settles.
  const bounce = phase === 'whole' && since < 1.4 ? W * .01 * Math.exp(-since * 4.5) * Math.sin(since * 15) : 0;
  lift = Math.sin(clock * Math.PI * 2 / 7.2) * 7 + bounce;
  const tilt = pitch + lean[1]!, around = yaw + lean[0]!;
  ca = Math.cos(tilt * RAD); sa = Math.sin(tilt * RAD); cb = Math.cos(around * RAD); sb = Math.sin(around * RAD);
  eyeBack();
  // Where a piece is, `k` of the way in.
  const where = (piece: Piece, k: number): Vec => {
   const pitchOf = side * gap, from = side * FROM;
   const p = turn([0, 1, 2].map(n => lerp(piece.dir[n]! * from, piece.at[n]! * pitchOf, k)) as Vec);
   p[1] += lift;
   return p;
  };

  // 1. The pieces, drawn small into the buffer, a pixel a cell: red is light, green is Green, blue is how much of
  // the piece shows (none for its dark core), alpha is how much of the cell they cover. The streaks are marked a
  // cell at a time instead, one cell a step along each, so that each is a row of squares of one size.
  bctx.setTransform(1, 0, 0, 1, 0, 0);
  bctx.clearRect(0, 0, cols, rows);
  bctx.setTransform(1 / P, 0, 0, 1 / P, 0, 0);
  streaks.fill(0);
  const total = pieces.reduce((sum, piece) => sum + greenOf(piece), 0) / pieces.length;
  const placed = pieces.map(piece => ({ piece, k: reach(piece) })).filter(entry => entry.k >= 0)
   .map(entry => { const middle = where(entry.piece, entry.k); return { ...entry, middle, z: middle[2] }; })
   .sort((a, b) => a.z - b.z);
  // The core: the piece's whole outline, dark, and as wide as the seam to its neighbours once the block is fused,
  // so a seam shows the dark between the pieces, never a lit face further in.
  const grow = Math.min(gap, TIGHT) * .999, h = side / 2;
  for (const { piece, k, middle } of placed) {
   const g = greenOf(piece), tone = lerp(TONES[piece.tone]!, 1, g), shown = shownOf(piece);
   if (shown < .01) continue;
   // The streak: a line of squares from where the piece was a moment ago to where it is now.
   if ((phase === 'build' || phase === 'burst') && k < 1) {
    const [x0, y0] = project(where(piece, Math.max(0, reach(piece, T.streak)))), [x1, y1] = project(middle);
    const steps = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) / P), v = tone * (1 - k * .5) * shown;
    for (let s = 0; s <= steps; s++) {
     const t = steps ? s / steps : 0, i = Math.floor(lerp(x0, x1, t) / P), j = Math.floor(lerp(y0, y1, t) / P);
     // Fainter towards its tail.
     if (i >= 0 && j >= 0 && i < cols && j < rows) streaks[j * cols + i] = Math.max(streaks[j * cols + i]!, v * (.35 + .65 * t));
    }
   }
   // A corner of this piece, in the picture (it is already turned); `s` widens the piece, for its core.
   const corner = (c: Vec, s = 1): Vec => {
    const p = turn([c[0] * h * s, c[1] * h * s, c[2] * h * s]);
    return [middle[0] + p[0], middle[1] + p[1], middle[2] + p[2]];
   };
   bctx.fillStyle = 'rgb(14,0,0)';
   for (const face of FACES) {
    bctx.beginPath();
    face.c.forEach((c, index) => { const [x, y] = project(corner(c, grow)); if (index) bctx.lineTo(x, y); else bctx.moveTo(x, y); });
    bctx.closePath(); bctx.fill();
   }
   for (const face of FACES) {
    const n = turn(face.n), at = corner(face.n);
    // Seen from the eye, or turned away.
    if (n[0] * -at[0] + n[1] * -at[1] + n[2] * (FOCAL - at[2]) <= 0) continue;
    const lit = Math.max(0, n[0] * LAMP[0] + n[1] * LAMP[1] + n[2] * LAMP[2]);
    const lum = tone * (.52 + .48 * lit);
    bctx.fillStyle = `rgb(${Math.round(lum * 255)},${Math.round(g * 255)},${Math.round(shown * 255)})`;
    bctx.beginPath();
    face.c.forEach((c, index) => { const [x, y] = project(corner([lerp(c[0], face.n[0], INSET), lerp(c[1], face.n[1], INSET), lerp(c[2], face.n[2], INSET)])); if (index) bctx.lineTo(x, y); else bctx.moveTo(x, y); });
    bctx.closePath(); bctx.fill();
   }
  }
  const data = bctx.getImageData(0, 0, cols, rows).data;

  // 2. The squares: one a cell, from the buffer where the pieces cover it, then the streaks, then the floor. A
  // square's size follows the light on that part; how much of the cell is covered, how much of the piece shows and
  // the block fading away (from the top left across) only make it fainter, so nothing flickers on an edge.
  const reachFloor = FLOOR * side, foot = 2.1 * side;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
   const x = (i + .5) * P, y = (j + .5) * P, c = j * cols + i, o = c * 4, a = data[o + 3]! / 255, L = light(x, y);
   if (a > .02) {
    const lum = data[o]! / 255, g = data[o + 1]! / 255, shown = data[o + 2]! / 255;
    const keep = phase === 'fade' ? 1 - smooth((since - .35 - (.55 * x + .45 * y) / W) / .45) : 1;
    const weight = smooth((a - .05) / .55) * shown * shown * keep;
    square(x, y, Math.min(P * .86, P * (.32 + .52 * lum) + P * .22 * L * weight), Math.min(1, ((.16 + .84 * lum) + .3 * L) * weight), g);
    continue;
   }
   if (streaks[c]! > .03) { square(x, y, P * .46, .15 + .55 * streaks[c]!, 0); continue; }
   if (!floorAt(x, y)) continue;
   const f = hit, d = Math.max(Math.abs(f[0]), Math.abs(f[1]));
   if (d > reachFloor) continue;
   const fade = Math.pow(1 - smooth(d / reachFloor), 1.6), near = (1 - smooth(d / foot)) * total;
   const v = fade * .5 + near * .5;
   if (v + L < .02) continue;
   square(x, y, P * (.4 + .16 * v) + P * .2 * L, .3 * v + .3 * near + .25 * L, near * 1.4);
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (glow) { ctx.fillStyle = glow; ctx.fillRect(0, 0, canvas.width, canvas.height); }
  for (const [key, list] of batches) {
   if (!list.length) continue;
   const qa = Math.floor(key / 13), qg = key % 13;
   let paint = fills.get(qg);
   if (!paint) fills.set(qg, paint = `rgb(${PAPER.map((v, n) => Math.round(lerp(v, GREEN[n]!, qg / 12))).join(',')})`);
   ctx.globalAlpha = qa / 40; ctx.fillStyle = paint;
   ctx.beginPath();
   for (let n = 0; n < list.length; n += 4) ctx.rect(list[n]!, list[n + 1]!, list[n + 2]!, list[n + 3]!);
   ctx.fill();
  }
  // Each batch keeps its array for the next frame, emptied, rather than a new one every frame.
  for (const list of batches.values()) list.length = 0;
  ctx.globalAlpha = 1;
 };

 const step = (dt: number) => {
  advance(dt);
  if (!held) {
   // Left alone it sways; thrown, it keeps that spin for a moment, then comes back to the sway, at whichever
   // quarter turn is nearest (a cube looks the same every quarter turn).
   spin *= Math.exp(-dt * 1.4);
   yaw += spin * dt;
   const sway = TURN + SWAY * Math.sin(clock * Math.PI * 2 / SWING), home = sway + 90 * Math.round((yaw - sway) / 90);
   yaw += (home - yaw) * Math.min(1, dt * (Math.abs(spin) < 30 ? 1.6 : .2));
   pitch += (REST - pitch) * Math.min(1, dt * 2);
  }
  lean[0] = lean[0]! + (aim[0]! - lean[0]!) * Math.min(1, dt * 5);
  lean[1] = lean[1]! + (aim[1]! - lean[1]!) * Math.min(1, dt * 5);
  // The seams: open while the pieces come in, closed once they are all there, eased apart under the pointer.
  const target = phase === 'empty' || phase === 'build' ? OPEN : phase === 'whole' && over ? LOOSE : TIGHT;
  gap += (target - gap) * (1 - Math.exp(-dt * 9));
  lens += ((over && !held ? 1 : 0) - lens) * (1 - Math.exp(-dt * 8));
  lx += (px - lx) * (1 - Math.exp(-dt * 18)); ly += (py - ly) * (1 - Math.exp(-dt * 18));
 };

 // Running: only on screen, in a visible tab, and not under reduced motion.
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 // The motion steps on every frame, by the time since the last, but is drawn at most 60 times a second, as the
 // homepage hero is: a 120 Hz screen would otherwise draw the whole picture twice as often for nothing. Each draw
 // books the next one a 60th of a second on (`due`, with 2 ms of slack for the frame clock), so a 90 or 144 Hz
 // screen still draws about 60 times a second rather than on every second frame.
 const FRAME = 1000 / 60;
 let raf = 0, last = 0, due = 0, visible = false, mounted = false;
 const frame = (now: number) => {
  raf = 0;
  if (!visible || document.hidden || reduced.matches) { last = 0; sync(); return; }
  const dt = last ? Math.min(.05, (now - last) / 1000) : 0;
  last = now;
  step(dt);
  if (now >= due - 2) { draw(); due = (now - due > FRAME ? now : due) + FRAME; }
  raf = requestAnimationFrame(frame);
 };
 const sync = () => {
  if (!mounted) {
   if (!size()) return;
   art.append(canvas); mounted = true;
   // Drawn once before the still is hidden, so a hero that mounts off screen (a reload scrolled down, a #link)
   // never shows an empty canvas when the reader scrolls back up.
   draw(); art.dataset.drawn = '';
  }
  if (reduced.matches || options.still) {
   if (raf) cancelAnimationFrame(raf);
   raf = 0; last = 0; phase = 'whole'; since = 99; gap = TIGHT; lean[0] = lean[1] = 0; yaw = TURN; pitch = REST; lens = 0; clock = 0; waveAt = -9;
   draw(); art.dataset.state = 'still';
   return;
  }
  const on = visible && !document.hidden;
  art.dataset.state = on ? 'running' : 'paused';
  if (on && !raf) raf = requestAnimationFrame(frame);
 };

 // The reader's hand. A fine pointer lights the squares and leans the block; a drag turns it; a press that
 // barely moves is a click, which sends the pieces out to come in again.
 const fine = matchMedia('(hover: hover) and (pointer: fine)');
 const local = (event: PointerEvent): [number, number] => {
  const box = art.getBoundingClientRect();
  return [(event.clientX - box.left) * W / box.width, (event.clientY - box.top) * W / box.width];
 };
 let pointer = -1, lastX = 0, lastY = 0, lastTime = 0, travel = 0;
 art.addEventListener('pointerdown', event => {
  if (event.button || options.still) return;
  held = true; pointer = event.pointerId; lastX = event.clientX; lastY = event.clientY; lastTime = event.timeStamp; travel = 0;
  try { art.setPointerCapture(pointer); } catch { /* a pointer that is already gone */ }
  art.classList.add('is-held');
 });
 art.addEventListener('pointermove', event => {
  const [x, y] = local(event);
  if (held && event.pointerId === pointer) {
   const dx = event.clientX - lastX, dy = event.clientY - lastY, dt = Math.max(8, event.timeStamp - lastTime) / 1000;
   lastX = event.clientX; lastY = event.clientY; lastTime = event.timeStamp; travel += Math.abs(dx) + Math.abs(dy);
   if (travel > 6) {
    yaw += dx * .5;
    pitch = clamp(pitch - dy * .35, -72, -4);
    spin = clamp(dx * .5 / dt, -420, 420);
   }
  } else if (event.pointerType === 'mouse' && fine.matches) {
   over = true;
   aim[0] = (x / W - .5) * 28;
   aim[1] = (y / W - .5) * 14;
  }
  px = x; py = y;
 });
 const drop = (event: PointerEvent) => {
  if (!held || event.pointerId !== pointer) return;
  held = false;
  art.classList.remove('is-held');
  if (art.hasPointerCapture(pointer)) art.releasePointerCapture(pointer);
  if (travel <= 6 && event.type === 'pointerup') {
   const [x, y] = local(event);
   wave(x, y, .5);
   if (phase === 'whole') forced = true;
  }
 };
 art.addEventListener('pointerup', drop);
 art.addEventListener('pointercancel', drop);
 art.addEventListener('pointerleave', () => { over = false; aim[0] = 0; aim[1] = 0; });

 const io = new IntersectionObserver(entries => { visible = entries.some(entry => entry.isIntersecting); sync(); }, { threshold: .15 });
 io.observe(art);
 const ro = new ResizeObserver(() => { if (mounted && size()) draw(); });
 ro.observe(art);
 document.addEventListener('visibilitychange', sync);
 reduced.addEventListener('change', sync);
 return () => { io.disconnect(); ro.disconnect(); if (raf) cancelAnimationFrame(raf); raf = 0; };
}

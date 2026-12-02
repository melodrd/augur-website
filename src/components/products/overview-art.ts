/** The hero's picture (Overview.astro), drawn in the language of the blog covers and the homepage hero (owner,
 * 2 December 2026: "I'd like to rework the products hero animation. Something similar to homepage animation
 * style"): one thing screened into Paper squares on a fixed grid, each square as large and as bright as the light
 * on that part of it, one part in Green, on Navy, with the covers' faint light behind it. No sheen, edge glow or
 * soft shadow on the solids: depth comes only from the size of the squares.
 * The thing is the page's own picture, kept from the three-dimensional one it replaces: many pieces, one answer.
 *   The pieces: twenty-seven cubes in three tones, Paper, Mist and dark, so that apart they read as many. Apart,
 *   they stand in order on a sphere around the frame, each straight out from its own place in the block, small,
 *   with one left at the middle. They come in along those lines, the faces of the block first, then its edges,
 *   then its corners, each turning a quarter as it comes, and settle into one block with fine seams; then the
 *   block turns Green from one corner across, one colour where there were three. It holds, the tones come back,
 *   and the pieces go out again, the corners first.
 *   The light: one lamp, up and to the left. Each face of each piece is shaded by how squarely it meets that light,
 *   every frame. Each piece has a dark core, and its faces are drawn a little inside their edges, so seams show as
 *   rows of smaller, fainter squares.
 *   The setting: a frame of fine lines around the place the block takes, screened like the rest, and a square of
 *   floor under it that fades into the dark; the Green block lights the floor round its foot.
 * The block sways slowly from one three-quarter view to another, never square on, and rises and falls a little.
 * Handling it is an extra: under a fine pointer the squares near it grow and brighten, as on the homepage, the
 * block leans toward the pointer and its pieces ease apart; dragging turns it, and it keeps the spin it was thrown with for a moment; a click or a tap sends the
 * pieces out, or brings them in, with a square flash where it lands. While it is handled it stays whole.
 * It draws only while it is on screen and the tab is visible. Under reduced motion it draws the finished block
 * once and stops; without JavaScript and in print the page shows a still of the same frame (Overview.astro). */

type Vec = [number, number, number];
interface Piece { at: Vec; out: Vec; ring: number; tone: number; wait: number; delay: number }

const PAPER: Vec = [245, 245, 248], GREEN: Vec = [42, 231, 168];
// The three tones, as a share of full light: Mist, Paper and the dark one (Mist half into Navy).
const TONES = [.76, 1, .56];
// A piece's edge as a share of the picture's side; how far apart the pieces stand when fused and when eased
// apart, as a share of their edge; the sphere they wait on and their size there; the frame's edge; the floor.
const EDGE = .132, TIGHT = 1.07, LOOSE = 1.24, SPHERE = 2.55, SMALL = .6, CAGE = 3.9, FLOOR_Y = 2.55, FLOOR = 4.6;
// The view: the perspective (CSS px, as `perspective` would be) and the resting tilt. It does not spin all the
// way round: seen square on, a block screened into squares reads as a flat wall, so it sways between two
// three-quarter views (SWAY degrees either side of TURN, once every SWING seconds).
const FOCAL = 1500, REST = -26, TURN = -40, SWAY = 20, SWING = 18, RAD = Math.PI / 180;
const LAMP: Vec = (() => { const v: Vec = [-.39, -.74, .55], n = Math.hypot(...v); return [v[0] / n, v[1] / n, v[2] / n]; })();
// A face is drawn this far inside its own edges (a share of its side), so the seams show: less on a piece standing
// apart, which is small, so that it still reads as a cube and not as a round blot.
const INSET = .075, INSET_APART = .035;
// Seconds: the first arrival, the pieces standing apart, coming in, the Green held, letting go.
const T = { enter: 1.1, apart: 1.5, gather: .85, settle: .6, sweep: .46, hold: 4.6, release: .42, scatter: 1.05 };
const FACES: { n: Vec; c: Vec[] }[] = [
 { n: [0, -1, 0], c: [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]] },
 { n: [0, 1, 0], c: [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]] },
 { n: [0, 0, 1], c: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]] },
 { n: [0, 0, -1], c: [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]] },
 { n: [1, 0, 0], c: [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]] },
 { n: [-1, 0, 0], c: [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]] },
];
const CAGE_EDGES: [Vec, Vec][] = [];
for (const a of [-1, 1]) for (const b of [-1, 1]) {
 CAGE_EDGES.push([[-1, a, b], [1, a, b]], [[a, -1, b], [a, 1, b]], [[a, b, -1], [a, b, 1]]);
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const pulse = (x: number, w: number) => Math.exp(-(x / w) * (x / w));
const inOut = (x: number) => { const t = clamp(x); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
// Out with a little weight: it passes its place by a few percent and comes back.
const settle = (x: number) => { const t = clamp(x), s = .9; return 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2); };

const pieces: Piece[] = [];
[-1, 0, 1].forEach(j => [-1, 0, 1].forEach(k => [-1, 0, 1].forEach(i => {
 const at: Vec = [i, j, k], length = Math.hypot(i, j, k) || 1;
 pieces.push({
  at, out: [i / length, j / length, k / length], ring: Math.abs(i) + Math.abs(j) + Math.abs(k),
  // One of three tones, so that no two neighbours along a line are alike.
  tone: (((i + j + k) % 3) + 3) % 3,
  // How long after the first corner a piece turns Green, so the colour crosses the block.
  wait: (4 - i + j - k) * .08,
  delay: 0,
 });
})));
pieces.forEach((piece, index) => { piece.delay = Math.max(0, piece.ring - 1) * .22 + (index % 3) * .03; });
const GATHERED = Math.max(...pieces.map(piece => piece.delay)) + T.gather;
const SCATTERED = 3 * .12 + T.scatter;
const SWEPT = Math.max(...pieces.map(piece => piece.wait)) + T.sweep;

type Phase = 'enter' | 'apart' | 'gather' | 'whole' | 'release' | 'scatter';

export function startOverviewArt(art: HTMLElement, options: { still?: boolean } = {}): (() => void) | undefined {
 const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
 const buffer = document.createElement('canvas'), bctx = buffer.getContext('2d', { willReadFrequently: true });
 if (!ctx || !bctx) return;
 canvas.setAttribute('aria-hidden', 'true');
 canvas.className = 'po-canvas';

 // The grid and the view, set from the picture's size.
 let W = 0, P = 7, cols = 0, rows = 0, dpr = 1, side = 0;
 let glow: CanvasGradient | null = null;
 const size = () => {
  const w = art.clientWidth;
  if (!w) return false;
  dpr = Math.min(2, window.devicePixelRatio || 1);
  W = w; side = W * EDGE;
  P = W >= 500 ? 7 : W >= 380 ? 6 : 5;
  cols = Math.ceil(W / P); rows = cols;
  buffer.width = cols; buffer.height = rows;
  const pw = Math.round(W * dpr);
  if (canvas.width !== pw) { canvas.width = pw; canvas.height = pw; }
  // The covers' faint light behind the thing, eased out to nothing well inside the picture's edges.
  glow = ctx.createRadialGradient(pw / 2, pw * .46, 0, pw / 2, pw * .46, pw * .5);
  [[0, .2], [.35, .13], [.65, .05], [1, 0]].forEach(([at, a]) => glow!.addColorStop(at!, `rgba(52,60,140,${a})`));
  return true;
 };

 // The state of the picture.
 let phase: Phase = options.still ? 'whole' : 'enter', since = options.still ? 99 : 0, clock = 0, forced = false;
 let yaw = TURN, pitch = REST, spin = 0, gap = TIGHT, held = false, over = false;
 const lean = [0, 0], aim = [0, 0];
 let lens = 0, lx = 0, ly = 0, px = 0, py = 0, flashAt = -9, fx = 0, fy = 0;
 const go = (next: Phase) => { phase = next; since = 0; };
 const advance = (dt: number) => {
  since += dt; clock += dt;
  if (phase === 'enter' && since >= T.enter) go('apart');
  else if (phase === 'apart' && (since >= T.apart || forced)) { forced = false; go('gather'); }
  else if (phase === 'gather' && since >= GATHERED) go('whole');
  else if (phase === 'whole' && ((since >= T.settle + SWEPT + T.hold && !over && !held) || forced)) { forced = false; go('release'); }
  else if (phase === 'release' && since >= T.release) go('scatter');
  else if (phase === 'scatter' && since >= SCATTERED) go('apart');
 };
 // How far each piece has come in (0 apart, 1 in its place), and how Green it is.
 const reach = (piece: Piece) => {
  if (phase === 'enter' || phase === 'apart') return 0;
  if (phase === 'gather') return settle((since - piece.delay) / T.gather);
  if (phase === 'scatter') return 1 - inOut((since - (3 - piece.ring) * .12) / T.scatter);
  return 1;
 };
 const shown = (piece: Piece) => phase === 'enter' ? smooth((since - (3 - piece.ring) * .14 - .1) / .5) : 1;
 const greenOf = (piece: Piece) => {
  if (phase === 'whole') return smooth((since - T.settle - piece.wait) / T.sweep);
  if (phase === 'release') return 1 - smooth(since / .3);
  return 0;
 };

 // The view's turn, applied as CSS would apply rotateX(pitch) rotateY(yaw), then the perspective.
 let cb = 1, sb = 0, ca = 1, sa = 0;
 const turn = (p: Vec): Vec => {
  const x = p[0] * cb + p[2] * sb, z1 = -p[0] * sb + p[2] * cb;
  return [x, p[1] * ca - z1 * sa, p[1] * sa + z1 * ca];
 };
 const project = (p: Vec): [number, number] => { const k = FOCAL / (FOCAL - p[2]); return [W / 2 + p[0] * k, W / 2 + p[1] * k]; };
 // Where a cell's line of sight meets the floor, in the floor's own (turned) plane: [x, z], or null.
 const floorAt = (sx: number, sy: number): [number, number] | null => {
  // The ray from the eye (0, 0, FOCAL) through the screen point (x, y, 0), turned back into the scene. The floor
  // stays where it is while the block rises and falls above it.
  const dx = sx - W / 2, dy = sy - W / 2, dz = -FOCAL;
  const back = (v: Vec): Vec => { const y = v[1] * ca + v[2] * sa, z1 = -v[1] * sa + v[2] * ca; return [v[0] * cb - z1 * sb, y, v[0] * sb + z1 * cb]; };
  const o = back([0, 0, FOCAL]), d = back([dx, dy, dz]);
  if (Math.abs(d[1]) < 1e-6) return null;
  const t = (FLOOR_Y * side - o[1]) / d[1];
  if (t <= 0) return null;
  return [o[0] + d[0] * t, o[2] + d[2] * t];
 };

 const light = (x: number, y: number) => {
  let L = lens > .01 ? lens * pulse(Math.hypot(x - lx, y - ly), 84) : 0;
  const f = clock - flashAt;
  if (f < 1.1) L = Math.max(L, pulse(Math.max(Math.abs(x - fx), Math.abs(y - fy)) - f * 300, 36) * (1 - f / 1.1) * .8);
  return L;
 };

 const batches = new Map<number, number[]>(), fills = new Map<number, string>();
 const square = (x: number, y: number, s: number, a: number, g: number) => {
  if (s < .3 || a < .02) return;
  const qa = Math.round(clamp(a) * 40), qg = Math.round(clamp(g) * 12);
  if (!qa) return;
  const key = qa * 13 + qg;
  let list = batches.get(key); if (!list) batches.set(key, list = []);
  const X0 = Math.round((x - s / 2) * dpr), Y0 = Math.round((y - s / 2) * dpr), X1 = Math.round((x + s / 2) * dpr), Y1 = Math.round((y + s / 2) * dpr);
  list.push(X0, Y0, Math.max(1, X1 - X0), Math.max(1, Y1 - Y0));
 };

 const draw = () => {
  const lift = Math.sin(clock * Math.PI * 2 / 7.2) * 7;
  const tilt = pitch + lean[1]!, around = yaw + lean[0]!;
  ca = Math.cos(tilt * RAD); sa = Math.sin(tilt * RAD); cb = Math.cos(around * RAD); sb = Math.sin(around * RAD);

  // 1. The block, the pieces and the frame, drawn small into the buffer, a pixel a cell: red is light, green is
  // Green, alpha is how much of the cell they cover.
  bctx.setTransform(1, 0, 0, 1, 0, 0);
  bctx.clearRect(0, 0, cols, rows);
  bctx.setTransform(1 / P, 0, 0, 1 / P, 0, 0);
  const total = pieces.reduce((sum, piece) => sum + greenOf(piece), 0) / pieces.length;
  const centre = turn([0, 0, 0]);
  const cage = CAGE_EDGES.map(([a, b]) => {
   const h = CAGE * side / 2, pa = turn([a[0] * h, a[1] * h, a[2] * h]), pb = turn([b[0] * h, b[1] * h, b[2] * h]);
   pa[1] += lift; pb[1] += lift;
   return { a: project(pa), b: project(pb), z: (pa[2] + pb[2]) / 2 };
  });
  const stroke = (behind: boolean) => {
   bctx.lineWidth = 1.3;
   bctx.strokeStyle = `rgb(${Math.round(150 + 60 * total)},${Math.round(200 * total)},0)`;
   bctx.beginPath();
   for (const edge of cage) if ((edge.z < centre[2]) === behind) { bctx.moveTo(...edge.a); bctx.lineTo(...edge.b); }
   bctx.stroke();
  };
  stroke(true);
  const placed = pieces.map(piece => {
   const k = reach(piece), scale = lerp(SMALL, 1, clamp(k, 0, 1.2)) * shown(piece), r = (1 - k) * 90 * RAD;
   const home = piece.at.map(v => v * side * gap), away = piece.out.map(v => v * side * SPHERE);
   const middle: Vec = [lerp(away[0]!, home[0]!, k), lerp(away[1]!, home[1]!, k), lerp(away[2]!, home[2]!, k)];
   return { piece, k, scale, r, middle, z: turn(middle)[2] };
  }).sort((a, b) => a.z - b.z);
  for (const { piece, k, scale, r, middle } of placed) {
   if (scale < .02) continue;
   const h = side * scale / 2, cr = Math.cos(r), sr = Math.sin(r), inset = lerp(INSET_APART, INSET, clamp(k));
   const g = greenOf(piece), tone = lerp(TONES[piece.tone]!, 1, g);
   // A corner of this piece, in the picture: turned a little about its own upright as it comes, then placed.
   // `grow` widens the piece, for its core.
   const corner = (c: Vec, grow = 1): Vec => {
    const x = c[0] * h * grow, z = c[2] * h * grow;
    const p = turn([middle[0] + x * cr + z * sr, middle[1] + c[1] * h * grow, middle[2] - x * sr + z * cr]);
    p[1] += lift;
    return p;
   };
   // The core: the piece's whole outline, dark, and as wide as the seam to its neighbours once the block is fused,
   // so a seam shows the dark between the pieces, never a lit face further in.
   const grow = Math.min(gap, TIGHT) * .999;
   bctx.fillStyle = 'rgb(14,0,0)';
   for (const face of FACES) {
    const pts = face.c.map(c => project(corner(c, grow)));
    bctx.beginPath();
    pts.forEach(([x, y], index) => { if (index) bctx.lineTo(x, y); else bctx.moveTo(x, y); });
    bctx.closePath(); bctx.fill();
   }
   for (const face of FACES) {
    const nr: Vec = [face.n[0] * cr + face.n[2] * sr, face.n[1], -face.n[0] * sr + face.n[2] * cr];
    const n = turn(nr);
    const at = corner([face.n[0], face.n[1], face.n[2]]);
    // Seen from the eye, or turned away.
    if (n[0] * -at[0] + n[1] * -at[1] + n[2] * (FOCAL - at[2]) <= 0) continue;
    const lit = Math.max(0, n[0] * LAMP[0] + n[1] * LAMP[1] + n[2] * LAMP[2]);
    const lum = tone * (.52 + .48 * lit);
    const pts = face.c.map(c => corner([lerp(c[0], face.n[0], inset), lerp(c[1], face.n[1], inset), lerp(c[2], face.n[2], inset)]));
    bctx.fillStyle = `rgb(${Math.round(lum * 255)},${Math.round(g * 255)},0)`;
    bctx.beginPath();
    pts.forEach((p, index) => { const [x, y] = project(p); if (index) bctx.lineTo(x, y); else bctx.moveTo(x, y); });
    bctx.closePath(); bctx.fill();
   }
  }
  stroke(false);
  const data = bctx.getImageData(0, 0, cols, rows).data;

  // 2. The squares: one a cell, from the buffer where the block covers it, from the floor elsewhere.
  const reachFloor = FLOOR * side, foot = 2.1 * side;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
   const x = (i + .5) * P, y = (j + .5) * P, o = (j * cols + i) * 4, a = data[o + 3]! / 255, L = light(x, y);
   if (a > .04) {
    const lum = data[o]! / 255, g = data[o + 1]! / 255;
    const cover = Math.sqrt(Math.min(1, a * 1.25));
    square(x, y, Math.min(P * .86, P * (.2 + .64 * lum) * cover + P * .22 * L), Math.min(1, (.16 + .84 * lum) * Math.min(1, a * 1.6) + .3 * L), g);
    continue;
   }
   const f = floorAt(x, y);
   if (!f) continue;
   const d = Math.max(Math.abs(f[0]), Math.abs(f[1]));
   if (d > reachFloor) continue;
   const fade = Math.pow(1 - smooth(d / reachFloor), 1.6), near = (1 - smooth(d / foot)) * total;
   const v = fade * .5 + near * .5;
   if (v + L < .03) continue;
   square(x, y, P * (.14 + .34 * v) + P * .2 * L, (.06 + .5 * v) + .25 * L, near * 1.4);
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (glow) { ctx.fillStyle = glow; ctx.fillRect(0, 0, canvas.width, canvas.height); }
  for (const [key, list] of batches) {
   const qa = Math.floor(key / 13), qg = key % 13;
   let fill = fills.get(qg);
   if (!fill) fills.set(qg, fill = `rgb(${PAPER.map((v, n) => Math.round(lerp(v, GREEN[n]!, qg / 12))).join(',')})`);
   ctx.globalAlpha = qa / 40; ctx.fillStyle = fill;
   ctx.beginPath();
   for (let n = 0; n < list.length; n += 4) ctx.rect(list[n]!, list[n + 1]!, list[n + 2]!, list[n + 3]!);
   ctx.fill();
  }
  batches.clear();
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
  const loose = phase === 'gather' || (phase === 'whole' && since < .22) || (over && phase === 'whole');
  gap += ((loose ? LOOSE : TIGHT) - gap) * (1 - Math.exp(-dt * 9));
  lens += ((over && !held ? 1 : 0) - lens) * (1 - Math.exp(-dt * 8));
  lx += (px - lx) * (1 - Math.exp(-dt * 18)); ly += (py - ly) * (1 - Math.exp(-dt * 18));
 };

 // Running: only on screen, in a visible tab, and not under reduced motion.
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 let raf = 0, last = 0, visible = false, mounted = false;
 const frame = (now: number) => {
  raf = 0;
  if (!visible || document.hidden || reduced.matches) { last = 0; sync(); return; }
  const dt = last ? Math.min(.05, (now - last) / 1000) : 0;
  last = now;
  step(dt);
  draw();
  raf = requestAnimationFrame(frame);
 };
 const sync = () => {
  if (!mounted) {
   if (!size()) return;
   art.append(canvas); mounted = true;
   art.dataset.drawn = '';
  }
  if (reduced.matches || options.still) {
   if (raf) cancelAnimationFrame(raf);
   raf = 0; last = 0; phase = 'whole'; since = 99; gap = TIGHT; lean[0] = lean[1] = 0; yaw = TURN; pitch = REST; lens = 0; clock = 0;
   draw(); art.dataset.state = 'still';
   return;
  }
  const on = visible && !document.hidden;
  art.dataset.state = on ? 'running' : 'paused';
  if (on && !raf) raf = requestAnimationFrame(frame);
 };

 // The reader's hand. A fine pointer lights the squares and leans the block; a drag turns it; a press that
 // barely moves is a click, which sends the pieces out or brings them in.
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
   flashAt = clock; fx = x; fy = y;
   if (phase === 'whole' || phase === 'apart') forced = true;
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

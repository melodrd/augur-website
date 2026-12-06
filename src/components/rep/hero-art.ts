/** The hero's picture (RepHero.astro), drawn as the homepage hero and the Products hero are (owner, 4 December 2026:
 * "I'd like for the REP page animation to follow a similar design choice of the homepage and products"): things
 * screened into squares on a fixed grid, each square as large and as bright as the light on that part, on Navy, with
 * the covers' faint light behind. No sheen, edge glow or soft shadow: depth comes only from the size of the squares.
 * It keeps the story of the picture it replaced, which is the lead's sentence ("Anyone who answers a question on
 * Augur Lituus will put $REP behind the answer: back the truth and it comes back with a reward, back a lie and it is
 * gone"), with the whitepaper's amounts (rep.ts), one cube to 3 $REP. It has no words or numbers: the truth is Green
 * and the lie is the soft red of a loss, the pair the part under the hero uses for "−15 $REP for lying" and "+12 $REP
 * for telling the truth" (owner, of a first build with "Yes", "No" and the amounts on the floor: "just remove the
 * texts and polish a little bit or find a better way of representing truth and lie").
 *   Staked. Five cubes drop in, one after another, into a row on the right that runs back over the floor: 15 $REP
 *   behind one answer. Then ten drop in on the left, in two layers, since a challenge puts twice as much behind the
 *   other answer: 30 $REP. Both rows are Paper, since no one knows yet which answer is true.
 *   The verdict. After a pause, a square wave of light runs out from between the rows, and behind it the truth's
 *   cubes turn Green and the lie's red; each lights the floor round its foot in its own colour.
 *   Paid. Four of the lie's cubes cross over, one after another, each in an arc with a short streak behind it, and
 *   turn Green as they land on top of the truth's row. The fifth stays red and fades where it stands (four fifths to
 *   the truth, the rest burned), and the floor where the lie stood goes darker than the rest. The truth settles with
 *   a small bounce, holds, fades away from the top left across, and the answers are staked again.
 *   The light: one lamp, up and to the left. Each face of each cube is shaded by how squarely it meets that light;
 *   each cube has a dark core and its faces are drawn a little inside their edges, so the seams show as dark lines.
 * Every square is at least SPECK of a cell, and nothing switches on or off from one frame to the next: whatever comes
 * and goes, or changes colour, grows fainter or stronger, never smaller (owner, of the Products hero: "I still can see
 * the tiny squares and sometimes the blocks glitches with flashes!"). The view sways a little between two
 * three-quarter views.
 * Handling it is an extra, as on the other two heroes: under a fine pointer the squares near it grow and brighten
 * and the scene leans toward it; dragging turns it; a click or a tap once the truth has settled sends the four
 * cubes back to the lie and the colours with them, and the verdict comes again.
 * It draws only while it is on screen and the tab is visible. Under reduced motion it draws one frame and stops: the
 * four across, Green, and the fifth still red where the lie stood; without JavaScript and in print the page shows a
 * still of the same frame (RepHero.astro). */

type Vec = [number, number, number];
type Side = 'truth' | 'lie';
interface Cube { side: Side; at: Vec; tone: number; start: number; to?: Vec; n?: number; burned?: boolean }
/** How many cubes stand behind each answer, and how many of the lie's cross to the truth; the rest are burned. */
export interface Scene { truth: number; lie: number; won: number }

const PAPER: Vec = [245, 245, 248], GREEN: Vec = [42, 231, 168], RED: Vec = [242, 137, 143];
// Three tones, as a share of full light, so that neighbouring cubes read apart: Mist, Paper and the dark one.
const TONES = [.78, 1, .6];
// Lengths in cube edges: the pitch of a row (fused); how far each row stands from the middle; how far above its place
// a cube sets off; how high a crossing cube arcs. size() makes the cubes as large as lets every cube, in its places
// before and after crossing, fill FILL of the picture's side, and sets them in the middle.
// On a narrow picture the rows stand closer and fill more of it, on finer cells, so that each cube keeps about eight
// cells to its edge and its seams read (on 5px cells of a 327px picture a cube had six and a half, and its seams
// broke into stripes).
const FILL = .8, ROW = 1.95, NARROW = { below: 420, fill: .84, row: 1.75, cell: 4.5 }, TIGHT = 1.07, FROM = 3.4, ARC = 1.7;
// How far the floor reaches from the middle of the scene, as a share of the picture's side.
const FLOOR = .64;
const SPECK = .4;
// The view: how far the eye stands, as a share of the picture's side (so the picture is the same at any size), and
// the resting tilt and turn, swaying SWAY degrees either side once every SWING seconds.
const DISTANCE = 2.6, REST = -24, TURN = -30, SWAY = 4, SWING = 22, RAD = Math.PI / 180;
const LAMP: Vec = (() => { const v: Vec = [-.39, -.74, .55], n = Math.hypot(...v); return [v[0] / n, v[1] / n, v[2] / n]; })();
const INSET = .075;
// Seconds: nothing in the frame; between one cube setting off and the next, and a cube's way down; both stakes
// standing before the verdict; a colour sweeping over a cube as the wave passes, and the verdict held before the
// payout; between one crossing cube and the next, and a crossing; the fifth cube fading; the truth held; fading
// away; the four going back after a click.
const T = { empty: .5, stagger: .12, drop: .7, wait: 1.6, sweep: .3, beat: .5, gap: .24, cross: .9, burn: .8, hold: 4.4, fade: 1.2, back: .7 };
const WAVE = .55;
const FACES: { n: Vec; c: Vec[] }[] = [
 { n: [0, -1, 0], c: [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]] },
 { n: [0, 1, 0], c: [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]] },
 { n: [0, 0, 1], c: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]] },
 { n: [0, 0, -1], c: [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]] },
 { n: [1, 0, 0], c: [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]] },
 { n: [-1, 0, 0], c: [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]] },
];
const CORNERS: Vec[] = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const pulse = (x: number, w: number) => Math.exp(-(x / w) * (x / w));
const arrive = (x: number) => 1 - Math.pow(1 - clamp(x), 4);
const glide = (x: number) => { const t = clamp(x); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

type Phase = 'empty' | 'stake' | 'wait' | 'verdict' | 'pay' | 'whole' | 'fade' | 'back';

export function startRepHeroArt(art: HTMLElement, scene: Scene, options: { still?: boolean; from?: 'still' } = {}): (() => void) | undefined {
 const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
 const buffer = document.createElement('canvas'), bctx = buffer.getContext('2d', { willReadFrequently: true });
 if (!ctx || !bctx) return;
 canvas.setAttribute('aria-hidden', 'true');
 canvas.className = 'rh-canvas';

 // The cubes. Each row runs back over the floor, five long; the lie's in one layer, the truth's in two. A cube's
 // place: x across, y up (negative), z toward the reader, in cube edges.
 // How far each row stands from the middle, which size() sets: the cubes keep only its sign.
 let ROW_X = ROW;
 const z = (j: number) => (2 - j) * TIGHT, y = (layer: number) => -(layer + .5) * TIGHT;
 const cubes: Cube[] = [];
 const lieCount = scene.lie, truthCount = scene.truth, won = scene.won;
 for (let j = 0; j < lieCount; j++) {
  const cube: Cube = { side: 'lie', at: [ROW_X, y(0), z(j % 5)], tone: (j + 1) % 3, start: .35 + j * T.stagger };
  // The front ones cross to the truth's top layer, in the same place along the row; the last is burned.
  if (j < won) { cube.to = [-ROW_X, y(Math.ceil(truthCount / 5)), z(j % 5)]; cube.n = j; } else cube.burned = true;
  cubes.push(cube);
 }
 const truthFrom = .35 + lieCount * T.stagger + T.drop + .55;
 for (let k = 0; k < truthCount; k++) cubes.push({ side: 'truth', at: [-ROW_X, y(Math.floor(k / 5)), z(k % 5)], tone: (k + Math.floor(k / 5)) % 3, start: truthFrom + k * T.stagger * .8 });
 const STAKED = Math.max(...cubes.map(cube => cube.start)) + T.drop;
 // The payout: the last crossing cube lands, the fifth fades, and the truth settles.
 const LANDED = (won - 1) * T.gap + T.cross, burnAt = LANDED + .25, PAID = burnAt + T.burn + .1;
 const BACK = (won - 1) * .08 + T.back;

 let W = 0, P = 6, cols = 0, rows = 0, dpr = 1, side = 0, FOCAL = 1500, offX = 0, offY = 0;
 let streaks = new Float32Array(0), streakTint = new Float32Array(0);
 let glow: CanvasGradient | null = null;
 let cb = 1, sb = 0, ca = 1, sa = 0;
 const view = (tilt: number, around: number) => { ca = Math.cos(tilt * RAD); sa = Math.sin(tilt * RAD); cb = Math.cos(around * RAD); sb = Math.sin(around * RAD); };
 const turn = (p: Vec): Vec => {
  const x = p[0] * cb + p[2] * sb, z1 = -p[0] * sb + p[2] * cb;
  return [x, p[1] * ca - z1 * sa, p[1] * sa + z1 * ca];
 };
 // Into the picture: turned, then moved so that the cubes sit in the middle (size()).
 const place = (p: Vec): Vec => { const q = turn([p[0] * side, p[1] * side, p[2] * side]); q[0] += offX * side; q[1] += offY * side; return q; };
 const project = (p: Vec): [number, number] => { const k = FOCAL / (FOCAL - p[2]); return [W / 2 + p[0] * k, W / 2 + p[1] * k]; };
 const corner = (middle: Vec, c: Vec, s: number): Vec => { const p = turn([c[0] * s, c[1] * s, c[2] * s]); return [middle[0] + p[0], middle[1] + p[1], middle[2] + p[2]]; };

 // Where the cubes reach on the picture at rest, every one in each of its places: left, right, top, bottom.
 const extent = () => {
  view(REST, TURN);
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const cube of cubes) for (const at of cube.to ? [cube.at, cube.to] : [cube.at]) {
   const middle = place(at);
   for (const c of CORNERS) {
    const [x, yy] = project(corner(middle, c, side / 2));
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, yy); y1 = Math.max(y1, yy);
   }
  }
  return [x0, x1, y0, y1] as const;
 };
 const size = () => {
  const w = art.clientWidth;
  if (!w) return false;
  dpr = Math.min(2, window.devicePixelRatio || 1);
  const narrow = w < NARROW.below;
  W = w; ROW_X = narrow ? NARROW.row : ROW; FOCAL = DISTANCE * W;
  for (const cube of cubes) {
   cube.at[0] = Math.sign(cube.at[0]) * ROW_X;
   if (cube.to) cube.to[0] = Math.sign(cube.to[0]) * ROW_X;
  }
  // Fitted in a few passes, since the perspective changes a little with the size and the place.
  side = W * .1; offX = 0; offY = 0;
  for (let pass = 0; pass < 4; pass++) {
   const [x0, x1, y0, y1] = extent();
   side *= (narrow ? NARROW.fill : FILL) * W / Math.max(x1 - x0, y1 - y0);
   const [a0, a1, b0, b1] = extent();
   offX += (W / 2 - (a0 + a1) / 2) / side; offY += (W / 2 - (b0 + b1) / 2) / side;
  }
  P = narrow ? NARROW.cell : W >= 500 ? 6 : 5.5;
  cols = Math.ceil(W / P); rows = cols;
  buffer.width = cols; buffer.height = rows;
  streaks = new Float32Array(cols * rows); streakTint = new Float32Array(cols * rows);
  const pw = Math.round(W * dpr);
  if (canvas.width !== pw) { canvas.width = pw; canvas.height = pw; }
  glow = ctx.createRadialGradient(pw / 2, pw * .48, 0, pw / 2, pw * .48, pw * .5);
  [[0, .2], [.35, .13], [.65, .05], [1, 0]].forEach(([at, a]) => glow!.addColorStop(at!, `rgba(52,60,140,${a})`));
  return true;
 };

 // `from: 'still'` starts the loop on the frame the page's still shows (just after the payout, the fifth cube still
 // red), so the canvas takes over from the still without a jump; it then fades the fifth, holds and plays again.
 const fromStill = options.from === 'still';
 let phase: Phase = fromStill ? 'pay' : 'empty', since = fromStill ? burnAt : .2, clock = 0, forced = false;
 let yaw = TURN, pitch = REST, spin = 0, held = false, over = false;
 const lean = [0, 0], aim = [0, 0];
 let lens = 0, lx = 0, ly = 0, px = 0, py = 0, waveAt = -9, wx = 0, wy = 0, power = 0;
 // When the verdict's wave reaches each cube, from the start of the verdict, and how long the verdict lasts.
 const reached = new Map<Cube, number>();
 let judged = 1;
 const go = (next: Phase) => { phase = next; since = 0; };
 const wave = (x: number, y: number, strength: number) => { waveAt = clock; wx = x; wy = y; power = strength; };

 // How far a crossing cube is on its way over, while the lie's cubes are paid out.
 const crossed = (cube: Cube) => glide((since - cube.n! * T.gap) / T.cross);
 // Where a cube is now, in cube edges; how much of it shows; how far it is on a way down or across (1 when it is
 // still); and how far over to the truth it is (0 at home).
 const state = (cube: Cube): { p: Vec; shown: number; k: number; e: number } | null => {
  if (phase === 'empty') return null;
  if (phase === 'stake') {
   const u = (since - cube.start) / T.drop;
   if (u < 0) return null;
   const k = arrive(u);
   return { p: [cube.at[0], cube.at[1] - FROM * (1 - k), cube.at[2]], shown: smooth((since - cube.start) / .3), k, e: 0 };
  }
  const home = { p: cube.at, shown: 1, k: 1, e: 0 };
  if (cube.burned) {
   if (phase === 'pay') return { ...home, shown: 1 - smooth((since - burnAt) / T.burn) };
   if (phase === 'whole' || phase === 'fade') return null;
   if (phase === 'back') return { ...home, shown: smooth(since / T.back) };
   return home;
  }
  if (!cube.to) return home;
  // A crossing cube: an arc from its place to its place on the truth, and back after a click.
  let e = 0;
  if (phase === 'pay') e = crossed(cube);
  else if (phase === 'whole' || phase === 'fade') e = 1;
  else if (phase === 'back') e = 1 - glide((since - (won - 1 - cube.n!) * .08) / T.back);
  const p: Vec = [lerp(cube.at[0], cube.to[0], e), lerp(cube.at[1], cube.to[1], e) - ARC * Math.sin(Math.PI * e), cube.at[2]];
  return { p, shown: 1, k: e > 0 && e < 1 ? e : 1, e };
 };
 // A cube's colour: 1 Green, -1 red, 0 Paper. The verdict sweeps both rows behind its wave; a crossing cube turns
 // from red to Green over the last part of its way; after a click everything goes back to Paper.
 const tintOf = (cube: Cube) => {
  const sign = cube.side === 'truth' ? 1 : -1;
  if (phase === 'verdict') return sign * smooth((since - (reached.get(cube) ?? 0)) / T.sweep);
  if (phase === 'pay') return cube.to ? lerp(-1, 1, smooth((crossed(cube) - .6) / .4)) : sign;
  if (phase === 'whole' || phase === 'fade') return 1;
  if (phase === 'back') return cube.burned ? 0 : 1 - smooth(since / .3);
  return 0;
 };

 const judge = () => {
  const [cx, cy] = project(place([0, y(0), z(2)]));
  wave(cx, cy, .6);
  reached.clear();
  for (const cube of cubes) {
   const [x, yy] = project(place(cube.at));
   reached.set(cube, Math.max(Math.abs(x - cx), Math.abs(yy - cy)) / (WAVE * W) - .05);
  }
  judged = Math.max(...reached.values()) + T.sweep + T.beat;
 };
 const advance = (dt: number) => {
  since += dt; clock += dt;
  if (phase === 'empty' && since >= T.empty) go('stake');
  else if (phase === 'stake' && since >= STAKED) go('wait');
  else if (phase === 'wait' && since >= T.wait) { go('verdict'); judge(); }
  else if (phase === 'verdict' && since >= judged) go('pay');
  else if (phase === 'pay' && since >= PAID) go('whole');
  else if (phase === 'whole' && forced) go('back');
  else if (phase === 'whole' && since >= T.hold && !over && !held) go('fade');
  else if (phase === 'fade' && since >= T.fade) go('empty');
  // After a click the stakes have stood once already, so the pause before the verdict is shorter.
  else if (phase === 'back' && since >= BACK) { go('wait'); since = T.wait / 2; }
  forced = false;
 };

 // Where a cell's line of sight meets the floor: true, with [x, z] left in `hit`, or false. This runs for every empty
 // cell in every frame, so it allocates nothing: the eye, turned back into the scene, is worked out once a frame
 // (`eyeBack`, after the view is set), and the ray's direction in place, by the same sums as a turn back.
 const hit: [number, number] = [0, 0];
 let ox = 0, oy = 0, oz = 0;
 const eyeBack = () => { const v0 = -offX * side, v1 = -offY * side, v2 = FOCAL, yy = v1 * ca + v2 * sa, z1 = -v1 * sa + v2 * ca; ox = v0 * cb - z1 * sb; oy = yy; oz = v0 * sb + z1 * cb; };
 const floorAt = (sx: number, sy: number) => {
  const dx = sx - W / 2, dy = sy - W / 2, dz = -FOCAL;
  const yy = dy * ca + dz * sa, z1 = -dy * sa + dz * ca, d0 = dx * cb - z1 * sb, d2 = dx * sb + z1 * cb;
  if (Math.abs(yy) < 1e-6) return false;
  const t = -oy / yy;
  if (t <= 0) return false;
  hit[0] = ox + d0 * t; hit[1] = oz + d2 * t;
  return true;
 };
 const light = (x: number, yy: number) => {
  let L = lens > .01 ? lens * pulse(Math.hypot(x - lx, yy - ly), 84) : 0;
  const f = clock - waveAt;
  if (f < 1.2) L = Math.max(L, pulse(Math.max(Math.abs(x - wx), Math.abs(yy - wy)) - f * WAVE * W, W * .06) * (1 - f / 1.2) * power);
  return L;
 };

 // Squares batched by how strong they are and their colour, from red (0) through Paper (12) to Green (24).
 const batches = new Map<number, number[]>(), fills = new Map<number, string>();
 const square = (x: number, yy: number, s: number, a: number, tint: number) => {
  if (a < .02) return;
  s = Math.max(s, P * SPECK);
  const qa = Math.round(clamp(a) * 40), qt = Math.round(clamp(tint, -1, 1) * 12) + 12;
  if (!qa) return;
  const key = qa * 25 + qt;
  let list = batches.get(key); if (!list) batches.set(key, list = []);
  const X0 = Math.round((x - s / 2) * dpr), Y0 = Math.round((yy - s / 2) * dpr), X1 = Math.round((x + s / 2) * dpr), Y1 = Math.round((yy + s / 2) * dpr);
  list.push(X0, Y0, Math.max(1, X1 - X0), Math.max(1, Y1 - Y0));
 };

 const draw = () => {
  const settle = phase === 'whole' && since < 1.4 ? .1 * Math.exp(-since * 4.5) * Math.sin(since * 15) : 0;
  view(pitch + lean[1]!, yaw + lean[0]!);
  eyeBack();

  // 1. The cubes, drawn small into the buffer, a pixel a cell: red is light, green is the colour (Paper at the
  // middle, Green above it, red below), blue is how much shows (none for a cube's dark core), alpha is how much of
  // the cell they cover. On the way: how Green the truth is, how red the lie's cubes still at home are, and how much
  // of the lie's row is still there, for the floor.
  bctx.setTransform(1, 0, 0, 1, 0, 0);
  bctx.clearRect(0, 0, cols, rows);
  bctx.setTransform(1 / P, 0, 0, 1 / P, 0, 0);
  streaks.fill(0); streakTint.fill(0);
  let green = 0, red = 0, stay = 0;
  const placed: { middle: Vec; shown: number; tint: number; tone: number }[] = [];
  for (const cube of cubes) {
   const now = state(cube);
   if (!now || now.shown < .01) continue;
   const tint = tintOf(cube);
   if (cube.side === 'truth') green += Math.max(0, tint) / truthCount;
   else { const here = now.shown * (1 - now.e); stay += here / lieCount; red += here * Math.max(0, -tint) / lieCount; }
   const p: Vec = [now.p[0], now.p[1] - (cube.side === 'truth' || (cube.to && phase === 'whole') ? settle : 0), now.p[2]];
   const middle = place(p);
   placed.push({ middle, shown: now.shown, tint, tone: cube.tone });
   // The streak: a line of squares from where the cube was a moment ago to where it is now, in its colour.
   if (now.k < 1 && (phase === 'stake' || phase === 'pay' || phase === 'back')) {
    const before = (() => { since -= .14; const was = state(cube); since += .14; return was; })();
    if (before) {
     const [x0, y0] = project(place(before.p)), [x1, y1] = project(middle);
     const steps = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) / P), v = TONES[cube.tone]! * (1 - now.k * .5) * now.shown;
     for (let s = 0; s <= steps; s++) {
      const t = steps ? s / steps : 0, i = Math.floor(lerp(x0, x1, t) / P), j = Math.floor(lerp(y0, y1, t) / P), c = j * cols + i, sv = v * (.35 + .65 * t);
      if (i >= 0 && j >= 0 && i < cols && j < rows && sv > streaks[c]!) { streaks[c] = sv; streakTint[c] = tint; }
     }
    }
   }
  }
  // The lie's row goes dark once the verdict is in and its cubes have gone.
  const gone = phase === 'pay' || phase === 'whole' || phase === 'fade' || phase === 'back' ? 1 - stay : 0;
  placed.sort((a, b) => a.middle[2] - b.middle[2]);
  const h = side / 2, grow = TIGHT * .999;
  for (const { middle, shown, tint, tone: which } of placed) {
   const tone = lerp(TONES[which]!, 1, Math.abs(tint)), hue = Math.round((tint + 1) * 127.5);
   bctx.fillStyle = 'rgb(14,128,0)';
   for (const face of FACES) {
    bctx.beginPath();
    face.c.forEach((c, index) => { const [x, yy] = project(corner(middle, c, h * grow)); if (index) bctx.lineTo(x, yy); else bctx.moveTo(x, yy); });
    bctx.closePath(); bctx.fill();
   }
   for (const face of FACES) {
    const n = turn(face.n), at = corner(middle, face.n, h);
    if (n[0] * -at[0] + n[1] * -at[1] + n[2] * (FOCAL - at[2]) <= 0) continue;
    const lit = Math.max(0, n[0] * LAMP[0] + n[1] * LAMP[1] + n[2] * LAMP[2]);
    const lum = tone * (.52 + .48 * lit);
    bctx.fillStyle = `rgb(${Math.round(lum * 255)},${hue},${Math.round(shown * 255)})`;
    bctx.beginPath();
    face.c.forEach((c, index) => { const [x, yy] = project(corner(middle, [lerp(c[0], face.n[0], INSET), lerp(c[1], face.n[1], INSET), lerp(c[2], face.n[2], INSET)], h)); if (index) bctx.lineTo(x, yy); else bctx.moveTo(x, yy); });
    bctx.closePath(); bctx.fill();
   }
  }
  const data = bctx.getImageData(0, 0, cols, rows).data;

  // 2. The squares: one a cell, from the buffer, then the streaks, then the floor. Each row lights the floor round
  // its own foot, the truth in Green and the lie in red, more faintly; where the lie stood the floor goes darker as
  // its row goes.
  const reachFloor = FLOOR * W, tx = -ROW_X * side, ux = ROW_X * side, halfX = .55 * side, halfZ = 2.6 * TIGHT * side, foot = 1.3 * side;
  const near = (f: [number, number], at: number) => 1 - smooth(Math.max(Math.abs(f[0] - at) - halfX, Math.abs(f[1]) - halfZ, 0) / foot);
  const keepOf = (x: number, yy: number) => phase === 'fade' ? 1 - smooth((since - .35 - (.55 * x + .45 * yy) / W) / .45) : 1;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
   const x = (i + .5) * P, yy = (j + .5) * P, c = j * cols + i, o = c * 4, a = data[o + 3]! / 255, L = light(x, yy);
   if (a > .02) {
    const lum = data[o]! / 255, tint = data[o + 1]! / 127.5 - 1, shown = data[o + 2]! / 255;
    const weight = smooth((a - .05) / .55) * shown * shown * keepOf(x, yy);
    square(x, yy, Math.min(P * .86, P * (.32 + .52 * lum) + P * .22 * L * weight), Math.min(1, ((.16 + .84 * lum) + .3 * L) * weight), tint);
    continue;
   }
   if (streaks[c]! > .03) { square(x, yy, P * .46, .15 + .55 * streaks[c]!, streakTint[c]!); continue; }
   if (!floorAt(x, yy)) continue;
   const f = hit;
   const d = Math.max(Math.abs(f[0]), Math.abs(f[1]));
   if (d > reachFloor) continue;
   const keep = keepOf(x, yy), byLie = near(f, ux);
   const fade = Math.pow(1 - smooth(d / reachFloor), 1.6) * (1 - .6 * byLie * gone);
   const g = near(f, tx) * green * keep, r = byLie * red * keep * .6;
   const v = fade * .5 + (g + r) * .5;
   if (v + L < .02) continue;
   square(x, yy, P * (.4 + .16 * v) + P * .2 * L, .3 * v + .3 * (g + r) + .25 * L, (g - r) * 1.4);
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (glow) { ctx.fillStyle = glow; ctx.fillRect(0, 0, canvas.width, canvas.height); }
  for (const [key, list] of batches) {
   if (!list.length) continue;
   const qa = Math.floor(key / 25), qt = key % 25 - 12;
   let paint = fills.get(qt);
   if (!paint) { const to = qt < 0 ? RED : GREEN; fills.set(qt, paint = `rgb(${PAPER.map((v, n) => Math.round(lerp(v, to[n]!, Math.abs(qt) / 12))).join(',')})`); }
   ctx.globalAlpha = qa / 40; ctx.fillStyle = paint;
   ctx.beginPath();
   for (let n = 0; n < list.length; n += 4) ctx.rect(list[n]!, list[n + 1]!, list[n + 2]!, list[n + 3]!);
   ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Each batch keeps its array for the next frame, emptied, rather than a new one every frame.
  for (const list of batches.values()) list.length = 0;
 };

 const step = (dt: number) => {
  advance(dt);
  if (!held) {
   spin *= Math.exp(-dt * 1.4);
   yaw += spin * dt;
   const sway = TURN + SWAY * Math.sin(clock * Math.PI * 2 / SWING);
   yaw += (sway - yaw) * Math.min(1, dt * (Math.abs(spin) < 30 ? 1.6 : .2));
   pitch += (REST - pitch) * Math.min(1, dt * 2);
  }
  lean[0] = lean[0]! + (aim[0]! - lean[0]!) * Math.min(1, dt * 5);
  lean[1] = lean[1]! + (aim[1]! - lean[1]!) * Math.min(1, dt * 5);
  lens += ((over && !held ? 1 : 0) - lens) * (1 - Math.exp(-dt * 8));
  lx += (px - lx) * (1 - Math.exp(-dt * 18)); ly += (py - ly) * (1 - Math.exp(-dt * 18));
 };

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
  // The one frame: the four across, Green, and the fifth still red where the lie stood, just before it fades.
  if (reduced.matches || options.still) {
   if (raf) cancelAnimationFrame(raf);
   raf = 0; last = 0; phase = 'pay'; since = burnAt; lean[0] = lean[1] = 0; yaw = TURN; pitch = REST; lens = 0; clock = 0; waveAt = -9;
   draw(); art.dataset.state = 'still';
   return;
  }
  const on = visible && !document.hidden;
  art.dataset.state = on ? 'running' : 'paused';
  if (on && !raf) raf = requestAnimationFrame(frame);
 };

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
  const [x, yy] = local(event);
  if (held && event.pointerId === pointer) {
   const dx = event.clientX - lastX, dy = event.clientY - lastY, dt = Math.max(8, event.timeStamp - lastTime) / 1000;
   lastX = event.clientX; lastY = event.clientY; lastTime = event.timeStamp; travel += Math.abs(dx) + Math.abs(dy);
   if (travel > 6) {
    yaw = clamp(yaw + dx * .35, TURN - 50, TURN + 50);
    pitch = clamp(pitch - dy * .3, -60, -8);
    spin = clamp(dx * .35 / dt, -240, 240);
   }
  } else if (event.pointerType === 'mouse' && fine.matches) {
   over = true;
   aim[0] = (x / W - .5) * 16;
   aim[1] = (yy / W - .5) * 8;
  }
  px = x; py = yy;
 });
 const drop = (event: PointerEvent) => {
  if (!held || event.pointerId !== pointer) return;
  held = false;
  art.classList.remove('is-held');
  if (art.hasPointerCapture(pointer)) art.releasePointerCapture(pointer);
  if (travel <= 6 && event.type === 'pointerup') {
   const [x, yy] = local(event);
   wave(x, yy, .5);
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

/** The 404 page's picture (src/pages/404.astro): "404" set in Sora 600 and screened into Paper squares on a fixed
 * grid, as the homepage, Products and $REP heroes are drawn: each square as large and as bright as the light on that
 * part, on Navy, with the covers' faint light behind. It plays the title beside it: a soft square of light searches
 * the picture for the page, gliding from place to place and stopping to look. Where it falls, the digits' squares grow
 * and brighten and the empty grid round them shows faintly; away from it the digits stay dim but readable.
 * Every square is at least SPECK of a cell, and the empty grid only grows fainter or stronger, never smaller, so
 * nothing flickers as the light moves. Under a fine pointer the light follows the pointer; a tap sends it there.
 * It draws only while it is on screen and the tab is visible. Under reduced motion it draws one frame, the light
 * resting on the middle digit. The picture is hidden from assistive technology: the title says what it shows. */

const TEXT = '404';
const PAPER = 'rgb(245,245,248)';
// The digits take FILL of the picture's width, so they end on the page's right edge, and at most FILL_H of its
// height, set in the middle.
const FILL = 1, FILL_H = .6;
const SPECK = .4;
// The light: its reach as a share of the picture's width, how it falls off (a soft square: full inside INNER of the
// reach, gone at OUTER), and where its target may land, as shares of the picture.
const REACH = .2, INNER = .3, OUTER = 1.3, SPOTS = { x: [.12, .88], y: [.3, .7] };
// Seconds: a glide takes GLIDE plus PER_WIDTH for each picture width it crosses; a look lasts LOOK plus up to
// LOOK_MORE; the light comes up over ON when the picture first plays.
const T = { glide: 1.1, perWidth: 1.6, look: .9, lookMore: 1.3, on: 1.2 };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const glide = (x: number) => { const t = clamp(x); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

type Mode = 'look' | 'glide' | 'follow';

export function startNotFoundArt(art: HTMLElement, family: string): (() => void) | undefined {
 const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
 const buffer = document.createElement('canvas'), bctx = buffer.getContext('2d', { willReadFrequently: true });
 if (!ctx || !bctx) return;
 canvas.setAttribute('aria-hidden', 'true');
 canvas.className = 'nf-canvas';

 let W = 0, H = 0, P = 6, cols = 0, rows = 0, dpr = 1;
 let cover = new Float32Array(0);
 let glow: CanvasGradient | null = null;

 // The digits, drawn once a size into a buffer of one pixel a cell: how much of each cell they cover.
 const size = () => {
  const w = art.clientWidth, h = art.clientHeight;
  if (!w || !h) return false;
  W = w; H = h; dpr = Math.min(2, window.devicePixelRatio || 1);
  P = W >= 500 ? 6 : W >= 420 ? 5.5 : 5;
  cols = Math.ceil(W / P); rows = Math.ceil(H / P);
  buffer.width = cols; buffer.height = rows;
  const set = (px: number) => {
   bctx.font = `600 ${px}px ${family}`;
   if ('letterSpacing' in bctx) bctx.letterSpacing = `${-.02 * px}px`;
   const m = bctx.measureText(TEXT);
   return { left: m.actualBoundingBoxLeft, width: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, ascent: m.actualBoundingBoxAscent, height: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent };
  };
  const unit = set(100);
  const m = set(100 * Math.min(FILL * W / unit.width, FILL_H * H / unit.height) / P);
  bctx.clearRect(0, 0, cols, rows);
  bctx.textAlign = 'left'; bctx.textBaseline = 'alphabetic'; bctx.fillStyle = '#fff';
  bctx.fillText(TEXT, (cols - m.width) / 2 + m.left, (rows - m.height) / 2 + m.ascent);
  const data = bctx.getImageData(0, 0, cols, rows).data;
  cover = new Float32Array(cols * rows);
  for (let c = 0; c < cover.length; c++) cover[c] = data[c * 4 + 3]! / 255;
  const pw = Math.round(W * dpr), ph = Math.round(H * dpr);
  if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
  // Gone before the nearer edges, so the picture has no visible bounds.
  glow = ctx.createRadialGradient(pw / 2, ph / 2, 0, pw / 2, ph / 2, Math.min(pw, ph) * .5);
  [[0, .2], [.35, .13], [.65, .05], [1, 0]].forEach(([at, a]) => glow!.addColorStop(at!, `rgba(52,60,140,${a})`));
  return true;
 };

 // The light: where it is, where a glide set off and is going, how far along it is, and how long a look has left.
 // `focus` is how bright it is: it comes up when the picture first plays, and dims a little while it moves.
 let mode: Mode = 'look', lx = 0, ly = 0, fromX = 0, fromY = 0, toX = 0, toY = 0, t = 0, span = 1, rest = .6;
 let focus = 0, power = 0, px = 0, py = 0, placed = false, linger = 0;
 const spot = (): [number, number] => {
  let x = 0, y = 0;
  for (let tries = 0; tries < 12; tries++) {
   x = lerp(SPOTS.x[0]!, SPOTS.x[1]!, Math.random()) * W; y = lerp(SPOTS.y[0]!, SPOTS.y[1]!, Math.random()) * H;
   if (Math.hypot(x - lx, y - ly) > .3 * W) break;
  }
  return [x, y];
 };
 const head = (x: number, y: number, extra = 0) => {
  fromX = lx; fromY = ly; toX = x; toY = y; t = 0;
  span = T.glide + T.perWidth * Math.hypot(x - lx, y - ly) / W + extra;
  mode = 'glide';
 };
 const advance = (dt: number) => {
  power = Math.min(1, power + dt / T.on);
  if (mode === 'follow') {
   const k = 1 - Math.exp(-dt * 7);
   lx += (px - lx) * k; ly += (py - ly) * k;
  } else if (mode === 'glide') {
   t += dt / span;
   const k = glide(t);
   lx = lerp(fromX, toX, k); ly = lerp(fromY, toY, k);
   if (t >= 1) { mode = 'look'; rest = T.look + Math.random() * T.lookMore + linger; linger = 0; }
  } else {
   rest -= dt;
   if (rest <= 0) head(...spot());
  }
  const moving = mode === 'glide' ? Math.sin(Math.PI * clamp(t)) : 0;
  focus += (1 - .22 * moving - focus) * Math.min(1, dt * 4);
 };

 const batches = new Map<number, number[]>();
 const square = (x: number, y: number, s: number, a: number) => {
  if (a < .02) return;
  const key = Math.round(clamp(a) * 40);
  let list = batches.get(key);
  if (!list) batches.set(key, list = []);
  list.push(x - s / 2, y - s / 2, s, s);
 };

 const draw = () => {
  if (!placed) { lx = .3 * W; ly = .5 * H; placed = true; }
  const R = REACH * W * (1.12 - .12 * focus), strength = focus * smooth(power);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
   const x = (i + .5) * P, y = (j + .5) * P, a = cover[j * cols + i]!;
   // A soft square of light, brighter up and to the left, as the other pictures' lamp is.
   const dx = Math.abs(x - lx) / R, dy = Math.abs(y - ly) / R;
   const S = strength * (1 - smooth((Math.pow(dx ** 4 + dy ** 4, .25) - INNER) / (OUTER - INNER)));
   const lamp = 1 - .3 * (.6 * x / W + .4 * y / H);
   // The empty grid fades out toward the picture's edges, so the light never ends on a straight line.
   const edge = smooth(Math.min(x, W - x) / (.14 * W)) * smooth(Math.min(y, H - y) / (.2 * H));
   const grid = .14 * S * lamp * edge;
   if (a > .04) {
    const k = clamp(.3 * lamp + .75 * S) * a;
    square(x, y, P * (SPECK + .46 * k), Math.max(grid, (.24 + .76 * k) * smooth(a / .5)));
   } else if (grid > .02) square(x, y, P * SPECK, grid);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (glow) { ctx.fillStyle = glow; ctx.fillRect(0, 0, canvas.width, canvas.height); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = PAPER;
  for (const [key, list] of batches) {
   if (!list.length) continue;
   ctx.globalAlpha = key / 40;
   ctx.beginPath();
   for (let n = 0; n < list.length; n += 4) ctx.rect(list[n]!, list[n + 1]!, list[n + 2]!, list[n + 3]!);
   ctx.fill();
   list.length = 0;
  }
  ctx.globalAlpha = 1;
 };

 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 // Steps on every frame, drawn at most 60 times a second, as the other pictures are.
 const FRAME = 1000 / 60;
 let raf = 0, last = 0, due = 0, visible = false, mounted = false;
 const frame = (now: number) => {
  raf = 0;
  if (!visible || document.hidden || reduced.matches) { last = 0; sync(); return; }
  const dt = last ? Math.min(.05, (now - last) / 1000) : 0;
  last = now;
  advance(dt);
  if (now >= due - 2) { draw(); due = (now - due > FRAME ? now : due) + FRAME; }
  raf = requestAnimationFrame(frame);
 };
 const sync = () => {
  if (!mounted) {
   if (!size()) return;
   art.append(canvas); mounted = true;
   draw(); art.dataset.drawn = '';
  }
  // The one frame: the light resting on the middle digit.
  if (reduced.matches) {
   if (raf) cancelAnimationFrame(raf);
   raf = 0; last = 0; mode = 'look'; lx = W / 2; ly = H / 2; focus = 1; power = 1;
   draw(); art.dataset.state = 'still';
   return;
  }
  const on = visible && !document.hidden;
  art.dataset.state = on ? 'running' : 'paused';
  if (on && !raf) raf = requestAnimationFrame(frame);
 };

 const fine = matchMedia('(hover: hover) and (pointer: fine)');
 const local = (event: MouseEvent): [number, number] => {
  const box = art.getBoundingClientRect();
  return [(event.clientX - box.left) * W / box.width, (event.clientY - box.top) * H / box.height];
 };
 art.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || !fine.matches || reduced.matches) return;
  [px, py] = local(event);
  mode = 'follow';
 });
 art.addEventListener('pointerleave', () => { if (mode === 'follow') { mode = 'look'; rest = T.look; } });
 // A tap sends the light to the place tapped, where it looks a little longer.
 art.addEventListener('click', event => {
  if (mode === 'follow' || reduced.matches) return;
  head(...local(event), -.4);
  linger = T.lookMore;
 });

 const io = new IntersectionObserver(entries => { visible = entries.some(entry => entry.isIntersecting); sync(); }, { threshold: .15 });
 io.observe(art);
 const ro = new ResizeObserver(() => { if (mounted && size()) draw(); });
 ro.observe(art);
 document.addEventListener('visibilitychange', sync);
 reduced.addEventListener('change', sync);
 // Sora may land after the first draw: set the digits again in it.
 document.fonts?.ready.then(() => { if (mounted && size()) draw(); });
 return () => { io.disconnect(); ro.disconnect(); if (raf) cancelAnimationFrame(raf); raf = 0; };
}

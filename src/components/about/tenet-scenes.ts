/**
 * The four scenes of "What 'no one' means" on the About page, one per tenet (the owner's picks from twenty
 * drawn alternatives, 24 November 2026). Each is one hand-set loop: tracks of keyframes, one per mark and
 * property, all on one period, played with the Web Animations API.
 *
 * The same code runs twice. At build it draws a scene as markup, with every mark where the loop begins, so
 * no JavaScript, reduced motion and print show a finished picture. In the browser it finds those marks again
 * and plays the loop from that same frame, so nothing jumps when the motion starts.
 *
 * One hand for all four: square marks on a 12-unit grid in a 240 x 150 window, outlined tiles for things,
 * hairlines for links, a dashed outline for an empty place, and Green only for the answer, with a soft glow.
 */
export type TenetKind = 'decentralized' | 'trustless' | 'permissionless' | 'censorship-resistant';

type Value = string | number;
export interface Mark { tag: string; attrs: Record<string, Value>; kids: Mark[]; n: number; style: Record<string, Value>; tracked: boolean }
interface Frame { t: number; v: Value; e: string }
interface Track { el: Mark; prop: string; base: Value; frames: Frame[] }
export type Point = readonly [number, number];

// One family of eases. OUT lands slowly, IN leaves quickly, IO carries from rest to rest, SOFT breathes,
// APP brakes into a stop.
export const OUT = 'cubic-bezier(.16,1,.3,1)', IO = 'cubic-bezier(.65,0,.35,1)', IN = 'cubic-bezier(.6,0,.85,.35)', SOFT = 'cubic-bezier(.45,0,.55,1)', APP = 'cubic-bezier(.5,0,.1,1)', LIN = 'linear';
const bezier = (x1: number, y1: number, x2: number, y2: number) => {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = (t: number) => ((ax * t + bx) * t + cx) * t, Y = (t: number) => ((ay * t + by) * t + cy) * t, dX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => { let t = x; for (let i = 0; i < 8; i++) { const d = dX(t); if (Math.abs(d) < 1e-6) break; t -= (X(t) - x) / d; } return Y(Math.min(1, Math.max(0, t))); };
};
const CURVE: Record<string, (x: number) => number> = { [OUT]: bezier(.16, 1, .3, 1), [IO]: bezier(.65, 0, .35, 1), [IN]: bezier(.6, 0, .85, .35), [SOFT]: bezier(.45, 0, .55, 1), [APP]: bezier(.5, 0, .1, 1), [LIN]: x => x };

export const px = (x: number, y: number) => `${+x.toFixed(2)}px ${+y.toFixed(2)}px`;
const NUMBER = /-?\d*\.?\d+/g;
/** A value part-way between two of the same shape: numbers, "12px 30px", "1 0". */
const mix = (a: Value, b: Value, u: number): Value => {
  if (typeof a === 'number' && typeof b === 'number') return +(a + (b - a) * u).toFixed(4);
  const to = String(b).match(NUMBER) ?? [];
  let i = 0;
  return String(a).replace(NUMBER, x => { const y = Number(to[i++] ?? x); return String(+(Number(x) + (y - Number(x)) * u).toFixed(3)); });
};

/** A drawn path as a line of points, so a mark can be carried along it without asking the browser. */
const trace = (d: string) => {
  const tokens = d.match(/[MLHVQ]|-?\d*\.?\d+/g) ?? [], points: Point[] = [];
  let x = 0, y = 0, i = 0;
  const next = () => Number(tokens[i++]);
  while (i < tokens.length) {
    const c = tokens[i++];
    if (c === 'M' || c === 'L') { x = next(); y = next(); points.push([x, y]); }
    else if (c === 'H') { x = next(); points.push([x, y]); }
    else if (c === 'V') { y = next(); points.push([x, y]); }
    else if (c === 'Q') { const cx = next(), cy = next(), ex = next(), ey = next(); for (let s = 1; s <= 16; s++) { const u = s / 16, v = 1 - u; points.push([v * v * x + 2 * v * u * cx + u * u * ex, v * v * y + 2 * v * u * cy + u * u * ey]); } x = ex; y = ey; }
  }
  const reach = [0];
  for (let p = 1; p < points.length; p++) reach.push(reach[p - 1]! + Math.hypot(points[p]![0] - points[p - 1]![0], points[p]![1] - points[p - 1]![1]));
  const total = reach[reach.length - 1]!;
  const at = (u: number): Point => {
    const goal = Math.min(1, Math.max(0, u)) * total;
    let p = 1; while (p < reach.length - 1 && reach[p]! < goal) p++;
    const span = reach[p]! - reach[p - 1]! || 1, part = (goal - reach[p - 1]!) / span, a = points[p - 1]!, b = points[p]!;
    return [a[0] + (b[0] - a[0]) * part, a[1] + (b[1] - a[1]) * part];
  };
  return { total, at };
};

/** The drawing and timing tools a scene is written with. */
function tools(kind: string, P: number) {
  let count = 0;
  const root: Mark = { tag: 'svg', attrs: {}, kids: [], n: 0, style: {}, tracked: false };
  const tracks: Track[] = [], index = new Map<Mark, Map<string, Track>>();
  const S = (tag: string, attrs: Record<string, Value> = {}, parent: Mark = root): Mark => { const mark: Mark = { tag, attrs, kids: [], n: ++count, style: {}, tracked: false }; parent.kids.push(mark); return mark; };
  const id = (name: string) => `tenet-${kind}-${name}`;
  const defs = S('defs');

  const track = (el: Mark, prop: string): Track => { const found = index.get(el)?.get(prop); if (!found) throw Error(`${kind}: no start value for ${prop}`); return found; };
  const last = (k: Track) => k.frames[k.frames.length - 1];
  const open = (k: Track, t: number, e: string) => {
    const l = last(k);
    if (!l) { k.frames.push({ t, v: k.base, e }); return; }
    if (t < l.t - 1e-6) throw Error(`${kind}: ${k.prop} goes back in time (${t.toFixed(2)} < ${l.t.toFixed(2)})`);
    if (t > l.t + 1e-6) k.frames.push({ t, v: l.v, e }); else l.e = e;
  };
  /** Where a mark is before anything moves it. */
  const set = (el: Mark, props: Record<string, Value>) => {
    el.tracked = true;
    for (const prop in props) {
      let of = index.get(el); if (!of) index.set(el, of = new Map());
      const known = of.get(prop);
      if (known) known.base = props[prop]!; else { const k: Track = { el, prop, base: props[prop]!, frames: [] }; of.set(prop, k); tracks.push(k); }
    }
  };
  /** A style a mark keeps and nothing moves. */
  const pin = (el: Mark, props: Record<string, Value>) => { Object.assign(el.style, props); };
  const to = (el: Mark, prop: string, t: number, d: number, v: Value, e = OUT) => { const k = track(el, prop); open(k, t, e); k.frames.push({ t: t + d, v, e: LIN }); };
  const jump = (el: Mark, prop: string, t: number, v: Value) => { const k = track(el, prop); open(k, t, LIN); k.frames.push({ t, v, e: LIN }); };
  /** Carries a mark along a drawn path, with the ease worked into the spacing of the points. */
  const along = (el: Mark, t: number, d: number, dpath: string, e = IO) => {
    const line = trace(dpath), steps = Math.max(8, Math.ceil(line.total / 3)), curve = CURVE[e]!;
    jump(el, 'translate', t, px(...line.at(0)));
    for (let i = 1; i <= steps; i++) to(el, 'translate', t + (i - 1) * d / steps, d / steps, px(...line.at(curve(i / steps))), LIN);
  };

  const rect = (x: number, y: number, w: number, h: number, cls: string, parent?: Mark) => S('rect', { x, y, width: w, height: h, class: cls }, parent);
  const box = (cx: number, cy: number, w: number, h: number, cls: string, parent?: Mark) => rect(cx - w / 2, cy - h / 2, w, h, cls, parent);
  /** A mark drawn about its own middle and put in place by `translate`, so it can travel. */
  const mover = (w: number, h: number, cls: string, x: number, y: number, parent?: Mark) => { const mark = rect(-w / 2, -h / 2, w, h, cls, parent); set(mark, { translate: px(x, y) }); return mark; };
  const path = (d: string, cls: string, parent?: Mark) => S('path', { d, class: cls }, parent);
  const group = (parent?: Mark) => S('g', {}, parent);
  const clip = (x: number, y: number, w: number, h: number, name: string) => { S('rect', { x, y, width: w, height: h }, S('clipPath', { id: id(name) }, defs)); return `url(#${id(name)})`; };
  /** Green light around a mark, resting dark. */
  const glow = (cx: number, cy: number, size: number, parent?: Mark) => { const mark = S('rect', { x: cx - size / 2, y: cy - size / 2, width: size, height: size, fill: `url(#${id('glow')})` }, parent); set(mark, { opacity: 0 }); return mark; };
  const ring = (cx: number, cy: number, w: number, h = w, parent?: Mark) => { const mark = box(cx, cy, w, h, 't-ring', parent); set(mark, { opacity: 0, scale: 1 }); return mark; };
  /** A square outline that opens out from a mark and is gone: "here, now". */
  const fire = (mark: Mark, t: number, grow = 2.2, d = .8) => { jump(mark, 'scale', t, 1); to(mark, 'scale', t, d, grow, OUT); jump(mark, 'opacity', t, .8); to(mark, 'opacity', t, d, 0, OUT); };
  /** A streak that runs the length of a path with its head leading, then drains away at the far end. */
  const streak = (d: string, cls: string, stops: [string, string], name: string, from: Point, upto: Point, length = .5) => {
    const paint = S('linearGradient', { id: id(name), gradientUnits: 'userSpaceOnUse', x1: from[0], y1: from[1], x2: upto[0], y2: upto[1] }, defs);
    S('stop', { offset: 0, class: stops[0] }, paint); S('stop', { offset: 1, class: stops[1] }, paint);
    const mark = S('path', { d, class: cls, pathLength: 1, stroke: `url(#${id(name)})`, 'stroke-dasharray': `${length} 3` });
    set(mark, { strokeDashoffset: length });
    const run = (t: number, travel: number, e = IO, drain = .26) => { jump(mark, 'strokeDashoffset', t, length); to(mark, 'strokeDashoffset', t, travel, length - 1, e); to(mark, 'strokeDashoffset', t + travel, drain, -1, IN); };
    return { mark, run };
  };

  // The window every scene shares: the dot grid, dimmed toward the edges, and the paint for the Green light.
  S('rect', { x: 5.25, y: 5.25, width: 1.5, height: 1.5, class: 't-dot' }, S('pattern', { id: id('dots'), x: -6, y: -6, width: 12, height: 12, patternUnits: 'userSpaceOnUse' }, defs));
  const veil = S('radialGradient', { id: id('veil'), cx: .5, cy: .5, r: .72 }, defs);
  S('stop', { offset: .35, class: 't-veil0' }, veil); S('stop', { offset: 1, class: 't-veil1' }, veil);
  const light = S('radialGradient', { id: id('glow') }, defs);
  S('stop', { offset: 0, class: 't-glow0' }, light); S('stop', { offset: .45, class: 't-glow1' }, light); S('stop', { offset: 1, class: 't-glow2' }, light);
  S('rect', { x: 6, y: 3, width: 228, height: 144, fill: `url(#${id('dots')})` });
  S('rect', { x: 0, y: 0, width: 240, height: 150, fill: `url(#${id('veil')})` });

  return { S, id, defs, root, tracks, set, pin, to, jump, along, rect, box, mover, path, group, clip, glow, ring, fire, streak };
}
export type Tools = ReturnType<typeof tools>;
/** A scene: how long its loop is, the moment of the loop it opens on, and how it is drawn and timed. */
export interface Scene { P: number; start?: number; build: (k: Tools) => void }
const rising = (a: number, b: number) => a - b;
/** The same "chance" every time, so the build and the browser draw the same scene. */
export const chance = (seed: number) => { const v = Math.sin(seed * 12.9898) * 43758.5453; return v - Math.floor(v); };

// `start` is the moment of the loop a scene opens on, and so the picture shown when nothing moves.
const SCENES: Record<TenetKind, Scene> = {
  // No one is in charge. Twelve equal squares in a mesh with nothing at its middle. Three lights go round
  // them all on one fixed route, a third of the way apart, one moving at a time: each square holds a light
  // in its turn and hands it on.
  decentralized: { P: 14.4, build({ set, to, jump, box, mover, path, glow, ring, fire, streak }) {
    const N: Point[] = [[30, 30], [86, 20], [146, 32], [206, 24], [52, 78], [104, 64], [162, 86], [214, 78], [28, 124], [88, 128], [148, 122], [204, 130]];
    const tour = [0, 1, 2, 3, 7, 11, 10, 6, 5, 9, 8, 4], more: Point[] = [[1, 5], [2, 5], [2, 6], [3, 6], [6, 7], [4, 5], [4, 9], [9, 10], [5, 10]];
    const n = tour.length, step = 1.2, move = .44, starts = [0, 4, 8];
    const seg = (a: number, b: number) => `M${N[a]![0]} ${N[a]![1]}L${N[b]![0]} ${N[b]![1]}`;
    const legs = tour.map((a, i) => [a, tour[(i + 1) % n]!] as const);
    [...legs, ...more].forEach(([a, b]) => path(seg(a, b), 't-link'));
    const edges = legs.map(([a, b], i) => { const after = path(seg(a, b), 't-after'); set(after, { opacity: 0 }); return { b, after, comet: streak(seg(a, b), 't-comet', ['t-stop0', 't-stop1'], `leg${i}`, N[a]!, N[b]!) }; });
    const nodes = N.map(([x, y]) => { const halo = glow(x, y, 56), rg = ring(x, y, 14); box(x, y, 14, 14, 't-node'); const lit = box(x, y, 14, 14, 't-lit'); set(lit, { opacity: 0, scale: .6 }); return { halo, rg, lit }; });
    const heads = starts.map(s => { const head = mover(6, 6, 't-lit', ...N[tour[s]!]!); set(head, { opacity: 0 }); return head; });
    const runs: number[][] = edges.map(() => []), arrivals: number[][] = N.map(() => []);
    starts.forEach((s, j) => { for (let i = 0; i < n; i++) {
      const T = i * step + j * step / 3, e = (s + i) % n, head = heads[j]!;
      to(head, 'opacity', T, .06, 1, LIN); to(head, 'translate', T, move, px(...N[edges[e]!.b]!), IO); to(head, 'opacity', T + move - .08, .1, 0, LIN);
      runs[e]!.push(T); arrivals[edges[e]!.b]!.push(T + move - .08);
    } });
    runs.forEach((list, e) => list.sort(rising).forEach(T => { const { comet, after } = edges[e]!; comet.run(T, move); jump(after, 'opacity', T + .25, .55); to(after, 'opacity', T + .25, 1.3, 0, SOFT); }));
    arrivals.forEach((list, i) => list.sort(rising).forEach(A => {
      const { lit, halo, rg } = nodes[i]!, D = A + step - move + .13;
      to(lit, 'opacity', A, .12, 1, LIN); jump(lit, 'scale', A, .6); to(lit, 'scale', A, .4, 1, OUT);
      to(halo, 'opacity', A, .18, 1, LIN); to(halo, 'opacity', A + .18, .5, .6, SOFT); fire(rg, A + .04, 2.3, .8);
      to(lit, 'opacity', D, .55, 0, SOFT); to(halo, 'opacity', D, .6, 0, SOFT);
    }));
  } },

  // No one has to be trusted. A middleman stands in the line between the one who asks and the answer, and
  // holds the question. Then it cracks and falls apart, the question goes through, and the answer comes
  // straight back along a line with nothing in it. Whenever another is lowered in, the same thing happens.
  // The loop opens on the break, so that is the picture shown when nothing moves.
  trustless: { P: 9, start: 2.62, build({ S, id, set, to, jump, rect, box, mover, path, group, glow, ring, fire, streak }) {
    const y = 84, mid = 120;
    path(`M47 ${y}H193`, 't-link');
    const direct = path(`M47 ${y}H193`, 't-after'); set(direct, { opacity: 0 });
    const gone = box(mid, y, 40, 40, 't-ghost'); set(gone, { opacity: 0 });
    const askIn = streak(`M47 ${y}H94`, 't-comet', ['t-pale0', 't-pale1'], 'ask-in', [47, y], [94, y], .6);
    const askOn = streak(`M94 ${y}H193`, 't-comet', ['t-pale0', 't-pale1'], 'ask-on', [94, y], [193, y], .4);
    const answer = streak(`M193 ${y}H47`, 't-comet', ['t-stop0', 't-stop1'], 'answer', [193, y], [47, y], .34);
    const haloA = glow(34, y, 64), asker = group(); set(asker, { scale: 1 }); box(34, y, 26, 26, 't-tile', asker); box(34, y, 10, 10, 't-inner', asker);
    const held = box(34, y, 10, 10, 't-lit'); set(held, { opacity: 0, scale: .5 }); const ringA = ring(34, y, 26);
    const haloB = glow(206, y, 64); set(haloB, { opacity: .6 }); box(206, y, 26, 26, 't-tile'); const core = box(206, y, 10, 10, 't-lit'); set(core, { scale: 1 }); const ringB = ring(206, y, 26);
    const askHead = mover(6, 6, 't-pale', 50, y); set(askHead, { opacity: 0 });
    const reply = group(); set(reply, { translate: px(190, y), opacity: 0 }); S('rect', { x: -18, y: -18, width: 36, height: 36, fill: `url(#${id('glow')})` }, reply); rect(-4, -4, 8, 8, 't-lit', reply);
    // The middleman: a tile with a figure on it, plugged into the line. Its two halves wait under it for the break.
    const left = group(), right = group();
    [left, right].forEach(half => set(half, { translate: px(mid, y), rotate: '0deg', opacity: 0 }));
    rect(-25, -4, 5, 8, 't-cap', left); S('path', { d: 'M-20 -20H0L-4 -8L3 -1L-3 7L2 20H-20Z', class: 't-tile' }, left); rect(-4, -13, 8, 8, 't-figure', left);
    rect(20, -4, 5, 8, 't-cap', right); S('path', { d: 'M0 -20H20V20H2L-3 7L3 -1L-4 -8Z', class: 't-tile' }, right); rect(-9, -2, 18, 11, 't-figure', right);
    const whole = group(); set(whole, { translate: px(mid, y), opacity: 1 });
    rect(-25, -4, 5, 8, 't-cap', whole); rect(20, -4, 5, 8, 't-cap', whole); rect(-20, -20, 40, 40, 't-tile', whole); rect(-4, -13, 8, 8, 't-figure', whole); rect(-9, -2, 18, 11, 't-figure', whole);
    const refuse = rect(-20, -20, 40, 40, 't-edge', whole); set(refuse, { opacity: 0 });
    const crack = S('path', { d: 'M0 -20L-4 -8L3 -1L-3 7L2 20', class: 't-crack', pathLength: 1 }, whole); set(crack, { strokeDashoffset: 1 });
    const shards = [[-24, -22], [20, -28], [-6, -34], [30, -10], [-32, -6], [12, -20]].map(([dx, dy]) => { const shard = mover(4, 4, 't-shard', mid, y); set(shard, { opacity: 0, rotate: '0deg' }); return { shard, dx: dx!, dy: dy! }; });
    // The question goes out, and the middleman holds it.
    to(asker, 'scale', .2, .12, .92, IO); to(asker, 'scale', .32, .35, 1, OUT);
    jump(askHead, 'opacity', .3, 1); to(askHead, 'translate', .3, .7, px(90, y), IO); askIn.run(.3, .7);
    [1, 1.42].forEach(t => { to(refuse, 'opacity', t, .1, 1, LIN); to(refuse, 'opacity', t + .1, .26, 0, SOFT); to(askHead, 'translate', t, .1, px(92, y), IO); to(askHead, 'translate', t + .1, .22, px(90, y), SOFT); });
    // It cracks, and falls apart.
    to(crack, 'strokeDashoffset', 1.85, .28, 0, IO);
    [-1.5, 1.5, -1, 0].forEach((dx, i) => to(whole, 'translate', 1.92 + i * .06, .06, px(mid + dx, y), SOFT));
    const broke = 2.2;
    jump(whole, 'opacity', broke, 0); [left, right].forEach(half => jump(half, 'opacity', broke, 1));
    to(left, 'translate', broke, .42, px(mid - 11, y + 5), OUT); to(left, 'translate', broke + .42, .75, px(mid - 27, 178), IN);
    to(left, 'rotate', broke, .42, '-13deg', OUT); to(left, 'rotate', broke + .42, .75, '-82deg', IN);
    to(right, 'translate', broke, .42, px(mid + 12, y + 3), OUT); to(right, 'translate', broke + .42, .8, px(mid + 31, 180), IN);
    to(right, 'rotate', broke, .42, '15deg', OUT); to(right, 'rotate', broke + .42, .8, '96deg', IN);
    shards.forEach(({ shard, dx, dy }, i) => {
      jump(shard, 'opacity', broke, 1); to(shard, 'translate', broke, .45, px(mid + dx, y + dy), OUT); to(shard, 'translate', broke + .45, .5, px(mid + dx * 1.3, y + dy + 36), IN);
      to(shard, 'rotate', broke, .95, `${i % 2 ? 210 : -210}deg`, LIN); to(shard, 'opacity', broke + .55, .4, 0, LIN);
      jump(shard, 'translate', broke + 1.1, px(mid, y)); jump(shard, 'rotate', broke + 1.1, '0deg');
    });
    [left, right].forEach(half => { jump(half, 'opacity', broke + 1.3, 0); jump(half, 'translate', broke + 1.4, px(mid, y)); jump(half, 'rotate', broke + 1.4, '0deg'); });
    to(gone, 'opacity', broke + .3, .5, 1, SOFT);
    // The question goes through, and the answer comes straight back.
    to(askHead, 'translate', broke + .15, .75, px(190, y), IO); askOn.run(broke + .15, .75); to(askHead, 'opacity', broke + .82, .08, 0, LIN); jump(askHead, 'translate', broke + 1.2, px(50, y));
    const reach = broke + .9, back = reach + .45, got = back + .98;
    to(core, 'scale', reach, .14, 1.5, OUT); to(core, 'scale', reach + .14, .4, 1, SOFT); to(haloB, 'opacity', reach, .14, 1, LIN); to(haloB, 'opacity', reach + .14, .5, .6, SOFT); fire(ringB, reach, 1.9, .8);
    jump(reply, 'opacity', back, 1); to(reply, 'translate', back, 1, px(50, y), IO); to(reply, 'opacity', back + .92, .08, 0, LIN); jump(reply, 'translate', back + 1.3, px(190, y)); answer.run(back, 1);
    to(direct, 'opacity', back + .2, .4, .55, LIN); to(direct, 'opacity', back + 1.6, 1.4, 0, SOFT);
    to(held, 'opacity', got, .12, 1, LIN); jump(held, 'scale', got, .5); to(held, 'scale', got, .4, 1, OUT);
    to(haloA, 'opacity', got, .15, 1, LIN); to(haloA, 'opacity', got + .15, .6, .6, SOFT); fire(ringA, got + .02, 1.9, .8);
    // The asker holds the answer for a while. Then another middleman is lowered into the line.
    to(held, 'opacity', 6.3, .6, 0, SOFT); to(haloA, 'opacity', 6.3, .6, 0, SOFT);
    jump(crack, 'strokeDashoffset', 6.6, 1); jump(whole, 'translate', 6.6, px(mid, -34)); jump(whole, 'opacity', 6.6, 1); to(whole, 'translate', 6.7, .85, px(mid, y), OUT);
    to(gone, 'opacity', 6.9, .4, 0, SOFT);
  } },

  // No one needs permission. A room with a doorway and no door. Newcomers walk straight in down the aisle,
  // turn into a free place and have their say; after a while each walks out the far side and the place is
  // free again. Everyone moves the same way, so no two ever meet in the aisle.
  permissionless: { P: 8.4, build({ S, set, pin, to, jump, along, rect, box, path, group, glow, ring, fire, streak }) {
    const x1 = 84, x2 = 208, top = 11, bottom = 139, aisle = 75, beat = 1.4;
    rect(x1, top, x2 - x1, bottom - top, 't-floor');
    path(`M6 ${aisle}H76M216 ${aisle}H236`, 't-way');
    path(`M${x1} 57V${top}H${x2}V57M${x2} 93V${bottom}H${x1}V93`, 't-wall');
    path(`M${x1 - 6} 57H${x1 + 6}M${x1 - 6} 93H${x1 + 6}M${x2 - 6} 57H${x2 + 6}M${x2 - 6} 93H${x2 + 6}`, 't-wall');
    const welcome = path(`M${x1} 58V66M${x1} 84V92`, 't-flash'); set(welcome, { opacity: 0 });
    // Who comes in, and the place each takes: outlined, solid, grey, and one in Green.
    const people: [number, number, string][] = [[146, 40, 'frame'], [112, 110, 'solid'], [180, 40, 'mist'], [112, 40, 'lit'], [180, 110, 'frame'], [146, 110, 'solid']];
    const places = people.map(([x, y]) => { const place = box(x, y, 16, 16, 't-ghost'); set(place, { opacity: 1 }); return place; });
    const routes = people.map(([x, y, look], i) => {
      const turn = y < aisle ? aisle - 14 : aisle + 14, way = `M-14 ${aisle}H${x - 14}Q${x} ${aisle} ${x} ${turn}V${y}`;
      return { turn, way, tail: streak(way, 't-trail', look === 'lit' ? ['t-stop0', 't-stop1'] : ['t-pale0', 't-pale1'], `way${i}`, [x1 - 30, aisle], [x, y], .16) };
    });
    people.forEach(([x, y, look], i) => {
      // The half second is so that the loop opens on someone walking in, not on a mark half-way through a change.
      const T = i * beat + .5, { turn, way, tail } = routes[i]!, place = places[i]!, lit = look === 'lit';
      const walker = group(); set(walker, { translate: px(-14, aisle) });
      const halo = lit ? glow(0, 0, 54, walker) : null, rg = lit ? ring(0, 0, 16, 16, walker) : null;
      if (halo) set(halo, { opacity: .6 });
      const body = group(walker); set(body, { scale: 1 });
      box(0, 0, 16, 16, look === 'solid' ? 't-ink' : look === 'mist' ? 't-mist' : lit ? 't-lit' : 't-hollow', body);
      along(walker, T, 1.45, way, APP); tail.run(T, 1.45, APP, .16);
      to(place, 'opacity', T + 1, .35, 0, LIN);
      to(body, 'scale', T + 1.42, .1, 1.12, OUT); to(body, 'scale', T + 1.52, .4, 1, SOFT);
      if (rg) fire(rg, T + 1.45, 2.2, .8);
      // Once it has a place it speaks: a Green speech mark opens from its corner and closes again.
      const says = group(); set(says, { scale: 0 }); pin(says, { transformOrigin: '15% 100%' });
      S('path', { d: `M${x + 5} ${y - 22}h14v10h-9l-3 3v-3h-2z`, class: 't-say' }, says);
      [0, 1, 2].forEach(dot => rect(x + 8 + dot * 3.4, y - 18, 1.8, 1.8, 't-saydot', says));
      to(says, 'scale', T + 1.75, .32, 1, OUT); to(says, 'scale', T + 3.15, .22, 0, IN);
      along(walker, T + 5, 1.5, `M${x} ${y}V${turn}Q${x} ${aisle} ${x + 14} ${aisle}H256`, IO);
      to(place, 'opacity', T + 5.3, .4, 1, LIN);
      jump(walker, 'translate', T + 6.6, px(-14, aisle));
    });
    people.forEach((_, i) => { const t = i * beat + .9; to(welcome, 'opacity', t, .1, 1, LIN); to(welcome, 'opacity', t + .1, .55, 0, SOFT); });
  } },

  // No one can stop it. The answer keeps going and barriers keep coming: a wall of bricks, a striped bar,
  // a slab. It goes straight through each one, which flies apart, and it never slows. The loop opens just
  // after a wall has been hit.
  'censorship-resistant': { P: 4, start: 2.14, build({ S, id, defs, set, to, jump, rect, box, mover, path, group, glow, ring, fire, streak }) {
    const P = 4, speed = 84, x0 = 92, y0 = 107, front = x0 + 12, ground = 120;
    S('rect', { width: 2, height: 5, class: 't-hatch' }, S('pattern', { id: id('hatch'), width: 5, height: 5, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs));
    // Far posts drift by slowly, the floor quickly: that is all the speed there is.
    const far = group(); set(far, { translate: '0px 0px' }); for (let x = 20; x <= 412; x += 56) path(`M${x} 26V${ground - 1}`, 't-far', far); to(far, 'translate', 0, P, px(-168, 0), LIN);
    path(`M0 ${ground}H240`, 't-line'); const ticks = path(`M0 ${ground + 7}H240`, 't-ticks'); set(ticks, { strokeDashoffset: 0 }); to(ticks, 'strokeDashoffset', 0, P, 336, LIN);
    // What the answer leaves behind it.
    const wind = [[100, 62], [113, 48]].map(([wy, len], i) => streak(`M${x0 - 16} ${wy}H${x0 - 16 - len!}`, 't-wind', ['t-stop0', 't-stop1'], `wind${i}`, [x0 - 16, wy!], [x0 - 16 - len!, wy!], .5));
    for (let s = 0; s < 8; s++) wind.forEach((w, i) => w.run(s * .5 + i * .23, .36, LIN, .1));
    const echoes = [[-17, 18, .34], [-31, 13, .2], [-42, 8, .1]].map(([dx, size, dim]) => { const echo = box(x0 + dx!, y0, size!, size!, 't-lit'); set(echo, { opacity: dim!, translate: '0px 0px' }); return { echo, dim: dim! }; });
    echoes.forEach(({ echo, dim }, i) => { for (let s = 0; s < 8; s++) { const t = s * .5 + i * .09; jump(echo, 'translate', t, px(5, 0)); to(echo, 'translate', t, .5, px(-5, 0), LIN); to(echo, 'opacity', t, .15, dim * 1.5, SOFT); to(echo, 'opacity', t + .15, .35, dim * .5, SOFT); } });
    // Three kinds of barrier, each built of pieces that can fly apart.
    const kinds = [
      { cls: 't-brick', w: 9, h: 12, cols: [-4.75, 4.75], rows: 5, pitch: 12.5, striped: false },
      { cls: 't-gate', w: 10, h: 20, cols: [0], rows: 4, pitch: 20, striped: true },
      { cls: 't-slab', w: 14, h: 22, cols: [0], rows: 3, pitch: 22.5, striped: false },
    ];
    const walls = kinds.map(kind => {
      const wall = group(); set(wall, { translate: px(280, 0) });
      const pieces: { piece: Mark; cx: number; cy: number; row: number }[] = [];
      for (let row = 0; row < kind.rows; row++) for (const cx of kind.cols) {
        const cy = ground - 1 - kind.h / 2 - row * kind.pitch, piece = group(wall); set(piece, { translate: px(cx, cy), rotate: '0deg', scale: 1, opacity: 1 });
        rect(-kind.w / 2, -kind.h / 2, kind.w, kind.h, kind.cls, piece);
        if (kind.striped) S('rect', { x: -kind.w / 2, y: -kind.h / 2, width: kind.w, height: kind.h, fill: `url(#${id('hatch')})` }, piece);
        pieces.push({ piece, cx, cy, row });
      }
      return { wall, pieces, half: kind.cols[kind.cols.length - 1]! + kind.w / 2 };
    });
    // The answer.
    const halo = glow(x0, y0, 76); set(halo, { opacity: .6 }); const rg = ring(x0, y0, 24);
    const body = box(x0, y0, 24, 24, 't-lit'); set(body, { scale: '1 1' }); path(`M${x0 - 16} ${ground}H${x0 + 16}`, 't-shine');
    const sparks = [0, 1, 2, 3, 4, 5, 6].map(() => { const spark = mover(3, 3, 't-lit', front, y0); set(spark, { opacity: 0 }); return spark; });
    const hits = walls.map(({ wall, pieces, half }, i) => {
      const T = i * P / 3, hit = T + (280 - front - half) / speed;
      to(wall, 'translate', T, P, px(-56, 0), LIN); jump(wall, 'translate', T + P, px(280, 0));
      pieces.forEach(({ piece, cx, cy, row }, j) => {
        const a = chance(i * 37 + j * 11 + 1), b = chance(i * 17 + j * 29 + 2), c = chance(i * 7 + j * 13 + 3), low = cy > y0 - 18, t = hit + row * .028;
        // A piece the answer strikes is thrown ahead of it and up; one above is only knocked loose.
        to(piece, 'translate', t, .64, px(cx + (low ? 52 + 44 * a : 10 + 26 * a), cy + (low ? -(10 + 34 * b) : 8 * b - 14)), OUT);
        to(piece, 'rotate', t, .64, `${(c > .5 ? 1 : -1) * Math.round(90 + 170 * a)}deg`, OUT);
        to(piece, 'scale', t, .64, .7, LIN); to(piece, 'opacity', t + .24, .4, 0, LIN);
        jump(piece, 'translate', t + .9, px(cx, cy)); jump(piece, 'rotate', t + .9, '0deg'); jump(piece, 'scale', t + .9, 1); jump(piece, 'opacity', T + 3.7, 1);
      });
      return hit;
    });
    hits.forEach((hit, i) => {
      sparks.forEach((spark, j) => { const a = chance(i * 5 + j * 3 + 9), b = chance(i * 13 + j * 7 + 4); jump(spark, 'translate', hit, px(front, y0 - 2)); jump(spark, 'opacity', hit, 1); to(spark, 'translate', hit, .4, px(front + 12 + 36 * a, y0 - 30 + 42 * b), OUT); to(spark, 'opacity', hit + .16, .26, 0, LIN); });
      to(body, 'scale', hit, .07, '.92 1.06', OUT); to(body, 'scale', hit + .07, .3, '1 1', SOFT);
      to(halo, 'opacity', hit, .1, 1, LIN); to(halo, 'opacity', hit + .1, .6, .6, SOFT); fire(rg, hit + .02, 2, .6);
    });
  } },
};

/** Reads a track at the moment the loop opens on. A track runs once round the loop from its first frame; what comes before that frame is the end of its last lap. */
const opening = (k: Track, P: number, start: number): Value => {
  const f = k.frames;
  if (!f.length) return k.base;
  const t0 = f[0]!.t, T = t0 + (((start - t0) % P) + P) % P;
  let i = 0; while (i < f.length - 1 && f[i + 1]!.t <= T + 1e-6) i++;
  const here = f[i]!, next = f[i + 1];
  if (!next || T <= here.t) return here.v;
  return mix(here.v, next.v, CURVE[here.e]!((T - here.t) / (next.t - here.t)));
};
const kebab = (name: string) => name.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);
const write = (mark: Mark): string => {
  const style = Object.entries(mark.style).map(([key, value]) => `${kebab(key)}:${value}`).join(';');
  const open = `<${mark.tag}${Object.entries(mark.attrs).map(([key, value]) => ` ${key}="${value}"`).join('')}${mark.tracked ? ` data-n="${mark.n}"` : ''}${style ? ` style="${style}"` : ''}`;
  return mark.kids.length ? `${open}>${mark.kids.map(write).join('')}</${mark.tag}>` : `${open}/>`;
};
const compose = (kind: string, scene: Scene) => { const k = tools(kind, scene.P); scene.build(k); return { ...k, P: scene.P, start: scene.start ?? 0 }; };

/** A scene as markup, drawn where its loop begins: the inside of its `<svg>`. `kind` names it in its ids. */
export const render = (kind: string, scene: Scene): string => {
  const { root, tracks, P, start } = compose(kind, scene);
  for (const k of tracks) k.el.style[k.prop] = opening(k, P, start);
  return root.kids.map(write).join('');
};

/** Starts the loop on a scene already in the page, and returns its animations so the page can pause them. */
export const play = (svg: SVGSVGElement, kind: string, scene: Scene): Animation[] => {
  const { tracks, P, start } = compose(kind, scene), marks = new Map<string, Element>();
  svg.querySelectorAll('[data-n]').forEach(mark => marks.set(mark.getAttribute('data-n')!, mark));
  return tracks.flatMap(k => {
    const mark = marks.get(String(k.el.n)), f = k.frames;
    if (!mark || !f.length) return [];
    const t0 = f[0]!.t, end = f[f.length - 1]!.t;
    if (end - t0 > P + 1e-6) throw Error(`${kind}: ${k.prop} runs ${(end - t0).toFixed(2)}s in a ${P}s loop`);
    let reached = 0;
    const frames: Keyframe[] = f.map(frame => ({ offset: reached = Math.max(reached, Math.min(1, (frame.t - t0) / P)), [k.prop]: frame.v, easing: frame.e }));
    if (end - t0 < P - 1e-6) frames.push({ offset: 1, [k.prop]: f[f.length - 1]!.v, easing: LIN });
    return [mark.animate(frames, { duration: P * 1000, iterations: Infinity, delay: -((((start - t0) % P) + P) % P) * 1000 })];
  });
};

/** The four tenet scenes, by name. The About page's other windows bring scenes of their own to `render` and `play`. */
export const renderScene = (kind: TenetKind): string => render(kind, SCENES[kind]);
export const playScene = (svg: SVGSVGElement, kind: TenetKind): Animation[] => play(svg, kind, SCENES[kind]);

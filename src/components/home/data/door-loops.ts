/** The three Keep going doors' scenes (melo, 29 Nov 2026: "the animations should be recreated", then "simple,
 * concrete, organized, clean", then "too....abstract. I want a few more details"). Each door has a small scene
 * built with the Why Augur cards' kit (iso-kit.ts) on the same 12 s loop and played by the same driver, and each
 * thing in it is drawn as what it is:
 * - FAQ, the answer kiosk: a block marked ? drops into the kiosk's hopper, the screen turns from ? to ✓, its lamp
 *   goes Green, and a Green block marked ✓ comes out of the hatch and down the lane to the tray.
 * - Blog, the pile of posts: sheets of paper, the top one a post with its cover picture, its title and its lines.
 *   A blank sheet drops onto the pile and is written: the cover, the title, then line after line. The pile keeps
 *   its height: as the sheet lands, the pile steps down and its oldest sheet goes.
 * - Community, the people around Augur: five people, a head on a body, standing in a ring, you in Green at the
 *   front, the same left and right. Whoever speaks gets a speech card with three dots over their head and gives a
 *   hop: you first, and the four answer together; then each in turn, clockwise, and you answer.
 * One Green piece in each, one tiled square floor and one camera for the three, and no words. Each scene is drawn
 * at its resting frame, which no JavaScript, reduced motion and print show; every track opens and closes on that
 * frame. Transform and opacity only. */
import { CYCLE, COS, E, M, P, block, node, plane, quad, rect, keyframes, shift, mix, r2, pts, card, navy, mist, paper, green, deep, pewter, lane, screen, mark, type Key, type Material, type SvgNode, type Track } from '../../../data/iso-kit';

export type DoorKind = 'faq' | 'blog' | 'community';
/** The scene's view in px at 1440: the door's inner width. */
export const doorBox = { w: 246, h: 200 } as const;

// One flat square floor, 84 by 84, under every scene, and one fit for it: the floor's foot 6 px above the view's
// and its sides 6 px in, which leaves the top of the view free for what drops in. The floor is a step darker than
// the door's tile (Dark 1), so it reads as the ground, and is ruled into four by four tiles.
const PAD = 84, MID = PAD / 2, K = (doorBox.w - 12) / (2 * PAD * COS);
const transform = `matrix(${r2(K)} 0 0 ${r2(K)} ${r2(6 - P(0, PAD)[0] * K)} ${r2(doorBox.h - 6 - P(PAD, PAD)[1] * K)})`;
const floor = (): SvgNode[] => {
  const rule = { stroke: mix(mist, card, .16), 'stroke-width': .5, fill: 'none' };
  const lines = [1, 2, 3].flatMap(i => { const at = i * PAD / 4; return [node('polyline', { points: pts([P(at, 0), P(at, PAD)]), ...rule }), node('polyline', { points: pts([P(0, at), P(PAD, at)]), ...rule })]; });
  return [quad(0, 0, PAD, PAD, { fill: mix(navy, card, .82) }), ...lines];
};
const shadow = (x: number, y: number, w: number, d: number) => quad(x + 1.5, y + 1.5, w, d, { fill: navy, opacity: .55 });
// A block's three faces from one colour, lit as the kit lights its own materials.
const tone = (c: string): Material => ({ top: c, left: mix(c, card, .72), right: mix(c, card, .5), rim: mix(paper, c, .38) });
const HALF = CYCLE / 2;
// A scene's story plays twice a loop; `twice` writes a track's keys for both halves.
const twice = (keys: (t: number) => Key[]): Key[] => [...keys(0), ...keys(HALF)];
// The two marks, drawn in a 14 by 12 box: the question and the check.
const stroke = (colour: string) => ({ fill: 'none', stroke: colour, 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }) as const;
const question = (colour: string) => [node('path', { d: 'M5 4.75C5 3.55 5.9 2.85 7 2.85S9 3.5 9 4.6C9 5.7 8 5.95 7.35 6.5 7.1 6.75 7 7 7 7.45', ...stroke(colour) }), node('circle', { cx: 7, cy: 9.3, r: .95, fill: colour })];
const check = (colour: string) => [node('polyline', { points: '4.3,6.3 6.25,8.25 9.8,4.25', ...stroke(colour) })];
const marked = (move: string, children: SvgNode[]) => node('g', { transform: move }, children);

/* FAQ: the answer kiosk --------------------------------------------------------- */
function faq() {
  const { tracks, animate } = keyframes('door-faq');
  const world: SvgNode[] = [...floor()];
  // The kiosk on its plinth, the hopper on its top, and the lane from its hatch to the tray at the floor's edge.
  const B = { x: MID - 23, y: 4, z: 0, w: 46, d: 30, h: 3 }, D = { x: MID - 21, y: 6, z: B.h, w: 42, d: 26, h: 30 };
  const top = D.z + D.h, front = D.y + D.d, LW = 20, C = 15, rest = 66;
  const hopper = { x: D.x + 9, y: D.y + 5, z: top, w: D.w - 18, d: D.d - 10, h: 3.5 };
  world.push(quad(MID - LW / 2, front, LW, PAD - front, { fill: lane }));
  for (let y = front + 8; y < rest - C / 2 - 3; y += 9) world.push(quad(MID - .7, y, 1.4, 4.5, { fill: mark }));
  world.push(quad(MID - C / 2 - 2, rest - C / 2 - 2, C + 4, C + 4, { fill: 'none', stroke: mark, 'stroke-width': .8 }));
  // The kiosk's face: the screen with the ? and the ✓ that takes its place, the lamp beside it, and the hatch.
  const ask = marked('translate(9.45 3.7)', question(green)), answer = marked('translate(9.45 3.7)', check(green));
  const idle = rect(D.w - 10, 5.5, 3.4, 3.4, mix(mist, card, .5)), ready = rect(D.w - 10, 5.5, 3.4, 3.4, green);
  const kiosk = node('g', {}, [
    shadow(B.x, B.y, B.w, B.d),
    block(B, M.slab),
    block(D, M.device),
    block(hopper, M.device),
    quad(hopper.x + 3, hopper.y + 3, hopper.w - 6, hopper.d - 6, { fill: navy }, top + hopper.h),
    plane('left', D.x, front, top, [rect(5, 4, D.w - 19, 12.5, screen), ask, answer, idle, ready, rect(D.w / 2 - 9.5, D.h - 11.5, 19, 11.5, navy)]),
  ]);
  world.push(kiosk);
  // The answer: a Green block marked ✓, resting on the tray. The question: a block marked ?, over the hopper.
  const out = shift(0, PAD - rest + 8), emerge = shift(0, front + C / 2 - rest);
  const reply = node('g', {}, [
    shadow(MID - C / 2, rest - C / 2, C, C),
    block({ x: MID - C / 2, y: rest - C / 2, z: 0, w: C, d: C, h: C }, M.green),
    plane('left', MID - C / 2, rest + C / 2, C, [marked('translate(.45 .95)', check(deep))]),
  ]);
  world.push(reply);
  const Q = 13, qy = hopper.y + hopper.d / 2, above = shift(0, 0, 18);
  const query = node('g', {}, [
    block({ x: MID - Q / 2, y: qy - Q / 2, z: top + hopper.h - Q + 1, w: Q, d: Q, h: Q }, M.mist),
    plane('left', MID - Q / 2, qy + Q / 2, top + hopper.h + 1, [marked('translate(.4 .6) scale(.87)', question(paper))]),
  ]);
  world.push(query);
  // The story, twice a loop: the answer leaves the tray; the screen asks; a question drops into the hopper; the
  // screen answers, the lamp goes Green and the kiosk gives a hop; the answer comes out of the hatch to the tray.
  animate(reply, 'faq-reply', twice(t => [
    [t + 300, { x: 0, y: 0, o: 1 }], [t + 1000, { x: out.x * .65, y: out.y * .65, o: 1 }, E.in], [t + 1300, { x: out.x, y: out.y, o: 0 }, E.lin],
    [t + 1300, { x: emerge.x, y: emerge.y, o: 0 }], [t + 3900, { x: emerge.x, y: emerge.y, o: 0 }],
    [t + 4150, { x: emerge.x * .8, y: emerge.y * .8, o: 1 }, E.lin], [t + 5100, { x: 0, y: 0, o: 1 }, E.out],
  ]));
  animate(query, 'faq-query', twice(t => [
    [t + 1700, { ...above, o: 0 }], [t + 1950, { ...above, o: 1 }], [t + 2550, { x: 0, y: 0, o: 1 }, E.fall], [t + 2700, { x: 0, y: 0, o: 0 }], [t + 2700, { ...above, o: 0 }],
  ]), { ...above, o: 0 });
  animate(ask, 'faq-ask', twice(t => [[t + 1400, { o: 0 }], [t + 1650, { o: 1 }], [t + 3600, { o: 1 }], [t + 3750, { o: 0 }]]), { o: 0 });
  animate([answer, ready], 'faq-answer', twice(t => [[t + 1400, { o: 1 }], [t + 1650, { o: 0 }], [t + 3600, { o: 0 }], [t + 3850, { o: 1 }]]));
  animate(kiosk, 'faq-kiosk', twice(t => [[t + 2550, { y: 0 }], [t + 2640, { y: 1.2 }, E.out], [t + 2850, { y: 0 }, E.cross], [t + 3650, { y: 0 }], [t + 3780, { y: -2 }, E.out], [t + 3980, { y: 0 }, E.fall]]));
  return { world, transform, tracks };
}

/* Blog: the pile of posts ------------------------------------------------------- */
function blog() {
  const { tracks, animate } = keyframes('door-blog');
  const world: SvgNode[] = [...floor()];
  // Sheets of paper, squarely one on another with a gap so each edge shows; the lower ones dimmer.
  const W = 54, DP = 38, H = 2.4, STEP = H + 1.8, X = MID - W / 2, Y = MID - DP / 2 + 5, ink = mix(navy, card, .35);
  const sheet = (t: number): Material => ({ top: mix(paper, card, t), left: mix(paper, card, t * .62), right: mix(paper, card, t * .46), rim: mix(paper, card, Math.min(1, t + .1)) });
  const at = (level: number) => ({ x: X, y: Y, z: level * STEP, w: W, d: DP, h: H });
  // What is written on a post, in the order it is written: the cover picture, the title, a byline and four lines.
  const written = (level: number) => {
    const b = at(level), z = b.z + b.h, on = (x: number, y: number, w: number, d: number, fill: string) => quad(b.x + x, b.y + y, w, d, { fill }, z);
    return [on(5, 5, 17, 13, green), on(26, 6, 23, 3.6, ink), on(26, 12, 15, 2.2, mix(ink, paper, .55)), on(5, 22, 44, 2.2, mix(ink, paper, .6)), on(5, 26.4, 44, 2.2, mix(ink, paper, .6)), on(5, 30.8, 31, 2.2, mix(ink, paper, .6))];
  };
  world.push(shadow(X, Y, W, DP));
  const pile = [0, 1, 2, 3].map(level => node('g', {}, [block(at(level), sheet([.36, .48, .6, .86][level])), ...(level === 3 ? written(3) : [])]));
  const parts = written(4), next = node('g', {}, [block(at(4), sheet(.86)), ...parts]);
  world.push(...pile, next);
  // The story, twice a loop: a blank sheet appears over the pile and drops onto it; as it lands the pile steps
  // down and its oldest sheet goes; then the post is written, part by part. That leaves the frame the loop began
  // on, so the sheets swap back unseen.
  const over = shift(0, 0, 15), down = shift(0, 0, -STEP);
  animate(next, 'blog-next', twice(t => [
    [t + 500, { ...over, o: 0 }], [t + 800, { ...over, o: 1 }], [t + 1400, { x: 0, y: 0, o: 1 }, E.fall],
    [t + 1400, { x: 0, y: 0, o: 1 }], [t + 2000, { ...down, o: 1 }, E.cross], [t + HALF, { ...down, o: 1 }], [t + HALF, { ...over, o: 0 }],
  ]), { ...over, o: 0 });
  parts.forEach((part, i) => animate(part, `blog-part-${i}`, twice(t => [[t + 2300 + i * 300, { o: 0 }], [t + 2500 + i * 300, { o: 1 }], [t + HALF, { o: 1 }], [t + HALF, { o: 0 }]]), { o: 0 }));
  animate(pile[0], 'blog-oldest', twice(t => [[t + 1400, { y: 0, o: 1 }], [t + 1900, { ...down, o: 0 }, E.cross], [t + HALF, { ...down, o: 0 }], [t + HALF, { x: 0, y: 0, o: 1 }]]));
  [1, 2, 3].forEach(level => animate(pile[level], `blog-step-${level}`, twice(t => [[t + 1400, { x: 0, y: 0 }], [t + 2000, { ...down }, E.cross], [t + HALF, { ...down }], [t + HALF, { x: 0, y: 0 }]])));
  return { world, transform, tracks };
}

/* Community: the people around Augur --------------------------------------------- */
function community() {
  const { tracks, animate } = keyframes('door-community');
  const world: SvgNode[] = [...floor()];
  // A person: a lighter head on a taller body. Five of them stand in a ring: you at the front, in Green, one to
  // each side and two at the back, the same on the left as on the right. The middle stays empty and the angles
  // are set so nobody stands behind anybody, which leaves every speech card clear of every neighbour.
  const BW = 11, BH = 14, HW = 7.5, RING = 33, YOU = 0, TOP = BH + .8 + HW;
  // A place on the ring by its angle on the screen: 0 is the front, positive is to the right.
  const place = (deg: number): [number, number] => { const a = deg * Math.PI / 180, f = RING * Math.cos(a) / Math.SQRT2, side = RING * Math.sin(a) / Math.SQRT2; return [MID + f + side, MID + f - side]; };
  const spots = [0, -80, -154, 154, 80].map(place);
  const face = { mist: tone(mix(pewter, mist, .55)), green: tone(mix(paper, green, .3)) };
  // Who speaks and when: you, then the four in turn, clockwise round the ring. Whoever speaks gives a hop and gets
  // a speech card over their head; you answer each of them with a small hop, and they all answer you.
  const turns: [number, number][] = [[YOU, 600], [1, 3000], [2, 4800], [3, 6600], [4, 8400], [YOU, 10200]];
  const card3: Material = { top: paper, left: mix(paper, card, .9), right: mix(paper, card, .7) };
  const people: [number, SvgNode][] = [], cards: SvgNode[] = [];
  spots.forEach(([x, y], i) => {
    const mine = i === YOU, m = mine ? M.green : M.mist, head = mine ? face.green : face.mist;
    const person = node('g', {}, [block({ x: x - BW / 2, y: y - BW / 2, z: 0, w: BW, d: BW, h: BH }, m), block({ x: x - HW / 2, y: y - HW / 2, z: BH + .8, w: HW, d: HW, h: HW }, head)]);
    people.push([x + y, node('g', {}, [shadow(x - BW / 2, y - BW / 2, BW, BW), person])]);
    // The speech card: a small card standing over the head with three dots on it and a tail under it.
    const cw = 14, ch = 9.5, cz = TOP + 5.5, dot = mine ? deep : mix(navy, card, .4);
    const says = node('g', {}, [
      block({ x: x - 1.2, y: y - 1, z: cz - 2.4, w: 2.4, d: 2, h: 2.4 }, mine ? M.green : card3),
      block({ x: x - cw / 2, y: y - 1, z: cz, w: cw, d: 2, h: ch }, mine ? M.green : card3),
      plane('left', x - cw / 2, y + 1, cz + ch, [0, 1, 2].map(k => rect(2.4 + k * 3.6, ch / 2 - 1, 2, 2, dot))),
    ]);
    cards.push(says);
    const spoken = turns.filter(([who]) => who === i).map(([, t]) => t);
    const heard = turns.filter(([who]) => mine ? who !== YOU : who === YOU).map(([, t]) => t + 520);
    const hops = [...spoken.map(t => [t, 3] as const), ...heard.map(t => [t, 1.5] as const)].sort((a, b) => a[0] - b[0]);
    animate(person, `room-hop-${i}`, hops.flatMap(([t, rise]): Key[] => [[t, { y: 0 }], [t + 170, { y: -rise }, E.out], [t + 430, { y: 0 }, E.fall]]));
    animate(says, `room-says-${i}`, spoken.flatMap((t): Key[] => [[t + 80, { y: 2.5, o: 0 }], [t + 300, { y: 0, o: 1 }, E.out], [t + 1250, { y: 0, o: 1 }], [t + 1550, { y: -2, o: 0 }, E.lin], [t + 1550, { y: 2.5, o: 0 }]]), { y: 2.5, o: 0 });
  });
  world.push(...people.sort((a, b) => a[0] - b[0]).map(([, g]) => g), ...cards);
  return { world, transform, tracks };
}

export const doorScenes: Record<DoorKind, { world: SvgNode[]; transform: string; tracks: Track[] }> = { faq: faq(), blog: blog(), community: community() };
/** Every door's tracks by kind, as the driver reads them (inline.ts). */
export const doorTracks = Object.fromEntries(Object.entries(doorScenes).map(([kind, scene]) => [kind, scene.tracks]));

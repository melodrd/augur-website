/**
 * The picture in the story's 2027 on the About page: the test bench, under "Get it audited" (the owner's pick
 * from a second set of five drawn scenes, 26 November 2026; the first set, and a picture of the launch built
 * before it, were rejected). It is written with the tenet scenes' tools and in the same hand
 * (tenet-scenes.ts), so it is drawn at build as the frame its loop opens on, and played on from that frame in
 * the browser.
 *
 * The step's own sentence is the scene: "Put the smart contracts through testing and independent audits.
 * Nothing launches until they pass." Two machines stand on one bench, one for each check, in that order, and
 * what goes through them is a box that carries Augur's glyph (the owner asked for the glyph on the box).
 */
import { APP, IN, IO, LIN, OUT, SOFT, chance, play, px, render, type Scene } from './tenet-scenes';

export type StoryKind = 'audit';

/** The part of the 240 x 150 drawing each scene shows. The bench stops just under its rollers, which makes its
 * window the same shape as the Moon Fork's, so the page can set the two to one size. */
export const storyBox: Record<StoryKind, string> = { audit: '0 0 240 129.7' };

// Augur's glyph, as supplied (public/brand/glyph-reversed.svg, 108 x 121): the chevron and the cup under it.
// The path data is the official drawing. `place` only moves it and scales it evenly; nothing is redrawn.
const GLYPH = {
  chevron: 'M19.8606 52.1405L27.2977 56.9705C27.998 57.4205 28.9252 57.2005 29.3493 56.4805L53.367 15.7605C53.653 15.2805 54.3434 15.2805 54.6295 15.7605L78.6471 56.4805C79.0713 57.2005 80.0083 57.4205 80.6987 56.9705L88.1358 52.1405C88.8065 51.7105 89.0137 50.8105 88.6093 50.1205L59.9065 1.45049C59.3738 0.550489 58.4171 0.000488281 57.3814 0.000488281H50.615C49.5794 0.000488281 48.6226 0.550489 48.09 1.45049L19.3872 50.1205C18.9828 50.8105 19.1899 51.7105 19.8606 52.1405Z',
  cup: 'M107.587 82.3104L96.1647 62.9404C95.7406 62.2204 94.8035 62.0004 94.1131 62.4504L86.676 67.2804C86.0053 67.7104 85.7981 68.6104 86.2026 69.3004L92.7322 80.3704C92.9393 80.7204 92.8308 81.1604 92.4955 81.3804L54.3928 106.13C54.1462 106.29 53.8404 106.29 53.6037 106.13L15.5108 81.3804C15.1754 81.1604 15.0768 80.7104 15.2741 80.3704L21.8037 69.3004C22.2081 68.6104 22.001 67.7104 21.3303 67.2804L13.8932 62.4504C13.1929 62.0004 12.2657 62.2204 11.8416 62.9404L0.419641 82.3104C-0.39903 83.6904 0.0152383 85.4804 1.35668 86.3504L52.4201 119.53C53.3867 120.16 54.6295 120.16 55.5961 119.53L106.659 86.3504C107.981 85.4804 108.395 83.6904 107.587 82.3104Z',
} as const;
const GLYPH_W = 108, GLYPH_H = 121;
const place = (d: string, scale: number, dx: number, dy: number): string => {
  const tokens = d.match(/[MLCHVZ]|-?\d*\.?\d+/g) ?? [], at = (value: number, shift: number) => String(+(value * scale + shift).toFixed(2));
  let out = '', command = '', i = 0;
  while (i < tokens.length) {
    if (/[MLCHVZ]/.test(tokens[i]!)) { command = tokens[i++]!; if (command === 'Z') { out += 'Z'; continue; } }
    if (command === 'H') out += `H${at(Number(tokens[i++]), dx)}`;
    else if (command === 'V') out += `V${at(Number(tokens[i++]), dy)}`;
    else { const pairs: string[] = []; for (let pair = command === 'C' ? 3 : 1; pair > 0; pair--) pairs.push(`${at(Number(tokens[i++]), dx)} ${at(Number(tokens[i++]), dy)}`); out += command + pairs.join(' '); }
  }
  return out;
};

const SCENES: Record<StoryKind, Scene> = {
  // Two machines of one build stand over the bench: a press, and a reader. A box comes in carrying the glyph,
  // unlit. Under the press the ram draws back and comes down on it, twice; the box gives a little and the
  // bench under it, sparks fly from the seam, and it holds: the press's lamp lights. In the reader a bar of
  // Green light comes down over it and the glyph takes its true colours as the light passes, the chevron
  // Green and the cup Paper. The light goes back up, the reader's lamp lights, its frame answers, and the box
  // goes on, lit. Another follows, so the loop never
  // has to reset. It opens part-way through the reading, so the still shows both machines and the glyph.
  audit: { P: 7, start: 4.48, build({ S, id, defs, set, pin, to, jump, rect, mover, path, group, clip, glow, ring, fire, streak }) {
    const belt = 114, size = 40, half = size / 2, y = belt - half, top = belt - size, a = 70, b = 170, span = 28, head = 12;
    const ramRest = 31, ramDown = top - 11, readRest = 22, readTop = top - 3, readEnd = belt - 3;
    const glyphH = 25, scale = glyphH / GLYPH_H, gx = -GLYPH_W * scale / 2, gy = -glyphH / 2;
    const band = S('linearGradient', { id: id('band'), x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    S('stop', { offset: 0, class: 's-band0' }, band); S('stop', { offset: 1, class: 's-band1' }, band);
    const show = S('rect', { x: -half, y: -half - size, width: size, height: size }, S('clipPath', { id: id('read') }, defs)); set(show, { translate: '0px 0px' });

    // The bench, which gives under a blow, and the two machines standing on it.
    const bed = group(); set(bed, { translate: '0px 0px' });
    path(`M0 ${belt}H240`, 't-line', bed);
    for (let x = 10; x < 240; x += 20) rect(x - 2, belt + 5, 4, 4, 't-mist', bed);
    // Each machine is a head on a beam. Its posts are thin and stand behind the bench, so the box goes by in
    // front of them. A lamp on each head lights when that machine's check is done.
    const posts = (x: number) => `M${x - span} ${belt}V${head}M${x + span} ${belt}V${head}`, beamLine = (x: number) => `M${x - span - 3} ${head}H${x + span + 3}`;
    const lamp = (x: number) => { rect(x - 2, head + 1.5, 4, 4, 't-mist'); const on = group(); set(on, { opacity: 0 }); glow(x, head + 3.5, 26, on); rect(x - 2, head + 1.5, 4, 4, 't-lit', on); return on; };
    const press = group(); set(press, { translate: '0px 0px' });
    path(posts(a), 't-link', press); path(beamLine(a), 't-wall', press); rect(a - 9, head, 18, 7, 't-slab', press);
    path(posts(b), 't-link'); path(beamLine(b), 't-wall'); rect(b - 9, head, 18, 7, 't-slab');
    const passed = group(); set(passed, { opacity: 0 }); path(posts(b), 't-after', passed); path(beamLine(b), 't-flash', passed);
    const tested = lamp(a), audited = lamp(b);
    const out = streak(`M${b} ${y}H268`, 't-comet', ['t-stop0', 't-stop1'], 'out', [b, y], [268, y], .4);

    // The box: a plate with marked corners and the glyph on it, cast grey until it has been read.
    const piece = group(); set(piece, { translate: px(-30, y) });
    const halo = glow(0, 0, 96, piece);
    const body = group(piece); set(body, { scale: '1 1' }); pin(body, { transformOrigin: '50% 100%' });
    rect(-half, -half, size, size, 't-tile', body);
    path('M-16 -11V-16H-11M11 -16H16V-11M16 11V16H11M-11 16H-16V11', 't-link', body);
    S('path', { d: place(GLYPH.chevron, scale, gx, gy), class: 's-cast' }, body); S('path', { d: place(GLYPH.cup, scale, gx, gy), class: 's-cast' }, body);
    const lit = S('g', { 'clip-path': `url(#${id('read')})` }, body);
    S('path', { d: place(GLYPH.chevron, scale, gx, gy), class: 's-chevron' }, lit); S('path', { d: place(GLYPH.cup, scale, gx, gy), class: 's-cup' }, lit);
    const edge = rect(-half, -half, size, size, 's-edge', body); set(edge, { opacity: 0 });
    const round = ring(0, 0, size, size, piece);

    // The press's ram, hanging from the head on its rod, and what a blow throws off.
    const ram = S('g', { 'clip-path': clip(0, head + 7, 240, 130, 'ram') });
    const weight = group(ram); set(weight, { translate: px(a, ramRest) });
    rect(-2, -110, 4, 104, 't-ink', weight); rect(-22, -7, 44, 14, 't-slab', weight); rect(-18, 7, 36, 4, 't-ink', weight);
    const seam = path(`M${a - 22} ${top}H${a + 22}`, 't-edge'); set(seam, { opacity: 0 });
    const sparks = [-1, -1, 1, 1].map(side => { const spark = mover(3, 3, 't-pale', a + side * 20, top); set(spark, { opacity: 0 }); return { spark, side }; });
    const dust = [-1, 1].map(side => { const puff = mover(4, 4, 't-mist', a + side * 22, belt - 3); set(puff, { opacity: 0 }); return { puff, side }; });

    // The reader's bar, and the light it carries.
    const reader = group(); set(reader, { translate: px(b, readRest) });
    rect(-span + 2, -1.5, span * 2 - 4, 3, 't-ink', reader);
    const beam = group(reader); set(beam, { opacity: 0 });
    S('rect', { x: -22, y: 3, width: 44, height: 13, fill: `url(#${id('band')})` }, beam); path('M-24 3H24', 't-flash', beam);

    // Testing: the box comes under the press and the ram comes down on it twice, the second time harder.
    to(piece, 'translate', 0, .9, px(a, y), APP);
    [1.5, 2.5].forEach((hit, n) => {
      const hard = n ? 1.35 : 1;
      to(weight, 'translate', hit - .46, .24, px(a, ramRest - 4), OUT); to(weight, 'translate', hit - .15, .15, px(a, ramDown), IN);
      to(weight, 'translate', hit + .1, .4, px(a, ramRest), SOFT);
      to(body, 'scale', hit, .05, `${1 + .04 * hard} ${1 - .07 * hard}`, OUT); to(body, 'scale', hit + .05, .36, '1 1', SOFT);
      to(bed, 'translate', hit, .05, px(0, 1.2 * hard), OUT); to(bed, 'translate', hit + .05, .32, '0px 0px', SOFT);
      [-.7, .7, -.4, 0].forEach((dx, i) => to(press, 'translate', hit + i * .045, .045, px(dx * hard, 0), SOFT));
      to(seam, 'opacity', hit, .03, 1, LIN); to(seam, 'opacity', hit + .03, .32, 0, SOFT);
      sparks.forEach(({ spark, side }, j) => {
        const far = (14 + 16 * chance(n * 7 + j * 3 + 1)) * hard, up = 6 + 12 * chance(n * 5 + j + 2), x0 = a + side * 21;
        jump(spark, 'translate', hit, px(x0, top)); jump(spark, 'opacity', hit, 1);
        to(spark, 'translate', hit, .2, px(x0 + side * far * .7, top - up), OUT); to(spark, 'translate', hit + .2, .3, px(x0 + side * far, top + 16), IN);
        to(spark, 'opacity', hit + .26, .24, 0, LIN);
      });
      if (n) { to(tested, 'opacity', hit + .5, .15, 1, LIN); to(tested, 'opacity', 6.45, .3, 0, SOFT); }
      dust.forEach(({ puff, side }) => { jump(puff, 'translate', hit, px(a + side * 22, belt - 3)); jump(puff, 'opacity', hit, .7); to(puff, 'translate', hit, .55, px(a + side * (30 + 5 * hard), belt - 7), OUT); to(puff, 'opacity', hit + .1, .45, 0, SOFT); });
    });

    // The audit: it stands in the reader, the bar comes down to it, and the light reads it down and back up.
    to(piece, 'translate', 3, .75, px(b, y), IO);
    const down = 4.1, back = down + .78, done = back + .58;
    to(reader, 'translate', 3.73, .3, px(b, readTop), IO); to(beam, 'opacity', 3.97, .1, 1, LIN);
    to(reader, 'translate', down, .78, px(b, readEnd), IO); to(show, 'translate', down, .78, px(0, size), IO);
    to(reader, 'translate', back, .58, px(b, readTop), IO);
    to(beam, 'opacity', done, .12, 0, LIN); to(reader, 'translate', done + .04, .42, px(b, readRest), IO);

    // It has passed both: the frame answers, and it goes on, lit.
    to(halo, 'opacity', done, .16, 1, LIN); to(halo, 'opacity', done + .16, .5, .6, SOFT); fire(round, done + .02, 1.7, .8);
    to(edge, 'opacity', done, .08, 1, LIN); to(edge, 'opacity', done + .08, .6, 0, SOFT);
    to(passed, 'opacity', done, .1, .9, LIN); to(passed, 'opacity', done + .1, .7, 0, SOFT);
    to(audited, 'opacity', done, .12, 1, LIN); to(audited, 'opacity', 6.45, .3, 0, SOFT);
    to(piece, 'translate', done + .34, .85, px(284, y), IN); out.run(done + .4, .8, IN, .2);
    // Out of sight it becomes the next box, unread, waiting at the start of the bench.
    const again = 6.84;
    jump(show, 'translate', again, '0px 0px'); jump(halo, 'opacity', again, 0); jump(piece, 'translate', again, px(-30, y));
  } },
};

/** A story scene as markup, drawn where its loop begins: the inside of its `<svg>`. */
export const renderStory = (kind: StoryKind): string => render(kind, SCENES[kind]);
/** Starts the loop on a story scene already in the page, and returns its animations so the page can pause them. */
export const playStory = (svg: SVGSVGElement, kind: StoryKind): Animation[] => play(svg, kind, SCENES[kind]);

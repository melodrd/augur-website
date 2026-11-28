/**
 * The three windows of "Don't take our word for it" on the About page: the design (a paper being read), the
 * code (a file being written) and the status (a chart that gains a bar every quarter). They are written with
 * the tenet scenes' tools and in the same hand (tenet-scenes.ts), so each is drawn at build as the frame its
 * loop opens on, and played on from that frame in the browser.
 *
 * None of the three ever resets. The paper's page is turned and the next one read; the file scrolls up a line
 * and the typing goes on; the chart moves along one place for the new quarter. Where a loop closes, each mark
 * takes the place of the one it has come to look like, so the join cannot be seen.
 */
import { IN, IO, LIN, OUT, SOFT, chance, play, px, render, type Mark, type Scene } from './tenet-scenes';

export type ProofKind = 'design' | 'code' | 'status';

// The paper. A sheet, and what is printed on each of its two pages, measured from the sheet's own corner:
// heading bars, one figure with squares in it, and lines of text as [height down the page, width].
const SHEET = { x: 72, y: 12, w: 96, h: 114 };
interface Page { heads: [number, number, number, number, string][]; figure: [number, number, number, number]; squares: [number, number, number, string][]; lines: [number, number][] }
const PAGES: Page[] = [
  { heads: [[12, 12, 44, 6, 't-ink'], [12, 24, 28, 3, 't-mist']], figure: [60, 10, 24, 18], squares: [[68, 15, 8, 't-lit']], lines: [[42, 72], [54, 60], [66, 68], [78, 40], [90, 72], [102, 52]] },
  { heads: [], figure: [12, 50, 72, 26], squares: [[22, 57, 12, 'p-cell'], [42, 57, 12, 'p-cell'], [62, 57, 12, 't-lit']], lines: [[15, 72], [27, 64], [39, 44], [89, 72], [101, 50]] },
];
// How a page is read: each line in turn, a wide one taking longer, with a breath between lines and a longer
// one to pass the figure. Then the page is held, and turned.
const reading = (page: Page) => {
  let t = .5;
  const reads = page.lines.map(([y, width], i) => {
    const above = page.lines[i - 1], gap = above ? (y - above[0] > 12 ? .5 : .14) : 0;
    const read = { at: t + gap, takes: .2 + width / 72 * .5, gap };
    t = read.at + read.takes;
    return read;
  });
  return { reads, turn: t + 1.3, end: t + 1.3 + .9 };
};
const READING = PAGES.map(reading);

// The file. Eight lines that come round again, each a depth of indent and its words as [width, tone]; a word
// is typed four units at a time. `think` is a word the typist stops before, `rest` a stop at the line's end.
const ROWS: { indent: number; words: [number, string][]; think?: number; rest?: number }[] = [
  { indent: 0, words: [[32, 'mist']] },
  { indent: 1, words: [[44, 'ink'], [24, 'mist']] },
  { indent: 1, words: [[28, 'ink'], [40, 'lit']], think: 1 },
  { indent: 2, words: [[52, 'mist']] },
  { indent: 1, words: [[36, 'ink'], [20, 'mist']] },
  { indent: 0, words: [[20, 'mist']], rest: 1.8 },
  { indent: 0, words: [] },
  { indent: 0, words: [[40, 'ink'], [28, 'mist']] },
];
const margin = (indent: number) => 60 + indent * 12;
// When every key is struck. The gaps between keys are uneven, as a person's are, but the same on every lap.
const TYPING = (() => {
  let t = 0;
  const idle: [number, number][] = [];
  const lines = ROWS.map((row, k) => {
    const at = t, keys: { t: number; word: number; part: number; x: number }[] = [];
    t += row.words.length ? .46 : .4;
    let x = margin(row.indent);
    row.words.forEach(([width], j) => {
      if (j) {
        t += .15 + .1 * chance(k * 7 + j); keys.push({ t, word: -1, part: 0, x });
        if (j === row.think) { idle.push([t, t + 1.15]); t += 1.15; }
      }
      const letters = width / 4;
      for (let c = 1; c <= letters; c++) { t += .05 + .05 * chance(k * 31 + j * 17 + c * 3); keys.push({ t, word: j, part: c / letters, x: x + c * 4 }); }
      x += width + 6;
    });
    const rest = row.rest ?? .56;
    if (rest > 1) idle.push([t, t + rest]);
    t += rest;
    return { at, keys, typed: t - rest };
  });
  return { lines, idle, P: t };
})();

const SCENES: Record<ProofKind, Scene> = {
  // The design. A paper is read: a Green mark goes down the margin and each line darkens from grey as it is
  // read. Then the page is lifted off, the sheet behind comes forward as the next page, and the reading goes
  // on. The loop opens on the first page, read.
  design: { P: READING.reduce((sum, page) => sum + page.end, 0), start: READING[0]!.turn - .7, build({ S, set, to, jump, rect, group, glow }) {
    const { x: X, y: Y, w: W, h: H } = SHEET;
    const line = (y: number, width: number, cls: string, parent: Mark) => S('path', { d: `M${X + 12} ${Y + y}h${width}`, class: cls, pathLength: 1 }, parent);
    // A page as printed and not yet read: its heading, its figure, and its lines in grey.
    const print = (page: Page, parent: Mark) => {
      page.heads.forEach(([x, y, w, h, cls]) => rect(X + x, Y + y, w, h, cls, parent));
      rect(X + page.figure[0], Y + page.figure[1], page.figure[2], page.figure[3], 'p-figure', parent);
      page.squares.forEach(([x, y, size, cls]) => rect(X + x, Y + y, size, size, cls, parent));
      page.lines.forEach(([y, width]) => line(y, width, 'p-text', parent));
    };
    // Three sheets, back to front: the one that slides in behind, the one that comes forward, the one being read.
    const next = rect(X + 12, Y + 12, W, H, 'p-under'); set(next, { opacity: 0, translate: px(6, 6) });
    const rise = group(); set(rise, { translate: px(12, 12) });
    rect(X, Y, W, H, 'p-under', rise);
    const edge = rect(X, Y, W, H, 'p-edge', rise); set(edge, { opacity: 0 });
    const coming = PAGES.map(page => { const printed = group(rise); set(printed, { opacity: 0 }); print(page, printed); return printed; });
    const front = group(); set(front, { translate: px(0, 0), opacity: 1 });
    rect(X, Y, W, H, 'p-sheet', front);
    const pages = PAGES.map((page, m) => {
      const printed = group(front); set(printed, { opacity: m ? 0 : 1 }); print(page, printed);
      const read = page.lines.map(([y, width]) => { const ink = line(y, width, 'p-read', printed); set(ink, { strokeDashoffset: 1 }); return ink; });
      const beside = (i: number) => px(X + 6, Y + page.lines[i]![0]);
      const marker = group(printed); set(marker, { translate: beside(0), opacity: 0 });
      set(glow(0, 0, 26, marker), { opacity: .9 }); rect(-2, -2, 4, 4, 't-lit', marker);
      return { printed, read, marker, beside };
    });
    let from = 0;
    PAGES.forEach((_, m) => {
      const { reads, turn, end } = READING[m]!, U = from + turn, E = from + end, n = (m + 1) % PAGES.length, { printed, read, marker, beside } = pages[m]!;
      to(marker, 'opacity', from + .2, .25, 1, LIN);
      reads.forEach(({ at, takes, gap }, i) => {
        if (i) to(marker, 'translate', from + at - gap, Math.min(gap + .04, .4), beside(i), IO);
        to(read[i]!, 'strokeDashoffset', from + at, takes, 0, SOFT);
      });
      // The page is lifted off the sheet behind it, which has the next page on it. That sheet comes forward, and
      // another slides in behind as it leaves its place.
      jump(coming[n]!, 'opacity', U, 1);
      to(front, 'translate', U, .32, px(-8, -8), IN); to(front, 'opacity', U + .06, .22, 0, LIN);
      to(rise, 'translate', U + .22, .62, px(0, 0), IO); to(edge, 'opacity', U + .22, .5, 1, LIN);
      to(next, 'opacity', U + .26, .4, 1, LIN); to(next, 'translate', U + .26, .56, px(0, 0), OUT);
      // Out of sight, the page that left is made unread again. Then each sheet takes the place of the one it now looks like.
      read.forEach(ink => jump(ink, 'strokeDashoffset', U + .5, 1));
      jump(marker, 'opacity', U + .5, 0); jump(marker, 'translate', U + .5, beside(0));
      jump(front, 'translate', E, px(0, 0)); jump(front, 'opacity', E, 1);
      if (n !== m) { jump(printed, 'opacity', E, 0); jump(pages[n]!.printed, 'opacity', E, 1); }
      jump(rise, 'translate', E, px(12, 12)); jump(edge, 'opacity', E, 0); jump(coming[n]!, 'opacity', E, 0);
      jump(next, 'opacity', E, 0); jump(next, 'translate', E, px(6, 6));
      from = E;
    });
  } },

  // The code. A file is written on its last line: the caret leads, each word arrives a letter at a time, and
  // at the end of a line everything above moves up one and the caret starts the next. The caret blinks only
  // when the typing stops. The loop opens on such a stop, six lines in.
  code: { P: TYPING.P, start: TYPING.lines[5]!.typed + .25, build({ S, set, to, jump, rect, path, group, clip, glow }) {
    const { lines, idle, P } = TYPING, count = ROWS.length, last = 118.5;
    const slot = (n: number) => px(0, last - (5 - n) * 14);
    const begun = (k: number) => lines[k % count]!.at + Math.floor(k / count) * P;
    rect(36, 18, 168, 114, 'p-sheet'); path('M36 36H204M54 36V132', 'p-hair');
    [44, 54, 64].forEach(x => rect(x, 25, 5, 5, 't-mist'));
    rect(54.75, last - 7, 148.5, 14, 'p-band');
    const view = S('g', { 'clip-path': clip(37, 37, 166, 94, 'rows') });
    const rows = ROWS.map(row => {
      const held = group(view); set(held, { translate: slot(-1) });
      rect(43, -1.5, 5, 3, 'p-num', held);
      let x = margin(row.indent);
      return { held, words: row.words.map(([width, tone]) => { const word = S('path', { d: `M${x} 0h${width}`, class: `p-run ${tone}`, pathLength: 1 }, held); set(word, { strokeDashoffset: 1 }); x += width + 6; return word; }) };
    });
    const caret = group(); set(caret, { translate: px(margin(0) + 2, last), opacity: 1 });
    set(glow(1.5, 0, 30, caret), { opacity: .85 }); rect(0, -5.5, 3, 11, 't-lit', caret);
    lines.forEach(({ at, keys }, k) => {
      const { held, words } = rows[k]!;
      // A line begins on the last row, moves up a row as each later line begins, and leaves under the top bar.
      jump(held, 'translate', at, slot(5));
      for (let m = 1; m <= 6; m++) to(held, 'translate', begun(k + m), .28, slot(5 - m), OUT);
      jump(caret, 'translate', at, px(margin(ROWS[k]!.indent) + 2, last));
      keys.forEach(key => {
        jump(caret, 'translate', key.t, px(key.x + 2, last));
        if (key.word >= 0) jump(words[key.word]!, 'strokeDashoffset', key.t, +(1 - key.part).toFixed(4));
      });
      words.forEach(word => jump(word, 'strokeDashoffset', begun(k + 6) + .3, 1));
    });
    idle.forEach(([from, upto]) => { for (let t = from + .5; t + .5 <= upto + 1e-6; t += 1) { jump(caret, 'opacity', t, 0); jump(caret, 'opacity', t + .5, 1); } });
  } },

  // The status. Five quarters, each bar taller than the last and the newest in Green, up to the dashed mark.
  // Every lap a quarter passes: the bars move along one place and settle lower as the scale makes room, the
  // oldest leaves, the last Green one turns white, and a new Green bar rises to the mark, which lights.
  status: { P: 4.8, start: 2.8, build({ set, pin, to, jump, rect, path, group, glow }) {
    const floor = 126, top = 92, ratio = (top / 12) ** .25, move = .9, rises = .56, grow = 1;
    const at = (place: number) => 65 + place * 28, tall = (place: number) => `1 ${+(ratio ** (place - 4)).toFixed(4)}`;
    path(`M48 ${floor}H192`, 'p-hair'); path(`M48 ${floor - top}H192`, 'p-rule');
    const reached = path(`M48 ${floor - top}H192`, 'p-rule lit'); set(reached, { opacity: 0 });
    [0, 1, 2, 3, 4].forEach(place => path(`M${at(place) - 4} ${floor + 8}h8`, 'p-tick'));
    const halo = glow(at(4), 0, 64); set(halo, { opacity: .6, translate: px(0, floor - top + 10) });
    const bar = (place: number, cls: string) => {
      const stand = group(); set(stand, { translate: px(at(place), floor), opacity: 1 });
      const body = group(stand); pin(body, { transformOrigin: '50% 100%' }); set(body, { scale: tall(place) });
      rect(-7, -top, 14, top, cls, body);
      return { stand, body };
    };
    const bars = [0, 1, 2, 3, 4].map(place => bar(place, 't-ink'));
    const green = rect(-7, -top, 14, top, 't-lit', bars[4]!.body); set(green, { opacity: 1 });
    const fresh = bar(4, 't-lit');
    // Every track starts on the same instant, so every mark changes places on it.
    bars.forEach(({ stand, body }, place) => { to(stand, 'translate', 0, move, px(at(place - 1), floor), IO); to(body, 'scale', 0, move, tall(place - 1), IO); });
    to(bars[0]!.stand, 'opacity', 0, .45, 0, LIN);
    to(green, 'opacity', 0, .45, 0, SOFT);
    // The new bar waits until the last one has cleared its place.
    jump(fresh.body, 'scale', 0, '1 0'); to(fresh.body, 'scale', rises, grow, '1 1', OUT);
    to(halo, 'opacity', 0, .3, 0, LIN); to(halo, 'opacity', rises + .04, .25, 1, LIN); to(halo, 'opacity', rises + 1.1, .9, .6, SOFT);
    jump(halo, 'translate', rises, px(0, floor)); to(halo, 'translate', rises, grow, px(0, floor - top + 10), OUT);
    to(reached, 'opacity', rises + .44, .2, .85, LIN); to(reached, 'opacity', rises + .64, 1.5, 0, SOFT);
  } },
};

/** A window as markup, drawn where its loop begins: the inside of its `<svg>`. */
export const renderProof = (kind: ProofKind): string => render(kind, SCENES[kind]);
/** Starts the loop on a window already in the page, and returns its animations so the page can pause them. */
export const playProof = (svg: SVGSVGElement, kind: ProofKind): Animation[] => play(svg, kind, SCENES[kind]);

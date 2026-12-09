/** The homepage's timelines (Figma 121:152 and 250:717; owner brief §8; polish brief, 5 Oct 2026, for the answer
 * ribbon). The named easings, the common durations and the page field are the site's (motion/timelines.ts), re-exported
 * here for the homepage's scripts. Timings are milliseconds. */
import { easing, timing, fieldTimeline } from '../../../motion/timelines';
export { easing, timing };
/** The hero's arrival (hero review, 22 Oct 2026; the scroll-motion brief, 29 Oct 2026; owner, 10 Nov 2026). The art's layer
 * (`field`) fades in briefly and the floor builds itself (`floor`, hero-floor.js): from `delay` after its first frame a
 * wave of light runs out from the block over `build`, and the loop starts at `phase`. The text values here (`lines`, `copy`,
 * `actions`, `underline`) are the arrival without the page veil, where the headline and the support line are visible from the
 * first paint and only rise 8 px, since on phones the support paragraph is the Largest Contentful Paint (measured) and a fade
 * held it back. Behind the veil, and on a replay, page-intro.css stages the text after the floor instead and overrides those
 * delays; `underlineOut` and `scrollCue` apply to both. hero-arrival.js ends the arrival after 3.8 s. */
export const heroTimeline = {
  lines:[{start:0,end:280},{start:40,end:320},{start:80,end:360}], copy:{start:120,end:400}, actions:{start:420,end:720},
  underline:{start:280,end:800}, underlineOut:{start:2600,end:3100}, underlineHover:320, field:{start:120,end:520},
  floor:{delay:160, build:1500, phase:.1},
  /** The hero's art (hero-art.js): on an arrival the scene builds itself over `build`, `delay` after the page's intro. */
  art:{delay:160, build:1400},
  /** Scroll cue: fades in once the underline has gone, then loops until the page scrolls. */
  scrollCue:{start:3100,end:3500,cycle:2400},
} as const;
/** One-time answer ribbon: a Green band sweeps under the statement. */
/** Each word of the statement rises `rise` em into place, in Navy, as the
 * ribbon's front reaches it (owner, 6 Oct 2026: the text should move too). */
export const ribbonTimeline = { threshold: .6, duration: 900, edgeFade: 180, word: { duration: 420, rise: .45 } } as const;
/** `stepStagger` / `stepDuration`: a picked stop's figure parts (blog rows, tiles, gates, callers) land in turn. `evidence` timed the Moon Fork's bars on a pick; their draw is now part of the figure's own loop (Roadmap.astro). */
export const roadmapTimeline = {track:1000,stopStagger:110,stopDuration:320,evidence:850,stepStagger:90,stepDuration:360} as const;
/** Use cases (owner, 25 Oct 2026): each case is a product card that waits, gets its answer
 * and acts (use-cases.js, which gets this and `easing` written in). A pick draws the 2 px Green line from the
 * tab over `link`, fades the shown case out over `out` and the picked one in from `at` over `in`.
 * Each card loops (owner, 28 Oct 2026: "all animations should be going in a loop"), keyed by `loop` on one
 * `cycle` that opens and closes on the finished card, from when `threshold` of the stage is in view. The reset
 * is soft, never a cut (owner, 28 Oct 2026): every part but the status chip dims to `dim` over `fade`; from
 * `reset` each finished value fades out over `resetOut`, and the first state fades in over `resetIn`, where
 * Asked grows in from `statusFrom` scale and a Paper ring lights it over `glow`, `swapIn` later. A
 * pick, or a press on the case shown, starts the case where its finished values are gone (`reset` +
 * `resetOut`); a press dips its card out over `out` and back in over `in` first.
 * Then one part is lit at a time (owner, 28 Oct 2026: "our eyes are not going to where it should be going"),
 * each change of light over `light`, centred on its moment: at `focus` the app's part lights and the chip
 * steps back to `past`, and the app's part plays; at `reported` the light moves to Augur Lituus, the app's part
 * steps back to `past`, and a 2 px line fades in over `waitIn`, `waitIn` after the report, and fills until
 * `final`; at `final` the Yes turns Green and its seal grows in, with its check, from `swapIn` over `seal`; at
 * `paid` the app's part lights again and acts; from `rest` everything is back up, and the finished card holds
 * to the end of the cycle (2.3 s). The report stays open to challenge for 3 s, from `reported` to `final`: time to
 * read the answer and its status ("Yes", "Reported", "Open to challenge") at 0.3 s a word plus 1.5 s; 2 s was too quick. A rising price slides `slide` percent up as it rises; a word swaps in place,
 * the old one gone over `out` before the new one is in by `in`. Transform and opacity only, so the loop runs
 * off the main thread (the check's stroke no longer draws: drawn on every cycle, it restyled every frame).
 * The market card (owner, 26 Oct 2026, "Split it is") plays the whitepaper's order (§4.5): the price's digits
 * climb a step at each of `ticks` (to 99¢: consensus, not settlement), and it pays at `paid`. The insurance card,
 * a relay (owner, 28 Oct 2026, "Relay it is"), adds `relay`: the flight's leg lights and its stop comes in at
 * `depart`, and its stretch of line runs Paper from `focus` to the last of `ticks`, when it lands; at `reported`
 * Augur Lituus's stop comes in with a Paper Yes, and the next stretch fills Pewter until `final`, when the stop
 * becomes the seal; from `paid` the line runs Green to the cover over `pay` (travel easing), and `arrive` after
 * `paid` the cover's stop fills and "Paid" comes in. The DAO card, a switch (owner, 29 Oct 2026, "implement the
 * Switch into /melo"), adds `switch`: at `close` the vote has Passed and the go-live switch slides on over
 * `slide` (travel easing), its knob and ring turning Paper (`close` comes before the market's last tick, so Passed
 * is read before the light moves on). Augur Lituus, the larger part, shows both answers: at `reported` Yes's
 * ring lights, the line for the day it's open to challenge fills until `final`, then the Green sweeps across
 * Yes over `in`, its checked label shows `pick` later, and No steps back to `other`. At `paid` the switch slides
 * back off over `slide`, its knob turning Green halfway, and the status turns to Blocked. The query's status chip
 * comes in from `statusFrom` scale. */
export const useCaseTimeline = { threshold:.6, link:240, out:160, at:160, in:320, swapIn:120, statusFrom:.92, loop:{ cycle:12000, fade:600, reset:400, resetOut:300, resetIn:400, out:200, in:520, light:400, dim:.35, past:.5, slide:55, glow:1400, focus:1400, ticks:[1800, 2400, 3000], reported:4400, waitIn:280, final:7400, seal:420, paid:8200, rest:9300 }, relay:{ depart:1200, pay:640, arrive:560 }, switch:{ close:2600, slide:480, pick:240, other:.4 } } as const;
/** How it works on /2/ (owner, 25 Oct 2026, item 4: "build A on /2", four steps over one stage; how-path.js,
 * which gets this, `easing` and how-scenes.ts's acts written in). Steps are picked by press or key, never hover
 * (owner, 26 Oct 2026). A pick swaps the stage: the shown step fades out over `out` and the picked one fades in from
 * `at` over `in`; on every pick its scene acts from `pick`. Each act's own timing (the magnet, 26 Oct 2026) lives
 * with its drawing in how-scenes.ts. The links between the two steps draw in order (29 Oct 2026), each over `rail`
 * (draw), `railStagger` apart, one run: forward top to bottom, each square lighting (opacity .3 and 60% to full,
 * newcomer) over `light` from `lightAt` into the link that reaches it; back bottom to top, the picked square lighting
 * at once. The words never move.
 * The entrance follows the section's reading order (scroll-motion brief, 29 Oct 2026): the heading's "paid" draws over
 * `underline` (draw), once per tab session, once `threshold` of the heading is in view and the section's lead has
 * landed; then, once `revealTimeline.ready` of the stage has stayed on screen for `revealTimeline.dwell` and, while the
 * heading is in view, "paid" is in, the shown step's scene acts. The scene acts each time the stage comes on screen, a
 * reload included, waiting on its first frame until then (owner, 29 Oct 2026: the "ask" animation should "start
 * automatically … when the user scroll gets to them"). (A walk down the steps was tried and cut: moving light through
 * the steps while the stage stayed on Ask read, in two cold reads, as a stepper that had lost its content or as focus
 * moving by itself.)
 * Opening the example: its four sentences rise `rise` px and fade in over `row` (settle), `stagger` apart (0.65 s
 * in all). Closing is instant.
 * The walk (6 December 2026): each step holds `read` ms after its scene has acted, then the next is picked.
 * Holding $REP? (melo, 9 Dec 2026: "Holding rep? then the earn rep appears over it like the holding rep disappears"):
 * the question stands alone `askHold` ms once its line is above `swapLine` % from the screen's foot (or once the card
 * has landed, when the section reveal brought it in). Then it rolls over like a flap board: each word rises a line
 * out of sight as its answer's word rises a line into its place, fading as they go, over `swapRoll` (travel), the
 * second word `swapStagger` after the first, so no two words ever cross. */
export const howPathTimeline = { askHold:1100, swapLine:15, swapRoll:600, swapStagger:80, read:4200, threshold:.6, underline:560, out:160, at:160, in:320, pick:200, rail:360, railStagger:360, lightAt:300, light:280, rise:8, row:320, stagger:110 } as const;
/** Section reveal on the review copies (owner, 29 Oct 2026: "content should appear little by little while scrolling";
 * the scroll-motion brief; reveal.js, which gets this, `easing` and `timing.panel` written in). Each [data-reveal]
 * group armed below the fold settles in once, when its top passes `line` of the screen: it fades in as it rises `rise`
 * px over `timing.panel` (the heading `headingRise` over `heading`), on the settle curve, `stagger` after the group
 * before it in its section and `itemStagger` between the cards of one row, so a section lands within about 700 ms. A
 * section's own scene (How it works' scene, the roadmap's track) starts once `ready` of it has stayed on screen for
 * `dwell`, so a fly-by (End, a jump) never spends it off screen, and the lead above it has landed. */
export const revealTimeline = { line:.9, heading:400, headingRise:12, rise:8, stagger:80, itemStagger:60, ready:.9, dwell:120 } as const;
/** The hero's field (hero-field.js): the page field's grid, density, colours and square size, carried into the hero,
 * plus its light: a square `reach` (px) round a fine pointer, where squares grow by up to `lift` px, brighten by
 * up to `glow` (Paper) or `greenGlow` (Green) and lean up to `pull` px towards it, fading behind it over `fade`
 * seconds; ripples from the art run out at `rippleSpeed` px/s, `rippleWidth` px wide, for `rippleLife` seconds;
 * every `twinkleEvery` ms one lit square brightens and dims over `twinkle` seconds. */
export const heroFieldTimeline = { grid:40, offset:20, margin:fieldTimeline.margin, density:fieldTimeline.density, green:fieldTimeline.green, steps:fieldTimeline.steps, paperOpacity:fieldTimeline.paperOpacity, greenOpacity:fieldTimeline.greenOpacity, size:3, reach:190, lift:3, glow:.42, greenGlow:.7, fade:.9, pull:6, rippleSpeed:620, rippleWidth:42, rippleLife:2.2, twinkle:1.6, twinkleEvery:700 } as const;

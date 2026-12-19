# Verification

Dated checks, newest first, with what each did and did not cover. A check is evidence for the revision it ran against, not for later changes. Use relevant checks for each change and state their limits; a build alone does not establish readiness. No test suite has been added or run.

## Not yet checked

- Phone layouts on a real phone, and Safari or any other WebKit browser.
- No-JavaScript behavior in a browser with JavaScript turned off, including the `<noscript>` navigation fallback.
- How each motion scene looks under reduced motion, and animation playback in other browsers.
- Print preview, page breaks and print colours.
- Full accessibility: text over images or gradients, hover and focus states, non-text contrast, screen readers, forced colors, 200% zoom and light scheme; the full keyboard tab order below the first section.
- Page performance in the field: only lab runs (Lighthouse) so far.
- The newsletter form against a deployed `augur-forms` Worker and remote D1 database; it has been checked only locally (29 October 2026).
- The contact form against Proton's real SMTP server and a deployed `augur-forms` Worker; it has been checked only locally, with the `log` provider and a fake SMTP server (29 October 2026).
- Live inspection of the Figma file, and a visual-conformity audit against it. Hover, focus, error, reduced-motion and responsive states need browser checks before conformity with the design is claimed.

## 6 December 2026: $REP, the burn sentence as a note

Checked the change on `next` at `1fd22064` on the dev server, in headless Chromium driven by Playwright.

- `/rep/` answers 200 and its 25 module scripts 200.
- At 320, 390, 768, 1024, 1440 and 1920 px the note's bar stands where the lead and the squares start (x 676 at 1440 px, 473 at 1024 px), and at the tile's edge from 768 px down. Its height is unchanged where it was measured before the change: 52 px at 1440 and 1024 px, 78 px at 390 px.
- axe on `/rep/` at 390 and 1440 px: no violation.

Not checked: the built site, Firefox and Safari.

## 6 December 2026: launch readiness of `next`

Checked `next` at `fe29b0f1` (built from the tree of `82a279bb`; the later commit changes records only) with `npm run build` (exit 0, no warnings), served through a compressing server, in headless Chromium and Firefox driven by Playwright, and the live www.augur.net; the evidence is in `.claude/launch-review/launch/` (git-excluded).

- Layout at 320, 390, 768, 1024, 1440 and 1920 px on 17 pages: every count equal to the morning's run (entry below); no page wider than the screen and no console error except the 404 page's own request.
- axe on every page at 390 and 1440 px: no violation. The keyboard walk's stops without a ring of their own are the FAQ questions, the post cards and the homepage's three doors, whose ring is drawn on the card around them.
- Firefox 159, all 17 pages at 390 and 1440 px, scrolled to the foot: no console or page error, no failed request, no sideways scroll. How it works at 1440 px: the three joins between steps and the wrap-around back to the first step differ by 0 pixels.
- Lighthouse, median of three, the pages changed today: on a phone Home 96 (97 in the entry below: total blocking time 107 ms against 50, largest paint unchanged at 2.55 s), About 99, Contact 100; 100 on all three with the desktop preset; accessibility, best practices and SEO 100. The homepage's hidden How it works and Use cases panels run no animation.
- Metadata over `dist/`: 48 pages, no broken internal link or anchor; the same notes as the entry below.
- External links, 73: 69 answer 200 to a plain request. CoinDesk (429) and The Defiant (403) refuse scripts and open the cited article in a browser; the whitepaper PDF (429 after a burst of requests) exists at the linked path, by the GitHub API. The Wall Street Journal (401) was not opened.
- `node scripts/check-launch.mjs http://127.0.0.1:8787` against `npx wrangler dev`: 70 pass, 2 skipped, 3 fail: the supply snapshot, which the Pages workflow regenerates on every deploy.
- www.augur.net is served by this repository's GitHub Pages site: custom domain set, HTTPS enforced, the hourly deploys of `main` succeeding. `main` is `f0b7589b` (28 November), 212 commits behind `next`. augur.net answers 301 to `https://www.augur.net/`; the old repository has no custom domain. `node scripts/check-launch.mjs https://www.augur.net`: 61 pass, 6 skipped (the headers Pages does not send), 8 fail: the removed `/learn/` pages, which `main` still serves. `dist/` of `next` holds a refresh page to `/faq/` for each of them and no `/learn/how-augur-answers-a-question.md`.
- The live pages carry the GA4 snippet. The token address on `/rep/` is the one in www.augur.net's `/api/supply/meta.json` (`REPv2_Yes_1`).
- No code name, "lorem", "TODO", "TBD" or "undefined" in `dist/`.

Not checked: Safari or any WebKit browser (Playwright's WebKit is installed but does not start on this machine, which lacks its system libraries) and a real phone; the Pages build on Node 22 (built here on Node 26; no feature newer than Node 22 found in `src/` or `scripts/`); GA4 Realtime; the forms (switched off); the Wall Street Journal link.

## 6 December 2026: launch polish after the owner's decisions

Checked `feat/launch-polish` at `b4c44b86` (cut from `next` at `7376e515`), with the owner's decisions of the morning applied ([decisions](decisions.md#6-december-2026)), with `npm run build` (exit 0, no warnings), served as built and through a compressing server, in headless Chromium driven by Playwright, with the instruments of the entry below; the evidence is in `.claude/launch-review/final/` (git-excluded).

- Lighthouse, median of three: performance on a phone Home 97, Products 100, $REP 100, About 99, and 100 on all four with the desktop preset; accessibility, best practices and SEO 100 on all four; no layout shift.
- Layout at 320, 390, 768, 1024, 1440 and 1920 px on 17 pages: no page wider than the screen and no console error except the 404 page's own request; the same flags as the entry below.
- axe on every page at 390 and 1440 px: no violation. The keyboard walk on the homepage gains the three tenet scenes and the roadmap's evidence figures, which can now be paused; each shows a ring.
- Pausing a figure: on `/rep/` (the history by click, the cost tiles by keyboard), `/about/` (a tenet scene, the test bench), `/products/` (the phone, the rolling answer, the How it works stage, the causes, the fork picture) and `/` (a tenet scene), a click or Enter holds the figure for 4 s and it plays on from where it was; no console error.
- `node scripts/check-launch.mjs http://127.0.0.1:8787` against `npx wrangler dev`: 70 pass, 2 skipped, 3 fail, the supply snapshot behind www.augur.net, which is refreshed at cutover ([decisions](decisions.md#6-december-2026)). The new check of `/favicon.svg`'s caching passes.
- Metadata over `dist/`: every description outside 100–165 characters is a post's own summary (eight); one warning, the homepage's Community door without a ↗, is the arrow drawn as an icon.
- No code name in `dist/` or `public/`.

Not checked: as in the entry below, and Firefox was not run again.

## 6 December 2026: launch polish, final measurements

Checked `feat/launch-polish` at `f1110c7f` (cut from `next` at `7376e515`) with `npm run build` (exit 0, no warnings), served as built and through a compressing server, in headless Chromium driven by Playwright; the evidence is in `.claude/launch-review/after/` (git-excluded), against the same instruments' run on `next` in `.claude/launch-review/baseline/`.

- Lighthouse, phone, median of three: performance Home 94 → 97, Products 92 → 100, $REP 99 → 100, About 99 → 99; accessibility, best practices and SEO 100 on all four; the other eight pages measured 100 throughout, except the 404 page's SEO 63 (its `noindex`).
- Layout at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px and 844 × 390, on 17 pages: no page wider than the screen (one before: $REP at 320 px). The overlap flags are closed FAQ answers, a clamped blog line and hidden states of self-playing figures.
- axe on every page and state: no critical or serious violation (six before). Keyboard walk at 1440 px: every stop has a ring on itself or on the card around it. One `<h1>` on every page.
- Eleven entry cases per main page (first visit, slow network, reload, Back, section link, fast scroll, hidden tab, resize, no JavaScript, reduced motion, phone): worst layout shift Home 0, Products 0.014 (the How it works oracle box at 390 px while scrolling; 0.016 on `next` with the same run), $REP 0, About 0.002. Section links land with the heading 24–56 px from the top.
- Reduced motion: viewport captures 3 s apart are identical on every main page (About's full-page captures differ by a pixel where the capture resizes the window).
- Console errors and failed requests on the dev server, all 17 pages at 390 and 1440 px, scrolled to the foot: none. Firefox, the six main pages at 1440 px: no error, no sideways scroll.
- Loops: off screen, every About scene is paused except a proof window still partly on screen; a hidden tab draws 0–2 frames a second. Every easing is a named curve or a commented exception.
- `node scripts/check-launch.mjs http://127.0.0.1:8787` against `npx wrangler dev`: 69 pass, 2 skipped, 3 fail: the committed supply snapshot (6,546,759.71) is behind www.augur.net (6,546,979.70); refresh it at cutover ([deploy guide](../guides/deploy.md#refresh-the-rep-supply-snapshot)).
- Metadata over `dist/`: titles unique and within 60 characters; 14 descriptions outside 100–165 characters (the FAQ and blog index as the owner chose them, eight posts' own summaries, Contact, Brand and Whitepapers).
- No code name in `dist/` or `public/`.

Not checked: Safari or any WebKit browser; a real phone, a screen reader, 200% zoom and a light scheme; `astro check` (not installed); the forms (switched off); external links that refuse automated requests; the site as deployed to Cloudflare.

## 4 December 2026: the $REP hero without words, Green and red

Checked the working tree of `feat/rep-hero-halftone` (from `next` at `9477f3de`) with the second build of the day, against the dev server, in headless Chromium filmed in real time over the DevTools protocol, and in the Claude desktop app's browser pane (Chromium). This build replaces the one in the next entry.

- The loop at 1440 px (the picture 580 px), filmed for 16 s: five cubes and then ten drop in, both rows Paper; after the pause the wave turns the truth Green and the lie red; four cubes cross, red in the air and Green as they land; the fifth stays red and fades; the truth bounces, holds, fades, and the next round begins. No words or numbers are drawn.
- At 375 px with a device scale of 2 (the picture 327 px), filmed for 13 s: the same sequence, each cube about eight cells to an edge with its seams whole, the truth's stack clear of the picture's edges.
- Under reduced motion at 375 px, frames a second apart were identical and showed the four across in Green and the fifth red.
- The still was rendered again from the same code (580 px, device scale 2) and seen: the same frame on Navy, 84,670 bytes.
- The browser pane's console showed no error on loading `/rep/`.

Not checked: `npm run build` and `astro check`; widths between 420 and 1024 px other than the pane's 460 px; the pointer, the drag and the click that replays the verdict, in any browser; scripts turned off and print (the still is in the markup and print shows it, by reading the code); Safari, Firefox, a real phone and a screen reader.

## 4 December 2026: the $REP hero in squares

Checked the working tree of `feat/rep-hero-halftone` (from `next` at `9477f3de`) against the dev server, in headless Chromium filmed in real time over the DevTools protocol, and in the Claude desktop app's browser pane (Chromium).

- The loop at 1440 px (the picture 580 px), filmed for 13 s: "No" and its five cubes, "Yes" and its ten, the numbers counting (30 to 42, 15 to 0), four cubes crossing and the fifth fading, "No" sinking to a trace, the truth turning Green, the hold, the fade and the next round.
- At 375 px with a device scale of 2 (the picture 327 px), filmed for 14 s: each cube about eight cells to an edge, its seams whole; "Yes" clear of the picture's top edge with three layers under it; both numbers whole inside the picture.
- Under reduced motion at 375 px, four frames a second apart were identical, and showed the settled picture.
- The still, rendered again from the same code at 580 px with a device scale of 2, was byte for byte the file in `public/images/rep/hero-stakes.webp`.
- The browser pane's console showed no error on loading `/rep/`.

Not checked: `npm run build`; widths between 420 and 1024 px other than the pane's 460 px; the pointer, drag and click on a real device; scripts turned off and print (the still is in the markup and print shows it, by reading the code); Safari, Firefox, a real phone and a screen reader.

## 28 November 2026: "Two ways to hold $REP." as two tiles, one over the other

Checked the working tree of `feat/new-rep-page` at `388cdcc` with the day's changes applied, in the Claude desktop app's browser pane (Chromium) against the dev server. This build replaces the open figure in the next entry; the band under it is unchanged. The loop's timing was read by pausing its animations and setting them to chosen moments.

- `npm run build` produced 44 pages.
- Alignment, measured at 1440 px: the two tiles are 659.4 px wide and 236 px tall, 4 px apart, and start at 669.6 px, where the lead of the band under them starts. In both, the phrase starts 40 px from the tile's left and top edges, the sentence is two lines, and the picture is 156 px square and ends 40 px from the tile's right and bottom edges. The heading starts on the frame's left edge (96 px) and its baseline is on the first phrase's to within 0.4 px (at 1280, 1100 and 1024 px to within 0.4 px too). The part is 668 px tall.
- Other widths, measured: at 1280 px the tiles are 622.8 by 232.8 px; at 1100 and 1024 px the squares are 20 px and the tiles 538.2 by 182 px and 494.7 by 177.4 px. At 820 px the heading stands over the tiles, which are 741 by 205.2 px. At 375 px the tiles are 327 by 302 px, 8 px apart, with the picture under the words. At every width the picture's distance from the tile's right and bottom edges equalled the phrase's from its left and top, except at 375 px where the picture is on the left. The document was no wider than the screen at any of them. Seen in screenshots at 1440, 1100, 820 and 375 px.
- The loop, eight seconds, in the first tile only: the rewards whole at the start, half faded at 0.28 s and gone by 0.42 s; the first square back at 1.04 s and one more every 0.24 s, turn by turn from the foot up, to the tenth at 3.2 s; whole from then to the end. Nothing in the second tile moves.
- The part holds 31 words, the band 51 and `main` 579, by a plain count of the built page's text.

Not checked: the loop watched in real time; reduced motion and scripts turned off in a browser (the markup is the finished picture and every animation is inside the no-preference query, by reading the code); keyboard order; print; forced colours; Safari, Firefox, a real phone and a screen reader.

## 28 November 2026: "Two ways to hold $REP." as one open figure, and the statement alone on the band

Checked the working tree of `feat/new-rep-page` at `388cdcc` with the day's changes applied, in the Claude desktop app's browser pane (Chromium) against the dev server. This build replaces the one in the next entry. The loop was seen running once in a screenshot (the rewards cleared, at 820 px); its timing was read by pausing its animations and setting them to chosen moments.

- `npm run build` produced 44 pages.
- Alignment, measured at 1440 px: the staircase starts on the heading's left edge (96 px) and its squares are 45 px with 4 px gaps, ten across (486 px) and five high (241 px). Both phrases and both sentences start at 669.6 px, where the lead of the band under them starts. The middle of each phrase's capitals is on the middle of its row of squares to within 0.3 px: "Take part." on the top step and "Just hold." on the level row. Each sentence is one line; the second ends 41 px under the staircase's foot. The part is 570 px tall and the band under it 315 px.
- Other widths, measured: at 1280 px the squares are 43 px, at 1100 px 36 px, both with one-line sentences; at 1024 px 33 px and at 820 and 768 px (two equal columns) 31 and 29 px, with two-line sentences that end 48, 40 and 32 px over the second phrase. At 600 and 375 px the three stand in a column (taking part, the staircase, just holding) with squares of 44 and 29 px. Squares were whole pixels at every width, and the document was no wider than the screen at any of them. Seen in screenshots at 1440, 1100, 820 and 375 px.
- The loop, ten seconds: the rewards whole at the start, half faded at 0.35 s and gone by 0.52 s; the first square back at 1.1 s and one more every 0.2 s, turn by turn from the foot up, to the twentieth at 4.9 s; whole from then to the end.
- The part holds 31 words, the band 51 and `main` 579, by a plain count of the built page's text.

Not checked: the loop watched in real time from start to end; reduced motion and scripts turned off in a browser (the markup is the finished picture and every animation is inside the no-preference query, by reading the code); a browser without CSS `round()`, where the squares fall back to unrounded sizes; keyboard order; print; forced colours; Safari, Firefox, a real phone and a screen reader.

## 28 November 2026: the band, "Two ways to hold $REP." over "$REP is not a passive asset."

Checked the working tree of `feat/new-rep-page` at `388cdcc` with the day's changes applied, as the band stood after the two ways were put back over the statement, in the Claude desktop app's browser pane (Chromium) against the dev server. The pane was hidden, which holds the page's loops, so the one loop was not watched in time: its animation was paused and set to chosen moments, and the page's computed styles read at each.

- `npm run build` produced 44 pages.
- Alignment, measured at 1440 px: the two boxes are 614.5 px wide and 184 px tall, 4 px apart. In both, the phrase's first letter (from the font's own metrics) and the sentence start 40 px from the box's edge, the phrase 40 px from its top; the bar starts 374.5 px from the edge, is 200 px long (156.8 px of stake, 39.2 px for the reward's place) and ends 40 px from the box's far edge. "or" stands on the middle of the gap. The statement under them starts 80 px lower; its heading starts on the frame's left edge and its sentences at 573.6 px from it, where the leads elsewhere on the page start. The band is 675 px tall.
- The loop: the reward whole at the start, gone at 0.5 s, drawn again from 0.7 s (0.09 of its length at 1.2 s, 0.85 at 1.7 s) and whole from 2.4 s.
- At 1100 px each box is 492.5 by 229 px with the bar under the words, and the band 686 px; at 820 px the boxes are 369 by 211 px and the band 654 px; at 375 px the boxes stand one over the other, 327 by 202 px each and 8 px apart with "or" on the gap, and the band is 986 px. Seen in screenshots at 1440, 1100 and 375 px. The document was no wider than the screen at 1100, 820 and 375 px.
- The band holds 86 words and `main` 578.

Not checked: the loop running in real time; reduced motion and scripts turned off in a browser; keyboard order; print; Safari, Firefox, a real phone and a screen reader.

## 28 November 2026: the earning bars' colours named

Same tree and pane. At 1440 px, in both tiles, "Stake" with a Paper square starts on the bar's left edge (40 px from the tile's edge) and "Reward" with a Green square ends on the bar's right edge (574.5 px); the amounts read 15 and +2.5 $REP, and 30 and +12 $REP. Both tiles are 333 px tall. Seen in one screenshot. Not checked at other widths.

## 28 November 2026: what the introduction's amounts are for

Same tree and pane. At 1440 px "for lying" and "for telling the truth" are set at 30 px and "$REP" at 24 px, in Paper; each starts 40 px from its tile's edge, from the font's own metrics, as the amount's sign does. Both tiles are 381 px tall, and the words end 40 px over the tile's bottom. Seen in one screenshot. Not checked at other widths.

## 28 November 2026: the fee figure's burned squares

Checked the working tree of `feat/new-rep-page` at `388cdcc` with the day's changes applied, in the Claude desktop app's browser pane (Chromium) against the dev server. The pane was hidden, which holds the page's loops, so the loop was not watched in time: its animations were paused and set to chosen moments, and the page's computed styles read at each. After that check the drift of the burned squares' lines was removed at the owner's request; the build was run again and the lines' rule confirmed to carry no animation.

- `npm run build` produced 44 pages.
- At rest, seen in a screenshot at 1440 px: one Green square and five outlines ruled with slanting lines; the key's "Burned" mark is ruled too.
- The loop, moment by moment: 2.5 with one Green square at the start; 7.5 with three at 2.9 s; 15 with six from 6.6 s to 9.2 s. Then the burn back: at 9.35 s the sixth square's Green is cut away from below by 76%; at 9.45 s the amount is 12.5 and the fifth is being cut; then 10 at 9.7 s, 7.5 at 9.85 s, 5 at 10 s and 2.5 from 10.15 s, each as the next square goes; by 10.3 s only the first square is Green.
- One frame of the burn back was seen in a screenshot, at 9.75 s: two squares Green, the third with its lines showing at the foot, the fourth a strip of Green at its top, the last two ruled.
- The console showed no error or warning.
- At 375 px, seen in a screenshot at rest: the six squares are 43 px, the five burned ones ruled, and the document was no wider than the screen.

Not checked: the loop running in real time; 1100 and 820 px; reduced motion and scripts turned off in a browser; print and forced colours, for which the ruling has rules of its own.

## 28 November 2026: the $REP page's two roles

Checked the working tree of `feat/new-rep-page` at `388cdcc` with the simplification and the new first part applied, as that part stood after its eighth build (two equal tiles; in each, one signed amount over a few words), in the Claude desktop app's browser pane (Chromium) against the dev server.

- `npm run build` produced 44 pages.
- Alignment, measured at 1440 px: both tiles are 614.5 px wide and 362 px tall; in both, the word starts 40 px from the tile's top, the text 140 px and the figure 228 px, and the figure ends 40 px over the tile's bottom. From the font's own metrics, the word's capital and the amount's sign both start 40 px from the tile's edge, where the words under the amount start too. The amounts are set at 63.4 px.
- Seen once at 1440 px, at rest: "−15 $REP" over "for lying" in the colour of a loss, "+12 $REP" over "for telling the truth" in Green.
- The steps the loop draws, read from the markup: 0, −3, −6, −9, −12 before −15, and 0, +3, +6, +9 before +12. The loop itself was not watched: the pane was hidden during this check, and a hidden page holds its loops.
- The tiles are 492.5 px wide and 315 px tall at 1100 px, 369 by 306 px at 820 px (side by side), and 327 by 283 px each at 375 px (one over the other). The document was no wider than the screen at those three widths; no screenshot was taken at them.
- The console showed no error or warning. The part holds 45 words and `main` 624, counted at 375 px.

Not checked: the loop in motion; reduced motion and scripts turned off in a browser; keyboard order; print; Safari, Firefox, a real phone and a screen reader.

## 27 November 2026: the $REP page's parts simplified

Checked the working tree of `feat/new-rep-page` at `388cdcc` with the simplification applied, in the Claude desktop app's browser pane (Chromium) against the dev server.

- `npm run build` produced 44 pages.
- Looked at the hero, the fee, earning, the fork, the token history and the contract at 1440 px, and at the changed parts at 1100, 820 and 375 px. The document was no wider than the screen at 1100, 820 and 375 px. At 1440 and 1100 px the right side of the fee tile and of the Moon Fork's sheet start on the same x as the lead above them (670 and 499 px).
- The fee's loop was watched at rest (2.5 $REP, one Green square), at 10 $REP (four) and at 15 $REP (six), and seen to return to 2.5. The page's text holds one amount: the later ones are drawn from `data-n`.
- The token history was watched until its loop had finished at 1440 and 1100 px: the Green line ends at the card's edge, the card's top stands on the years' top, and the losing copy stands clear below it.
- The console showed no error or warning.
- `main` holds 580 words at 1440 px, down from 716 (765 with the disclosure that was removed).

Not checked: reduced motion and scripts turned off in a browser (the markup is the resting picture and every loop is written under `prefers-reduced-motion: no-preference`, but neither state was looked at); keyboard order; print; Safari, Firefox, a real phone and a screen reader. The whitepaper was not read again: the amounts are those already checked below, and the new sentences restate them.

## 27 November 2026: the Products page rebuilt and revised

Checked on `feat/new-product-page`, with the rebuild and its three revisions uncommitted on top of `f4076d2`. `npm run build` completes with 44 pages; the built `/products/` contains no code name and links `/products.md`. The other checks ran against the dev server in headless Chromium 158, driven over the DevTools protocol, not against the build, and on the draft route the page was built on before it was swapped in; after the swap only the response code and the section ids were read. The lines below were written for the third revision; the fourth (27 November: five parts, the four steps merged into the figure) is covered by the last line.

- **Layout.** Full-page screenshots at 1440 and 390 px wide. The page does not scroll sideways at 1440, 1100, 1024, 768 or 390 (`scrollWidth` equals the viewport width). 1100, 1024 and 768 were measured, not looked at.
- **The motion animations.** Filmed in real time: a stake falling onto its stack, and the losing side's squares crossing to the winning stack at settlement. After the crossing no square keeps an inline style, whether the buttons are pressed at once or 0.9 seconds apart.
- **The dispute figure.** By script: six challenges reach the fork state, which opens the fork disclosure, lights the third rule and shows its three frames. The settled state was photographed 2.6 seconds after "Let it stand".
- **The cost slider.** Set by script to both ends and the middle; the figures read back as expected ($10M: $13.4M to win $1M, a loss of $12.4M; $100M: $134M, $10M, $124M; $1B: $1.34B, $100M, $1.24B). It was not dragged with a pointer or moved from the keyboard.
- **No JavaScript.** One full-page screenshot at 1440: the hero shows a finished card, the comparison pictures and the four frames are at rest, the dispute shows one finished dispute with no buttons, and the cost shows its $100M what-if with no slider.

- **Keyboard, on the live route.** Tab reaches the three example squares, "Challenge" and "Let it stand", the fork disclosure, the slider and "Read the whitepaper", in that order. The focus rings were not photographed on this revision.
- **Reduced motion, on the live route.** With `prefers-reduced-motion: reduce` emulated, "Let it stand" starts no crossing (no square is marked as crossing), and two frames of the comparison board taken 2.2 seconds apart are identical. That the falling stakes stay off was read from the code, not observed.

- **Fourth revision, five parts.** On the draft route: the page measures 361 words in `main` and does not scroll sideways at 1440, 1024, 768 or 390; full-page screenshots at 1440 and 390 and one no-JavaScript screenshot were looked at; by script, the four steps light in order (answer, challenge, final), six challenges reach the fork and open its disclosure, and no square keeps an inline style afterwards. On the live route after the swap: the five section ids are present, 19 animations run while a stake falls, and a settled dispute leaves no inline style. Keyboard order and reduced motion were not re-checked on this revision.

- **Fifth revision, one thing at a time (27 November), on the live route.** `main` measures 351 words; the page does not scroll sideways at 1440, 1024, 768 or 390. Filmed: the comparison's pictures playing one after another, and one square crossing from the losing stack to the winning one at settlement. By script: the last stake's rule line reads "One more challenge and it forks.", the next challenge opens the fork, and afterwards no crossing square and no inline style is left. Under emulated reduced motion "Let it stand" creates no crossing square and no transform animation runs. Looked at: a 390 px full-page screenshot and a no-JavaScript screenshot, where each step shows its sentence. Keyboard order was not re-checked.

- **Sixth revision, redesigned sections (27 November).** On the draft route before the swap: full-page screenshots at 1440 and 390 and a no-JavaScript screenshot were looked at; the page does not scroll sideways at 1440, 1100, 1024, 768 or 390; the stepper was photographed on each of its four steps, and by script it moves to any step in any order (final, ask, challenge, answer) with the matching status line and no inline style left behind; the lost $REP crossing at the last step was filmed; the cost slider read back $10M, $350M, $1B and $100M with the matching cost, win and loss. On the live route after the swap: the hero's arrival and a section rising into view were filmed; after scrolling the whole page no revealed element is left transparent; under emulated reduced motion nothing is transparent, the stepper stands on its last step and the example arrows still show. Not checked on this revision: keyboard order and focus rings, the cost slider by pointer or keyboard, the hero's example arrows by hand, hover states, print, a real phone, Safari and Firefox.

- **Seventh revision, two products (27 November).** `npm run build` completes with 44 pages; the built `/products/` contains no code name, and the draft route it was built on is gone. On the live route, in headless Chromium over the DevTools protocol: full-page screenshots at 1440, 768 and 390 and a no-JavaScript screenshot at 1440 were looked at (without scripts the query box is answered with its details closed, the steps stand on Final with the fork sentence showing, the cost shows its $100M what-if with no slider, and the forking layer's picture is complete); the page does not scroll sideways at 1440, 1280, 1100, 1024, 900, 768, 600, 390 or 360; `main` measures 489 words. Filmed in real time: an answer being picked in the hero box; the frame moving from the fee row to the first answer as its stake drops; the lost stake crossing to the right answer at Final; the forking layer's base drawing out, Augur Lituus landing and the two open places appearing. Photographed: each of the four steps, the details open at 1440 and 390, the cost section at $100M and $500M. By script: the hero's arrows step through the three examples with the matching answer, description and result, and opening the details stops the turning (still on the same example 7 seconds later). By keyboard: Tab reaches the two example arrows, "Details", the $REP link, the four steps, the slider and the closing's three links, in that order; Enter opens the details and picks a step, each with a visible focus ring; six presses of the right arrow move the slider from $100M to $200M and the figures follow ($268M, $20M, a loss of $248M, spoken as "200 million dollars"). Under `prefers-reduced-motion: reduce`, after scrolling the whole page nothing is left transparent, the steps stand on Final and the frame sits on the final row.
- **Both products named, and the menu entry (27 November).** `npm run build` completes with 44 pages; the built `/products/` contains no code name. In headless Chromium over the DevTools protocol: the hero and the forking layer's opening were looked at at 1440, 768 and 390 (below 600 the two names stand one under the other), and without JavaScript at 1440; the open Products menu was looked at at 1440 (the Augur Lituus card with "The forking layer" and its tagline beside it); the footer and the phone menu list both, by script. The page does not scroll sideways at 1440, 1280, 1100, 1024, 900, 768, 600, 390 or 360. With a real mouse press, and with Enter on the focused link, the forking layer link scrolls the page to the forking layer (at 1440 and 390) and the Augur Lituus link scrolls back so the hero stands under the header in its own place; a page loaded at `#forking-layer` or `#augur-lituus` lands the same way. The link's focus outline is 2 px (computed) and its hover state was looked at. Under `prefers-reduced-motion: reduce` the jump is instant and nothing readable is left transparent. A scripted `click()` on a fresh visit does not complete the jump: the announcement bar, still waiting to drop in, settles itself on the first scroll with an instant scroll of its own height, which cancels the smooth one. A real press or key settles it first, so a reader is not affected. Not checked: the focus ring by eye, a screen reader's reading of the line, the menu below 1024, Safari and Firefox.
- **Overview first section (27 November).** `npm run build` completes with 44 pages; the built `/products/` contains no code name and the draft route is gone (404 on the dev server, absent from `dist`). On the live route, in headless Chromium over the DevTools protocol: the first screen was looked at at 1440, 768 and 390 (below 1024 the tiles stand under the headline; below 600 a tile's kind wraps under its name), the whole page without JavaScript at 1440 (both tiles complete, each opening in place), and the forking layer's opening at 1440; the page does not scroll sideways at 1440, 1280, 1100, 1024, 900, 768, 600, 390 or 360; `main` measures 492 words; the headings are one h1 (the overview's) and six h2. With a real mouse press each tile scrolls to its product's name line (at 1440; the forking layer's also at 390), and Enter on the focused forking layer tile does the same; a page loaded at `#augur-lituus` or `#forking-layer` lands on the name line with the header out of the way. Tab reaches the two tiles first, then the example arrows, "Details", the $REP link, the four steps, the slider and the closing's three links. Filmed on the draft before the swap: the slab drawing out and the block landing on it; the focus ring on the lower tile. Under `prefers-reduced-motion: reduce`, after the whole page was captured, the only transparent elements are the two unpicked answers' ticks and the slider's native input, as designed. Not checked: the tiles' hover states by eye, the headline's lift as it scrolls away, a screen reader, print, forced colors, a real phone, Safari and Firefox.
- **Overview motion (27 November).** `npm run build` completes with 44 pages; the draft route is gone. On the live route, in headless Chromium over the DevTools protocol, with no page errors: the arrival was filmed (the slab drawing out, the block arriving above it and landing; first on the draft, the headline's lines emerging from their masks); once settled no inline style is left on the headline's lines, the tiles or the leg; with the pointer over the Augur Lituus tile it stands 6 px higher and its leg is stretched to the slab; held down, the forking layer tile moves the picture 3 px and on release the page scrolls to the forking layer; Tab to the Augur Lituus tile lifts it and shows its focus ring (on the draft); the 19 parts that start hidden below the fold are all shown after scrolling the page; under `prefers-reduced-motion: reduce` nothing is animated or left styled; without JavaScript the picture is complete; no sideways scroll at 1440, 1024, 768, 390 or 360; `main` is still 492 words. After the arrival was shortened, sampled per frame at 1440: the block starts 44 px up and lands about 0.4 s later, the picture is 4 px down as it lands and back at rest about 0.4 s after that, with nothing left styled at 1440 or 390 or under reduced motion. Not checked: how the springs feel by hand (only frames and sampled positions were seen), touch devices, the press by keyboard, Safari and Firefox.
- **Redesign as a story (27 November).** `npm run build` completes with 44 pages; the built `/products/` contains no code name. `main` holds 419 words, down from 492, with one h1 and six h2. On the live route, in headless Chromium over the DevTools protocol. Layout: the whole page was looked at at 1440, 768 and 390, and no width from 320 to 1920 scrolls sideways (seven sampled, each also with the dispute at its fork). The problem figure: filmed at 1440 as it comes into view, it goes from no vote bought and "Yes" to 51 bought, one past the half line, and "No", and then offers "Play again"; on a 900px screen it waits to be scrolled to. The dispute: played with script clicks and one real mouse press. Each press adds the reader's stake and, 0.7 s later, twice as much behind Yes; the bars read 0.5 and 1, then 0.125, 0.25, 0.5 and 1 of the well, and the totals 15 and 30, 75 and 150, 315 and 630. "Back down" gives the final state with the loss in the note; "Start over" returns to the start; the fourth press gives the fork, filmed in order (all $REP, then a copy for each answer, then the one behind No emptying), with no inline style left on it. Focus stays on a button when the buttons change. Under reduced motion the dispute plays without movement and the problem figure shows its finished state with no "Play again". Without JavaScript the dispute shows six rounds and the fork, one under the other, and the problem figure the bought vote. Tab order at 1440: the two tiles, the example arrows, Details, the $REP link, "Answer No", "See the four steps", the slider, the closing links. Not checked: how the springs feel by hand, a touch device, a screen reader (the live note in particular), print, Safari and Firefox, and the page with the About branch merged.
- **Story retold for beginners (27 November).** `npm run build` completes with 44 pages; the built `/products/` contains no code name. `main` holds 748 words, one h1, eight h2 and one h3. On the live route, in headless Chromium over the DevTools protocol. The hero ends exactly at the fold at 1024, 1280, 1440 and 1920 wide by 900 high, and below it at 320, 390 and 768, so nothing else shows before a scroll; no width from 320 to 1920 scrolls sideways (six sampled). Filmed at 1440 as each comes into view, with no click: the hero (headline, slab, block, then a question asked and answered, then the next question), the problem (three squares from each side to the pot, the three answers in turn, the pot to the other side, then "Play again"), the dispute (six rounds, totals 315 and 630) and the fork (twelve holders in all $REP, three copies, eleven to Yes and one to No, then the No copy emptying). The whole page was looked at at 1440 and 390 under reduced motion, where every figure shows its finished state, and without JavaScript at 1440. Tab order at 1440 under reduced motion: the example arrows, Details, the $REP link, the four steps, the forking layer link, the slider, the closing links. "How it works" plays through its four steps by itself and starts again, and the dispute ends with Yes final and "Play again" offered (both read from the page's state, not looked at frame by frame). Not checked: how the motion feels by hand, a touch device, a screen reader, print, Safari and Firefox.
- **Query box merged into "How it works" (27 November).** `npm run build` completes with 44 pages; the built `/products/` contains no code name. `main` holds 711 words, one h1, seven h2 and one h3. On the live route, in headless Chromium over the DevTools protocol: the merged part was looked at at 1440 and 390 under reduced motion with "Details" open (who asks, the question, the three rows, and the four fields in one row at 1440 and two rows at 390); no width from 320 to 1920 scrolls sideways with "Details" open (five sampled); the steps still play by themselves (ask, answer, challenge read from the page) and "Details" opens on a click. Tab order at 1440 under reduced motion: the $REP link, the four steps, Details, the forking layer link, the slider, the closing links. The page without JavaScript was captured and not looked at. Not checked: the anchors `#augur-lituus` and `#how-it-works` landing in place, by hand, a touch device, a screen reader, print, Safari and Firefox.
- **Abstract hero, human problem, short steps, loops (27 November).** `npm run build` completes with 44 pages; the built `/products/` contains no code name. `main` holds 718 words, one h1, eight h2 and four h3. On the live route, in headless Chromium over the DevTools protocol, read from the page's state unless said otherwise. Hero: looked at on film at 1440 (scattered, gathering, Green); its pieces leave their places, return to them, the square turns final and lets go again; it ends at the fold at 1440 and 1920 by 900 and nothing scrolls sideways while the pieces are scattered at 320, 390, 768, 1024 and 1920. Problem: bets, full time, settlement, payout ($100 and $100 becoming $0 and $200), then back to the start. How it works: the step scrolled to the middle of the screen is lit and the other three are at 36% (looked at with "Challenge" lit); at the top of the page none is dimmed. Dispute: six rounds to 315 and 630, final, then it starts again. Cost: the slider and figures run from about $12M to $100M and rest there. Fork: twelve holders in all $REP, eleven to Yes and one to No, the No copy emptying, then back to the start. The whole page was looked at at 1440 and 390 under reduced motion, where every figure shows its finished state. Tab order at 1440 under reduced motion: the $REP link, Details, the forking layer link, the slider, the whitepaper link, the closing links. Not checked: that taking the slider stops its sweep, the page without JavaScript (captured, not looked at), two loops in view at once, how the motion feels by hand, a touch device, a screen reader, print, Safari and Firefox.
- **3D hero, resolution layer, whole process (27 November).** `npm run build` completes with 44 pages; the built `/products/` contains no code name and names no other platform or oracle, and its link to the Foundation's post resolves to a built page. `main` holds 832 words. On the live route, in headless Chromium over the DevTools protocol. Hero: filmed at 1440 and looked at in six frames (cubes scattered in depth, arriving, a block with seams, one block, Green with a light behind it, letting go); the three visible faces of each cube shade correctly and nothing is flattened. The whole page was looked at at 1440 (the problem and the Augur Lituus part, small) and at 390 (the problem, its two tiles, the claim and its picture, the rail, the four steps) under reduced motion. Read from the page's state: the claim's picture shows the question, then the answer; the step in the middle of the screen is marked and no step is dimmed. No width from 320 to 1920 scrolls sideways (five sampled, with the hero's cubes scattered). Tab order at 1440 under reduced motion: the three cases link, the $REP link, the six stages of the rail, Details, the forking layer link, the slider, the whitepaper link, the closing links. Not checked: the rail's links landing on their stages, the hero on a slow machine or in Safari and Firefox (it relies on CSS 3D), the page without JavaScript, how the motion feels by hand, a touch device, a screen reader, print.
- **Bet as a story, answer set large, one step at a time (27 November).** `npm run build` completes with 44 pages; the built `/products/` contains no code name, names no other platform or oracle, and no longer links the Foundation's post. `main` holds 823 words. On the live route, in headless Chromium over the DevTools protocol. The bet: filmed at 1440 for 22 seconds and looked at in six frames; the five events arrive one at a time in place (about 0.7, 1.9, 3.6, 5.8 and 8.2 seconds in), the amounts turn to −$100 and +$100 about half a second after the last, the end stays about nine seconds, the figure clears and starts again; the rail's segments meet across the taller red band. The two-part picture: read from its state (open, "Someone else" struck out, Augur Lituus) and looked at in three frames. How it works: filmed for 28 seconds; the stage shows Ask, Answer, Challenge and Final for about six seconds each and starts again, the rail marks the step on and the ones done, and the stage keeps one height (541px at 1440) throughout; three frames were looked at. A real mouse press on "Challenge" shows that step, stops the turning, hides the timer line and does not move the page. No width from 320 to 1920 scrolls sideways with the stage turning (six sampled); below 1024 the rail scrolls inside the stage and keeps the current step at its left edge (checked at 390). The problem, the Augur Lituus opening and the stage were looked at at 390 under reduced motion; the stacked steps at 1440 under reduced motion; the problem without JavaScript at 1440. Tab order at 1440 under reduced motion: the $REP link, the six stages of the rail, Details, the forking layer link, the slider, the whitepaper link, the closing links. Not checked: the turning pausing while the keyboard is inside the stage, opening "Details" stopping it, the rail by keyboard, a screen reader on the stage, how the timing feels by hand, a touch device, print, Safari and Firefox.
- **Cube to handle, $REP that travels, slower escalation game (27 November).** `npm run build` completes with 44 pages; the built `/products/` contains no code name and names no other platform or oracle. On the live route, in headless Chromium over the DevTools protocol. Hero: filmed at 1440 and looked at in six frames (pieces tumbling around the wire frame over the floor, gathered, turning Green from a corner, Green and lit, let go); the shade of each face follows the turning (read from the page as it turned). With real mouse events: resting the pointer on it eases the pieces apart; a drag of 180px turned it about 90 degrees while held, it went on turning after release and slowed, its tilt returned to rest, and the hint went away; a click with no drag sent the pieces out. Without JavaScript the hero is the finished Green block (looked at). The bet: read from its state over a full turn; the six events arrive one at a time, the results show at about 13 seconds, the end stays about 15 seconds, then it clears and starts again; two frames were looked at. How it works: filmed for 32 seconds; the stage shows Ask, Answer, Challenge and Final for about seven and a half seconds each, skipping the two open stages, and keeps one height (589px at 1440); four frames were looked at, and the six scenes at rest under reduced motion. A real mouse press on "Escalation game", and another on "Fork", showed that step in the stage, stopped the turning, and left the page where it was with no fragment in the address. The escalation game: read from its state over a full turn (a round about every 2.8 seconds, totals 315 and 630, the end about 12 seconds, then again); one frame looked at. No width from 320 to 1920 scrolls sideways, with each of the six steps shown at 320, 360 and 390, and with the escalation step shown at seven widths. The problem and the stage were looked at at 390. Tab order at 1440 under reduced motion: the $REP link, the six stages of the rail, the forking layer link, the slider, the whitepaper link, the closing links. Not checked: the cube on a touch screen or a slow machine, or in Safari and Firefox (it relies on CSS 3D and updates six custom properties every frame); the travelling squares looked at frame by frame at every step; the rail by keyboard; a screen reader; how the timing feels by hand; print.
- **Ordered hero, same bet won, Alice and Bob (27 November).** `npm run build` completes with 44 pages; the built `/products/` contains no code name and names no other platform or oracle. On the live route, in headless Chromium over the DevTools protocol. Hero: filmed at 1440 and looked at in six frames; apart, the pieces are small true cubes on a sphere in three tones (the first film showed them as bricks, which led to the fix); they gather, the block turns Green, and they go back out in order. The reader cards and the Augur Lituus opening were looked at at 1440 and 390 under reduced motion; the second slip was read from its state as it played (events arriving, then the results). How it works: after a real mouse press on "Escalation game" the stage showed that step and went on by itself to Fork, Final, Ask and Answer, about seven and a half seconds each, without moving the page and at one height (605px at 1440); the fork step was looked at in two frames (holders in the one $REP, then seven Green in Yes and one in No); the six scenes were looked at at rest under reduced motion. The escalation game: read from its state (round labels and notes) and looked at in one frame, with the note large and the earlier bars stepped back. No width from 320 to 1920 scrolls sideways with each of the six steps shown (eight widths). Tab order at 1440 under reduced motion: the $REP link, the six stages of the rail, the forking layer link, the slider, the whitepaper link, the closing links. Not checked: the hero's handling again after this change (drag, hover and click were checked in the round before, on the same code); the switch in the second reader card flipping; the travelling squares frame by frame at every step; the rail by keyboard, and whether the turning waits while keyboard focus is inside; a screen reader; a touch screen; Safari and Firefox; print.
- **Bet as an accordion, who settles it, wallets (27 November).** `npm run build` completes with 44 pages; the built `/products/` contains no code name and names no other platform or oracle. On the live route, in headless Chromium over the DevTools protocol. The bet: filmed at 1440 over a full turn; one event is open at a time, the ones before it show their short line, and the slip keeps one height (613px, within one pixel) from the first event to the payout and into the next turn, which starts about 16 seconds after the first; three frames were looked at. The first version cut off "It only takes one." at a fixed height, which is why the height is now measured. The who-settles-it picture: read from its state (the three options struck out one at a time, then "No one", then the result) and looked at in two frames. How it works: the six scenes were looked at at rest under reduced motion (fee as a mark, wallets, Green border, the fork's mark); after a real mouse press on "Challenge" the standing answer changed from Yes to No, Bob's squares left what he holds (eleven held between them, then nine), the stage went on to the escalation game and the fork by itself, and the page did not move; the stage keeps one height (615px at 1440). The escalation game: a round about every 1.9 seconds, the end for about seven, then again (read from its state). No width from 320 to 1920 scrolls sideways with each of the six steps shown (six widths); the bet's measured height follows the width. The bet, the new picture and one step were looked at at 390. Not checked: the options stacked on a phone (changed after the last look); the hero and the cost section, which this round did not touch; the rail by keyboard; a screen reader, for which the bet's open and closed events are all in the page; a touch screen; Safari and Firefox; print.
- **Drug trial example, conditions, the slip's last two events (27 November).** `npm run build` completes with 44 pages; the built `/products/` contains no code name, names no other platform or oracle, and no longer mentions the football example. On the live route, in headless Chromium over the DevTools protocol. The slip: after a real mouse press on "Settlement" that event opened, the payout followed about five seconds later, and the slip began again about seven seconds after that; its height stayed at 657px within a pixel and the page did not move; two frames were looked at (the payout with "You lost $100. They won $100."). At six widths from 320 to 1920 the opened settlement fits inside its measured room. The reader cards, the three-part picture at Augur Lituus's opening and the "Ask" step with its fee were looked at at 1440 under reduced motion, and the cards and the picture at 390. Each step's condition was read from the page: ask, answer and final always; challenge "Only if someone disagrees"; escalation game "Only if challenged again"; fork "Only if no one ever backs down", marked "Extremely rare". No width from 320 to 1920 scrolls sideways with each of the six steps shown (six widths). Not checked: the six causes looked at on screen in their grid (the frames caught the slip between events); picking an event by keyboard; the hero after the hint was removed; the options on a phone after their last change; a screen reader; a touch screen; Safari and Firefox; print.

Not checked on the seventh revision: the slider dragged with a pointer; hover states; the step tiles' autoplay through all four steps on film; print; forced colors; a screen reader; a real phone; Safari and Firefox (the drawn slider handle and the animated disclosure were seen in Chromium only).

Not checked on this revision: the comparison pictures' and the four steps' loops on film (their code changed little from the second revision, where they were filmed); reduced motion on the hero card, the four steps and the cost bars; print; forced colors; a screen reader; a real phone; Safari and Firefox; the hover states.

Later the same day, after eight more changes. `npm run build` passes with 44 pages; the built page holds no code name, no other platform and no football example. In headless Chromium at 1440 by 900, filmed in real time: the slip's five events each open to the height of their own words, with no empty room inside one (the tile measured 554px with "You" open, 657px with "Settlement" and 621px with "Payout"), while the figure around it stayed 658px and the block under it stayed at the same place; a real mouse press on "Settlement" opened it and the payout followed; the fee stays with the app for two seconds after the first step's picture is on screen, is seen mid-flight, and arrives with its Green border; the escalation game shows open rounds with a broken line, asks for 960 $REP at "Round 7", and ends at "The end" with "No one" in the seventh place; "Read the whitepaper" stands under the cost section's lead and the slider reads "If $REP's market cap were". Looked at: the "Without Augur Lituus" band over its block, and the four who settle elsewhere on one row. No sideways scroll at 320, 360, 390, 600, 768, 1024, 1100, 1280 and 1920. At 390 by 844, looked at: the slip at "Payout", the band and both reader cards, the who-settles-it picture with its four options two by two, and the end of the escalation game. With JavaScript off, the slip shows every event open. Under reduced motion the slip is not live and keeps no room, the steps stand one under the other, and the escalation game shows "The end". Not checked: pressing a physical key on a slip event (each is a native button, and activating one by script opened it), the fork step and the steps after the first on screen this round, a screen reader, touch, Safari and Firefox, print.

Later again, after three more changes. `npm run build` passes with 44 pages; the built page holds no code name, no other platform and no football example. In headless Chromium at 1440 by 900, in real time: the slip's events were timed opening at 0, 2.6, 5.4, 12.9 and 20.4 seconds and the slip began again at 29.5, with the line along the foot of the open event filling; a real mouse press on "Settlement" opened it, the payout followed 8 seconds later, and neither the page nor the block under the slip moved; ten real Tab presses put the keyboard on the slip's first event, which then stayed open past 5 seconds and moved on once focus left; a real mouse press on "Fork" on the rail showed the fork and the page did not move. Looked at: the who-settles-it picture before and after it is lit (the Green part "With Augur Lituus" over "No one", and the result as Yes in a Green square), and the rail with "Answer" being shown and the other five stages at half strength. No sideways scroll at 320, 390, 768, 1024, 1280 and 1920. At 390 by 844, looked at the who-settles-it picture. Under reduced motion the slip's line is not shown and every stage on the rail is at full strength. Not checked: the faded stages' contrast against a standard, a screen reader, touch, Safari and Firefox, print.

Later again, after the $REP part, the menu and the trader's picture. `npm run build` passes with 44 pages; the built page holds no code name, no other platform and no football example, and has one part with the id `rep`. The built homepage's menu links read `/products/` for Augur Lituus and `/products/#forking-layer` for the forking layer. In headless Chromium at 1440 by 900, filmed in real time: the trader's picture showed Yes, the sign for "is", Yes and "You win", then Yes, "is not", No and "You lose", with the other card's switch on Yes and then on No in the same frames; read from the page, the two pictures' animations were at the same moment (1100ms each). The $REP part was looked at at its start (four squares behind No, two behind Yes) and at its end (the squares behind No empty and marked "Lost", five behind Yes and marked "Paid"). No sideways scroll at 320, 360, 390, 600, 768, 1024, 1280 and 1920, and the trader's picture stays inside its card at each, 1023 included. At 390 by 844, looked at both reader cards and the $REP part. Under reduced motion neither part animates and each rests at its end ("You lose"; "Lost" and "Paid"). Not checked: the menu opened and clicked by hand, the "How $REP works" button followed, a screen reader, touch, Safari and Firefox, print.

## 27 November 2026 — REP fees, rewards and forks

Checked the working tree of `feat/new-rep-page` at `d65f199` with the REP follow-up applied.

- Read the January 2026 Augur Lituus whitepaper. Sections 3 and 6 use pre-attack FDV for the estimated 134% attack cost. Sections 4.4.3–4.5 give a 15 $REP fee, 2.5 $REP reporter pay after 12 hours and 12.5 $REP burned. The 24- and 48-hour rows extrapolate from that example. Section 4.3.1 allocates 80% of losing stakes to winners in proportion to their stakes and pays the first backer of the final outcome the reporter pay as well. The single-challenge illustration applies those rules. Sections 4.2.2–4.2.4 describe migration, the auction and fork selection.
- Compared the Moon Fork figures with the migration counters in the [Q2 report](../../src/content/blog/q2-2026-progress-report/index.mdx). The Yes and No counts are 6,398,081.41 and 1,786.23 $REP. Subtracting both from the eligible 11 million leaves about 4.6 million unmigrated.
- `npm run build` produced 44 pages. Inspected the compiled REP page in Chromium 158 at viewport widths of 320, 390, 768, 1024 and 1440 pixels. The security cards, fee chart, reward examples and fork illustrations fit at all five widths. The local links and their destination fragments resolved.
- In Chromium, Space opened the fork disclosure and Tab reached the migration report link with visible focus. The copy button wrote the full contract address. With JavaScript disabled, the fee amounts, roles and full address were readable and the disclosure opened natively. The fork animation ran in view, stopped off-screen, and followed changes to the reduced-motion preference in both directions. Chromium’s print output included the supply-restoration explanation with the disclosure closed on screen.

Browser coverage was limited to desktop Chromium with emulated viewport sizes. Physical devices, assistive technology and other browsers remain unverified. The revised copy and the maintainer check of the token address remain open in [open decisions](open-decisions.md#content).

## 27 November 2026: the $REP page rebuilt

Checked against the working tree of `feat/new-rep-page`: `cc3d4be` with the page's changes uncommitted, as the page stood after the owner's seven reviews of the same day. Browser checks ran in headless Chromium 158 against the dev server, driven over the DevTools protocol.

- `npm run build` completed: 44 pages, no warnings.
- Claims: in the fourth review every sentence and number on the page was compared with the text of the January 2026 Augur Lituus whitepaper (§2.1, §2.2, §3, §4.1 to §4.5), and the Moon Fork's 60 days with the Augur v2 whitepaper ("lasts up to 60 days"). What the fifth and sixth reviews added was written from the same sections: anyone may report or challenge (§2, §2.1); a stake on a losing outcome is forfeited whole, 80% and 20% (§4.3.1); each stake is twice the one before (§4.1). What was changed and what was left is in [decisions](decisions.md#27-november-2026) and [open decisions](open-decisions.md#content).
- The fee and the fork, which the seventh review changed, were looked at in screenshots at 1440×900 and 375×812, the fee also at 820 px. What keeps the oracle honest and earning were looked at on the sixth review's build, and the hero, the history and the contract on the fifth's (the hero also at 320 px); those files have not changed since. At 820, 375 and 320 px wide the document is no wider than the screen.
- The fee's graph, left alone on screen: it rested at 12 hours (2.5 and 12.5 $REP), then stood in turn at 24 (5 and 10), 48 (10 and 5) and 72 hours (15 and 0), and began again from nothing. Over 120 readings taken while it moved, the two amounts matched the hours shown and added up to 15 every time, and its point stood on the line. The figure holds no input, button or focusable element. At 1440 px the plot is 628 by 208 px.
- The loops of what keeps the oracle honest, earning and the Moon Fork were filmed in real time on the sixth review's build and the frames read in order (their loops have not changed since; the fork's steps beside its record are still pictures): the three tiles are redrawn left to right, each begins and ends on its finished picture, and the callout under the Moon Fork's record does not move.
- The hero's and the history's loops were filmed on the fifth review's build, and their files have not changed since. Held on this build while both answers stand, each of the hero's crossing squares lay within 0.01 px of the outline it stands on and the numbers read 30 and 15; held on the finished picture they read 42 and 0, and the tipped card ends inside the page's frame.
- A figure plays only while it is on screen: the hero's stopped once the page was scrolled past it, and each of the other four loops played when scrolled to. No figure holds a button.
- With reduced motion emulated: no figure plays, no animation runs, the reveal hides nothing, and the fee's graph stays at 12 hours.
- With script execution turned off: nothing is hidden, the page's fourteen headings are present, and the fee shows its graph at "12 hours" with 2.5 and 12.5. No screenshot was taken with scripts off on this build.
- Keyboard: Tab from the top of `main` reaches the whitepaper link, the Moon Fork report, Copy address, View on Etherscan and the closing's three links, in that order, each with a 2 px focus outline.
- The copy button, without clipboard permission: the status line showed the failure message and the button stayed enabled. With permission it was last tried on the fifth review's build (the clipboard held the full address, the button showed "Copied" at the same width); its file has not changed since.
- The console showed no error or warning on load or during these checks.
- `main` holds 401 words, counted without the text that is hidden from assistive technology: the hero picture's labels, the graph's scales and the copy button's "Copied".

Not checked: Safari, Firefox, a real phone, a screen reader, print preview and forced colours; the hero's running numbers in a browser without registered custom properties, where they are written to change in one step. The copy written after the first review was not reviewed by the owner.

## 25 November 2026: the footer on the contact page

Checked against the uncommitted working tree on `main` at `71b16a0`, in the desktop app's Chromium pane against the dev server, dark scheme, with forms off (the mailto version of the page). `npm run build` completes with 44 pages, and the built `dist/contact/index.html` has the footer and no contact call. At 1440px `/contact/` renders the footer proper directly under the page, 412px tall with the Augur, Products, Resources and Community columns, the same height and columns as `/faq/`, and no contact call (`.contact-band` absent from the page's HTML). At 375px the footer is full width and the page has no horizontal overflow. `/about/` still carries the contact call. Not checked: `npm run check:launch`, Firefox and Safari, a real phone, widths between 375 and 1440px, the page with forms on, and the `/contact/<result>/` pages.

## 16 November 2026: the FAQ copy edits rebased onto main

The two commits of the FAQ copy session were rebased onto `main` at `921552e`, which had removed the Learn pages since the branch was cut. Three answers conflicted and were resolved by hand: "Is Augur back?" keeps "Moon Fork" as plain text; "How does Augur Lituus resolve an outcome?" keeps `main`'s ending without the worked example and adds "to the truthful universe"; and the token history keeps `main`'s link to `/learn/fork/moon-fork/` with the $REP and $AUGUR wording. After the resolution `npm run build` completes with 46 pages, and `dist/faq.md` lists 20 questions, no review flag and eight links outside the official channels list. In a Chromium-based browser against the dev server, at one width of about 800px, after the rebase: `/faq/` shows 20 questions with no bare REP in its text, `/faq/#fork` opens `who-decides`, whose answer ends "to the truthful universe.", the token history's "Moon Fork" is the only Moon Fork link on the page, and `/learn/fork/moon-fork/` loads. Other widths, no-JavaScript, reduced motion and print were not checked. The two entries below describe the checks made before the rebase, against the branch's old base.

## 16 November 2026: the security answer approved

After the owner approved "What secures Augur Lituus?", `npm run build` completes with 51 pages on `feat/new-faq-page`, with the changes uncommitted on top of `c9b854d`, and `dist/faq.md` lists 20 questions and no review flag. Not looked at in a browser again: only the entry's `needsReview` flag and its notes changed since the check below.

## 16 November 2026: the FAQ copy edits, 20 questions

`npm run build` completes with 51 pages on `feat/new-faq-page`, with the changes uncommitted on top of `c9b854d`. `dist/faq.md` lists 20 questions (Augur 6, Augur Lituus 9, $REP 5) and one review flag, on "What secures Augur Lituus?"; the seven sentences and links removed on 16 November are gone from it, and "Moon Fork" in "Is Augur back?" is plain text. A search of `dist/faq/index.html` for REP that is neither $REP nor part of a versioned symbol (REPv1, REPv2, REPv2_Yes_1, REPv2_No_1) finds none in the page's text, its header and footer or its structured data. In a Chromium-based browser against the dev server, at one width of about 800px: `/faq/` shows 20 questions and the lead "Short answers about Augur, $REP and Augur Lituus."; `/faq/#fork` opens `who-decides` and `/faq/#rep-action` opens `rep-holding`; and "What secures Augur Lituus?" opens with the new answer. Not checked: `lituus-rep-holders` and `lituus-token` in a browser, `/rep/`, whose two shared answers did not change, other widths, no-JavaScript, reduced motion and print.

## 15 November 2026: the blog's contact call and the Green square on closing sections

Checked on 15 November 2026 against the uncommitted working tree of `fix/blog-contact-call` (on `5c8d2e1`), in the desktop app's Chromium pane against the dev server, dark scheme. `npm run build` completes with 46 pages. `/blog/` at 1132px and one post (`/blog/augur-one-year-in/`) at 1440, 1132, 768 and 375px have no horizontal overflow and end with the blog's contact call, with no footer contact call under it. On `/blog/` at 1132px the heading starts 120px under the page links and the sentence ends 96px above the footer proper. At 1440 and 1132px the heading and sentence are on the left and the two buttons on the right; on `/blog/` they still share the row at 940px and the buttons sit below the sentence at 900px; at 768px the buttons sit under the sentence, and at 375px they stack at full width. On the post the heading shares its left edge with "Keep reading". Tab from the last "Keep reading" card reaches Ask on Discord, then Talk to us, each with the 2px Green outline, then the footer's logo. `/faq/` at 1132 and 375px: "Still have a question?" carries the square on the same left edge as the three sections' squares, with no horizontal overflow. `/rep/` at 1440, 1132, 768 and 375px and `/` at 1440px: "Talk to the Augur team." carries the square in the page margin, level with the middle of the title's first line (at 375px the title wraps to two lines), the title keeps its left edge (on `/`, the same as "Keep going."), and there is no horizontal overflow. In the dev server's HTML, `/`, `/rep/`, `/about/` and `/products/` carry the footer's contact call and not the blog's, `/blog/` and the post carry the blog's only, and `/faq/` neither. With the pane set to prefer a light scheme, `/blog/` stays Navy. Not checked: Firefox and Safari, a real phone, reduced motion, forced colours, print, a browser with JavaScript off, the other fifteen posts, `/faq/` at 1440 and 768px, and `/` below 1440px.

## 15 November 2026: footer rebuild

Checked on 15 November 2026 against the uncommitted working tree of `feat/new-footer` (on `07c7f2f`), in the desktop app's Chromium pane and in headless Chromium for one full-size capture of `/blog/` at 1440px. `npm run build` completes with 46 pages. On `/blog/` at 1440, 1024, 800 and 375px, and on `/` and `/faq/` at 1440px, the page has no horizontal overflow; the contact call and the footer proper sit on the page grid, with the first link column and the legal links on one edge; below 1280 the logo and the newsletter field share a row over the four link columns, and on a phone everything stacks. `/faq/` shows the footer proper without the contact call. The newsletter field and its button are one joined control of equal height at 1440, 800, 375 and 320px, where the placeholder still fits; the button turns Green when pointed at and on keyboard focus, with the ring around it, and the field's ring is drawn inside it. In the newsletter field an invalid address shows the red base line and the error under the field and returns focus to it; with `data-newsletter="offline"` set by hand, submitting shows the not-connected message. "Back to top" returns the page to the top, and Tab reaches it with the Green ring. In the built `dist/`, the homepage's field is offline (`method="dialog"`, no `action`, no honeypot) with its `<noscript>` line, and no page carries the consent line; `/contact/` still offers the mailto link and has no footer; the three `/newsletter/` result pages are built and absent from the sitemap. Not checked: Firefox and Safari, a real phone, reduced motion, forced colours, print, a browser with JavaScript off, the homepage and `/faq/` below 1440px, and the field against a running `augur-forms` Worker.

## 15 November 2026: the sentence under "Still have a question?"

After the owner chose the new sentence, `npm run build` completes with 51 pages on `feat/new-faq-page`, with the changes uncommitted on top of `4874179`, and `dist/faq/index.html` carries "Come ask us on Discord. The team is active there and happy to take any question about Augur. Building something? We'd love to hear about it." Not looked at in a browser.

## 15 November 2026: the FAQ ending with two buttons

`npm run build` completes with 51 pages on `feat/new-faq-page`, with the changes uncommitted on top of `4874179`, and `dist/faq/index.html` no longer contains "Browse Learn". In the Browser pane against the dev server at `http://localhost:4321`, dark scheme: at 1440px the two buttons under "Still have a question?" are 326px wide and 48px tall, their outer edges level with the question boxes above (670px and 1329px from the left), and the row is centred on the heading and its sentence; at 768px they sit side by side at 341px each; at 375px they stack at the full 327px, with no horizontal overflow. Not checked: hover, focus and pressed states of the buttons at their new width, and everything listed as not checked in the entry below.

## 15 November 2026: the FAQ page's new layout

`npm run build` completes with 51 pages on `feat/new-faq-page`, with the changes uncommitted on top of `4874179`. In `dist/faq/index.html` there are 21 questions sharing `name="faq-question"`, each marked `data-reveal="item"`, three Green square marks and no contact band; `dist/index.html`, `dist/learn/index.html` and `dist/rep/index.html` keep the contact band, and `dist/rep/index.html` has no `data-reveal`.

In the Browser pane against the dev server at `http://localhost:4321`, dark scheme, at 1440×900 and 375×812: `/faq/` has no horizontal overflow at either width. At 1440px a section's name is 48px with a 12px Green square (8px at 375px), its centre level with the centre of the first question's row, and it holds 32px from the top while its questions scroll; no section or question has a border; a closed question's box is `rgb(22, 22, 41)` and an open one's `rgb(29, 29, 48)`, with a Green minus. The first question starts 497px down at 1440px and 531px at 375px, and the three sections together are 1,876px tall collapsed at 1440px. A fresh visit armed 19 of the 26 reveal groups, those below the fold; an arrival at `/faq/#rep-role` armed none and opened that question; a `hashchange` settled all 19. Tab moved focus from one question to the next with a 2px Green outline, 2px off the box. The page ends with "Still have a question?" 96px above the footer's directory, and `/rep/` still shows "Talk to the Augur team." and its framed accordion (32px toggle, no `data-reveal`). One earlier check, made before the questions became boxes and not repeated: with `document.startViewTransition` replaced by a stub that runs its callback at once, clicking a question opened it, closed the one that was open and left no transition names behind.

Not checked: any animation as it plays, meaning a question opening or closing, the fill easing on hover and the reveal as the page scrolls. The Browser pane was hidden for the whole session, where view transitions, CSS transitions and `IntersectionObserver` callbacks did not advance; the homepage's reveal and the REP page's accordion stalled there in the same way. Also not checked: no JavaScript, reduced motion, forced colours and print; widths between 375px and 1440px; Safari and Firefox; a screen reader.

## 15 November 2026: the REP tokens answer approved

After the owner approved the corrected last sentence of "Why is there more than one REP token?", `npm run build` completes with 51 pages on `feat/new-faq-page`, with the changes uncommitted on top of `4874179`, and `dist/faq.md` lists 21 questions with no review flag on any answer. Nothing else was re-checked.

## 15 November 2026: the reviewed FAQ, 21 questions in three sections

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In `dist/faq/index.html` there are 21 questions under three headings (Augur 6, Augur Lituus 9, $REP 6) and FAQPage structured data with 21 questions, and the alias map sends `build-today` to `lituus-status`, `mica` and `mica-white-paper` to `buy-rep`, `old-markets` to `trading`, `finality-time` to `who-decides`, `invalid` to `integration-flow`, `guarantee` and `compare` to `lituus-security`, `fork` and `lituus-rep-holders` to `rep-action`, the old missed-migration anchor and `rep-scams` to `rep-missed-migration`, and `security-reports` and `builders` to the `product` section. `dist/faq.md` lists the same 21 questions and one review flag, on "Why is there more than one REP token?". Every local destination an answer links exists in `dist`: `/rep/` with its `fork` and `versions` sections, `/learn/fork/moon-fork/`, `/learn/how-augur-answers-a-question/`, `/contact/` and `/blog/`. `dist/rep/index.html` carries the two changed sentences of the shared questions, and `public/rep.md` was edited to match. In the Browser pane against the dev server at `http://localhost:4321`, 1024px wide, dark scheme: `/faq/` shows the 21 questions and a three-link topic rail with no horizontal overflow; `/faq/#mica` rewrites to `#buy-rep` and opens it; `#security-reports` rewrites to `#product`; `#i-didnt-migrate-in-time-is-there-anything-i-can-do` rewrites to `#rep-missed-migration` and opens it; the "official channels" link in "Do $REP holders need to take any action?" opens "What are Augur's official channels?"; ten off-site links carry the ↗. At 375 by 812 there is no horizontal overflow, no answer overflows its box, and the three topic links sit two and one in the two-column list. `/faq/`, `/rep/`, `/faq.md`, `/`, `/products/`, the two Learn destinations and `/contact/` return 200 from the dev server. Not checked: the Browser pane was hidden, so opening animations, the scroll position after a question closes, focus order and reduced motion were not observed; keyboard use, rendering without JavaScript and print; browsers other than the pane's; the off-site destinations, which were not requested again; `/rep/` in the browser beyond its built HTML. The dev server logged `FAQ id "build-today" is used twice` while the files were mid-edit; it did not recur once the edit was complete.

## 15 November 2026: the FAQ page's title and description

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In `dist/faq/index.html` the title, `og:title` and `twitter:title` read "Frequently asked questions | Augur", the wording the owner chose after a first rewrite, and the description, `og:description` and `twitter:description` read "Answers to common questions about Augur, Augur Lituus and $REP."; `dist/llms.txt` has the new FAQ line. In the Browser pane against the dev server at `http://localhost:4321`, `/faq/` shows the new title and description, 17 questions, and the two-sentence MiCA answer and the two-sentence buy answer as approved. Not checked: how the title and description appear in a search result or a link preview, and phone widths.

## 15 November 2026: the polished FAQ in a browser, and the MiCA question added

In the Browser pane against the dev server already running at `http://localhost:4321`, at a viewport 1009px wide, dark scheme, before the MiCA question was added: `/faq/` shows 16 questions under four headings (General 7, Product 4, The Token 4, Builders 1) with no review-flag text and no horizontal overflow; `/faq/#integration-flow` rewrites to `#build-today` and opens "Can developers build with Augur Lituus today?", whose two links read "GitHub ↗" and "blog"; the Builders section with one question and the topic rail, which marks Builders as current, look as the other sections do. `/rep/` shows the two shared questions and the current token's address, with no horizontal overflow. `npm run build` then completes with 51 pages with "Does $REP have a MiCA white paper?" added: `dist/faq.md` has 17 questions (The Token 5), the new one 44 words at first and 13 after the owner removed its second sentence, flagged for review until the owner approved it, after which no answer in `dist/faq.md` carries a review flag; answers then average about 67 words and thirteen of the 17 are under 100. Back in the browser at the same width, `/faq/` shows 17 questions (The Token 5), `/faq/#mica` rewrites to `#mica-white-paper` and opens the new answer, and there is still no horizontal overflow; that check ran on the 44-word version, and the 13-word version was checked in the build output only. Not checked: phone and tablet widths, keyboard and focus order, no-JavaScript, reduced motion, light scheme and print for these pages in this session, and the MiCA white paper's status since the Q2 2026 report (the answer rests on that report and the owner's request).

## 15 November 2026: Builders cut to one answer

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, "Can developers build with Augur Lituus today?" is one paragraph of 36 words with two links on words (GitHub, off-site with ↗, and the blog at `/blog/`), and was the last answer flagged for review until the owner approved it: no answer in `dist/faq.md` carries a review flag now. `dist/faq.md` and the structured data in `dist/faq/index.html` have 16 questions (General 7, Product 4, The Token 4, Builders 1), with five links on words outside the channels list; answers average about 70 words and twelve of the 16 are under 100. Neither deleted Builders title appears in `dist/faq.md`, `dist/faq/index.html` or `dist/rep/index.html`, and the alias map sends `integration-flow`, `costs`, `chains`, `failure-cases`, `choosing-an-oracle` and `security-reports` to `build-today`. No file in `src` or `public` links to those fragments. `parked.ts`, now fourteen entries, and `src/data/faq/building.ts` parse as TypeScript (esbuild). Not checked: the two link targets by opening them, the Lituus-CS repository again for this change (the answer relies on the read cited for "Is Augur Lituus live?"), and the page in a browser, including how the Builders section and the topic rail look with one question.

## 15 November 2026: the buy $REP answer shortened

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, `dist/faq.md` has 18 questions with three flagged for review, the three Builders answers. "Where can I buy $REP?" was first cut to two short paragraphs that kept the contract address, then, to the owner's model, to one sentence naming Kraken and Uniswap, with no link to either, which the owner approved; a second sentence, on the Foundation working toward more listings, was then added at the owner's request and approved, then reworded at the owner's request to say the Foundation is working to make the token more accessible, making 24 words; the owner approved that wording, and the answer carries no review flag. The contract address no longer appears in `dist/faq.md` or `dist/faq/index.html`; `dist/rep/index.html` and `dist/rep.md` still give it. Counted from `dist/faq.md`, answers average about 78 words and thirteen of the 18 are under 100. Read in a browser the same day: CoinGecko's markets for the contract address list Kraken (AUGUR/USD) and Uniswap V4 on Ethereum and no other exchange, and GeckoTerminal's pool list shows Uniswap v4 pools named REPv2_Yes_1 against USDC, USDS and ETH. Not checked: Kraken's own listing page, the pools on Uniswap or Etherscan directly, whether an exchange CoinGecko does not track lists the token, and the page in a browser.

## 15 November 2026: the REP tokens answer rewritten around REPv2_Yes_1

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, "Why is there more than one REP token?" was first rewritten with the contract address and approved, then rejected by the owner; the draft now in place, written to the owner's outline, is a three-item history and a closing paragraph, about 110 words, with no address and no link (the address remains in "Where can I buy $REP?"), the current symbol in bold. The owner then approved it: it carries no review flag in `dist/faq.md`, and four answers remain flagged ("Where can I buy $REP?" and the three Builders answers). Not checked: the page in a browser.

## 15 November 2026: the earn answer approved, and four Token questions deleted

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, `dist/faq.md` and the structured data in `dist/faq/index.html` have 18 questions (General 7, Product 4, The Token 4, Builders 3), with five flagged for review and four links on words in answers outside the channels list; "Does holding $REP earn rewards?" is the two-bullet answer, without a review flag; none of the four deleted titles appears on `/faq/` or `/rep/`; the alias map sends their ids and old anchors to `rep-lineage` or `rep-role`; `/rep/` shows the two remaining shared questions and still shows the current token's address; `dist/rep.md` lists the same two questions. `parked.ts`, now twelve entries, `src/data/faq/rep.ts` and `src/data/rep.ts` parse as TypeScript (esbuild). No page in `src` or `public` links to the deleted fragments. Not checked: either page in a browser, and the layout of the REP page's question section with two questions.

## 15 November 2026: "Does holding $REP earn rewards?" shortened

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, `dist/faq.md` has "Does holding $REP earn rewards?" with the new 37-word answer, flagged for review; `dist/rep/index.html` shows the same question and answer; `dist/rep.md` carries them; the alias map sends `governance` to `override`. Not checked: either page in a browser, and the rest of `public/rep.md`'s question list, which was already out of step with `/rep/`.

## 15 November 2026: the REP role question rewritten

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, `dist/faq.md` has the question, retitled "What is $REP's role in Augur?" later the same day, with the two-paragraph answer the owner chose from five versions, 89 words, approved and without a review flag; `dist/rep/index.html` shows the same question and answer first in its question list, without the old title; `dist/rep.md` carries the new text; and "$REP" renders as written on both pages. The whitepaper sections in its `sources` were taken from the parked entries, not re-read. Not checked: either page in a browser, and the rest of `public/rep.md`'s question list, which was already out of step with `/rep/`.

## 15 November 2026: the oracle comparison removed for now

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, `dist/faq.md` and the structured data in `dist/faq/index.html` have 22 questions (General 7, Product 4, The Token 8, Builders 3), the comparison's title appears in neither, the page's alias map sends `compare` to `augur-lituus` and the seven parked security ids to `override`, five links remain on words in answers outside the channels list, and 10 answers are flagged for review. `parked.ts`, now eight entries, and `product.ts` parse as TypeScript (esbuild). Not checked: opening the fragments in a browser, and everything listed as not checked below.

## 15 November 2026: the oracle comparison recreated, and "onchain" in the applications answer

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built `dist/faq.md`, the last Product question is "How is Augur Lituus different from other oracles?", with the new two-paragraph answer of 66 words, flagged for review; no answer names Chainlink, Pyth, UMA or Kleros; `/faq/#compare` is still its id; and "What applications can Augur Lituus power?" opens "Any onchain application". The two sentences the answer leans on were read in the Foundation's posts of 29 January and 21 July 2026 in this session. Not checked: the page in a browser, and everything listed as not checked below.

## 15 November 2026: the override answer rewritten

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built `dist/faq.md`, "Can the Lituus Foundation or the developers override an outcome?" is the new 46-word answer, mentions neither Augur v2 nor the Moon Fork nor the Foundation's REP, and, once the owner approved it, carries no review flag. The claim that the design has no admin key rests on the Lituus-CS reading of 11 November 2026, which was not repeated. Not checked: the page in a browser, and everything listed as not checked below.

## 15 November 2026: "What was the Moon Fork?" deleted

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, `dist/faq.md` and the structured data in `dist/faq/index.html` have 23 questions (General 7, Product 5, The Token 8, Builders 3), the title appears in neither, the page's alias map sends the ten Moon Fork ids to `rep-missed-migration` and the five "What is a fork?" ids to `rep-role`, five links remain on words in answers outside the channels list, and 12 answers are flagged for review. No page in `src` or `public` links to any of those fragments. Not checked: opening the fragments in a browser, and everything listed as not checked below.

## 15 November 2026: "What applications can Augur Lituus power?" rewritten

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built `dist/faq.md`, the answer is the one-paragraph text of 60 words written after the owner found the first versions too generic, names no kind of application, states no limits, and, once the owner approved it, carries no review flag. Not checked: the page in a browser, and everything listed as not checked below.

## 15 November 2026: "Is Augur Lituus live?" simplified

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built `dist/faq.md`, the answer is the new 35-word text with two links, to the blog and to the Lituus-CS repository, with no mention of audits, testing or ChainSafe, and, once the owner approved it, carries no review flag; the alias map sends `lituus-builders` to `is-augur-back`; six links remain on words in answers outside the channels list. The second half of 2027 is the owner's date and was not checked against a published report; the homepage roadmap says 2027 only. Not checked: the page in a browser, and everything listed as not checked below.

## 15 November 2026: "What is Augur Lituus?" rewritten

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built `dist/faq.md`, after the owner's cuts the answer is two paragraphs of 53 words, after the owner later cut the sentence on stakes, with no link, names no person or firm, and, once the owner approved it, carries no review flag; "$REP" renders as written on the page; the alias map sends `lituus-builders` and `rules-final` to `lituus-status`; five links remain on words in answers outside the channels list. The whitepaper sections in its `sources` were taken from the parked entries, not re-read. Not checked: the page in a browser, and everything listed as not checked below.

## 15 November 2026: seven Product answers parked

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, `dist/faq.md` and the structured data in `dist/faq/index.html` have 24 questions (General 7, Product 6, The Token 8, Builders 3), none of the seven titles appears in either file, the page's alias map sends all 18 of their ids and aliases to `augur-lituus`, `moon-fork` or `compare`, six links remain on words in answers outside the channels list, and 16 answers are flagged for review. `parked.ts` and `product.ts` parse as TypeScript (esbuild); `parked.ts` is not imported, so the build does not exercise it. No page in `src` or `public` links to any of the 18 fragments. Not checked: opening the fragments in a browser, and everything listed as not checked below.

## 15 November 2026: "Can I trade on Augur today?" removed

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, `dist/faq.md` and the structured data in `dist/faq/index.html` have 31 questions, seven of them in General, the title appears in neither file, the page's alias map sends `trading`, `what-can-i-do-today`, `can-i-use-augur-today` and `old-markets` to `is-augur-back`, and nine links remain on words in answers outside the channels list. Not checked: opening those fragments in a browser, and everything listed as not checked below.

## 15 November 2026: "Does Augur Lituus compete with Polymarket and Kalshi?" rewritten

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built `dist/faq.md`, the answer is the new two-paragraph text, mentions neither UMA nor how Kalshi settles, ends "handles the resolution layer" after the owner's later edits, and, once the owner approved it, carries no review flag; the page's alias map sends `need-rep` to `rep-holding`; UMA appears in the FAQ only in Product's comparison of oracles. Not checked: the page in a browser, and everything listed as not checked below.

## 15 November 2026: "How does Augur Lituus differ from Augur v1 and v2?" simplified

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built `dist/faq.md`, the answer is the new two-paragraph text, 72 words after the owner cut its last sentence, without the scope, fees and forks bullets, and, once the owner approved it, carries no review flag. Not checked: the page in a browser, and everything listed as not checked below.

## 15 November 2026: "Who is behind Augur?" rewritten

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built `dist/faq.md`, after the owner's cut of two sentences, the answer is one paragraph on the Foundation's role, names no team, has no link and no mention of the crowdsale or fundraising, and, once the owner approved it, carries no review flag; the FAQ has ten links on words in answers outside the channels list, which has seven. Not checked: the page in a browser, and everything listed as not checked below.

## 15 November 2026: "Who is behind Augur?" names only the Lituus Foundation

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, the answer in `dist/faq/index.html` and `dist/faq.md` names neither ChainSafe nor the whitepaper's authors and ends "Neither the Foundation nor the teams decide what the oracle answers"; `/faq.md` still flags it for review. Not checked: the page in a browser, and everything listed as not checked below.

## 15 November 2026: "Why build a decentralized, permissionless and trustless oracle?" removed

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, `dist/faq.md` and the structured data in `dist/faq/index.html` have 32 questions, the title appears in neither file, and the page's alias map sends `why-decentralized` to `what-is-an-oracle`. Not checked: opening `/faq/#why-decentralized` in a browser, and everything listed as not checked below.

## 15 November 2026: "It can make mistakes" and Dark Florist in "Is Augur back?"

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, `dist/faq/index.html` and `dist/faq.md` carry "It can make mistakes" in "What is a blockchain oracle?", with no "It can err", and the Dark Florist sentence in "Is Augur back?" before the blog sentence. "Dark Florist" appears in no other FAQ answer and has no link, and neither answer carries a review flag in `/faq.md`. Not checked: the page in a browser, and everything listed as not checked below.

## 15 November 2026: "What is Augur?" reworded

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. In the built output, `dist/faq/index.html` carries the new answer at `#what-is-augur` and in the structured data, with "$REP" as written and none of the old text, and `dist/faq.md` carries it as two paragraphs. Not checked: the page in a browser, and everything listed as not checked below.

## 15 November 2026: "Why is there more than one REP token?" added

`npm run build` completes with 51 pages, on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. On the dev server, the question is fifth in The Token, after "Which REP token is current?"; `/faq/#rep-lineage` and `#rep-versions` open it; `/faq/`, its structured data and `/faq.md` have 33 questions, with no duplicate ids; the page has no horizontal overflow at 375px and no console errors. Not checked: `/rep/`, which this change does not touch, and everything listed as not checked below.

## 15 November 2026: five FAQ questions added

Checked on `feat/new-faq-page` with the changes uncommitted on top of `4874179`. `npm run build` completes with 51 pages. On the dev server, in the built-in Chromium-based pane:

- `/faq/` has 32 questions: General 9, Product 13, The Token 7, Builders 3, with no duplicate ids; the FAQPage structured data and `/faq.md` have 32.
- `#who-is-behind`, `#lituus-status`, `#polymarket-kalshi`, `#lituus-rep-holders` and `#value-secured` open their questions; `#roadmap`, `#audits` and `#faq-lituus-status` open the status question, `#need-rep` the Polymarket and Kalshi question and `#lituus-token` the REP holders question.
- Eleven links sit in answers outside the channels list; `/about/` returns 200 and has the `who` section the new link targets.
- At 375px the page has no horizontal overflow with the Polymarket and Kalshi question open. `/rep/` still shows its five questions. No console errors.

Not checked: keyboard on the new entries (the component is unchanged since the check below), without JavaScript, reduced motion, print, other browsers and the external link destinations.

## 15 November 2026: FAQ editorial audit

Checked on `feat/new-faq-page` with the audit's changes uncommitted on top of `4874179`. `npm run build` completes with 51 pages. On the dev server, in the built-in Chromium-based pane:

- `/faq/` has 27 questions: General 7, Product 11, The Token 6, Builders 3, all closed on load, with no duplicate ids; the FAQPage structured data has 27 entries, and `/faq.md` lists the same 27.
- Fragments: `#moon-fork`, `#finality-time`, `#trading` open their questions; `#rep-augur-ticker` and `#faq-rep-augur-ticker` open "Which REP token is current?"; `#faq-trading` and `#can-i-use-augur-today` open the trading question; `#lituus-vs-v2` opens the v1 and v2 question; `#faq-invalid` and `#writing-questions` open the ambiguous-question entry; `#what-was-the-moon-fork` opens the Moon Fork question. One question was open after each.
- Links: the nine links in answers outside the channels list are present, and the local ones (`/blog/`, `/learn/how-augur-answers-a-question/`, `/learn/fork/what-to-do/`, `/learn/fork/moon-fork/`, `/contact/`) return 200.
- Keyboard: Enter on a focused question opens it; Tab moves through the link in the open answer to the next question; Space opens that one and closes the first.
- At 375px the page has no horizontal overflow with "Which REP token is current?" open; the contract addresses wrap.
- `/rep/` shows five questions, the first open, and "See all questions" goes to `/faq/#rep`.
- No console errors.

Not checked: without JavaScript, reduced motion, print, light scheme, other browsers, a real phone, and the external link destinations. `npm run check:launch` was not run. The answers' facts were checked against the sources in the [research record](faq-research.md#15-november-2026-audit), not by the owner.

## 15 November 2026: "Where can I buy $REP?"

`npm run build` completes. On the dev server, the question reads "Where can I buy $REP?", `/faq/#buy-rep`, `#buy-augur` and `#where-to-buy` open it, and the answer names AUGUR only as Kraken's ticker; `/faq.md` shows the same text.

## 15 November 2026: "Where can I buy AUGUR?" added

`npm run build` completes. On the dev server, the question is fourth in The Token, after "Is AUGUR the same token as REPv2_Yes_1?", `/faq/#buy-augur` opens it, and it carries no links; `/faq/` and `/faq.md` have 23 questions, `/faq.md` flags it for review, and `/rep/` still shows its six questions.

## 15 November 2026: "What applications can Augur Lituus power?" added

`npm run build` completes. On the dev server, the question is second in Product, `/faq/#lituus-applications` and `/faq/#lituus-uses` open it, "What is Augur Lituus?" no longer carries the use-case paragraph, and `/faq/` and `/faq.md` have 22 questions; `/faq.md` flags it for review.

## 15 November 2026: "Why a decentralized, permissionless, trustless oracle?" added

`npm run build` completes. On the dev server, the question is third in General, `/faq/#why-decentralized` opens it, and `/faq/` and `/faq.md` have 21 questions; `/faq.md` flags it for review.

## 15 November 2026: Augur Lituus questions named and moved

`npm run build` completes. On the dev server, General has 4 questions and Product 7, with "How does Augur Lituus resolve outcomes?" second in Product; `#who-decides`, `#invalid` and `#question-lifecycle` open it. The renamed questions show on `/faq/`, in `/faq.md`, and on `/rep/` for "How is REP used in Augur Lituus?".

## 13 November 2026: Product before The Token

`npm run build` completes. On the dev server, the topic rail and the sections run General, Product, The Token, Builders, and `/faq.md` follows the same order.

## 13 November 2026: FAQ in a professional register

`npm run build` completes. Every answer in `src/data/faq/` is free of contractions apart from possessives, every entry keeps its aliases (compared with the previous commit), `/faq/` and `/faq.md` show the renamed questions, and `/rep/` shows its six shared questions with the new wording. Not checked: a full read of every answer on a phone.

## 13 November 2026: official channels as a list

`npm run build` completes. On the dev server, "What are Augur's official channels?" is a list of seven links named Discord, Telegram, X, Blog, GitHub, Lituus Foundation and Contact page, each followed by what it's for, with no intro line or warning; the five off-site links carry ↗.

## 13 November 2026: official channels merged

`npm run build` completes. The built `/faq/` and `/faq.md` have 20 questions: General 5, The Token 6, Product 6, Builders 3. On the dev server, "What are Augur's official channels?" lists seven channels, each a link whose text is its address; the five off-site ones carry ↗ and the blog and contact links do not. `#follow-development`, `#contribute`, `#talk-to-team` and `#faq-follow-development` open it.

## 13 November 2026: FAQ at 21 questions

`npm run build` completes. The built `/faq/` and `/faq.md` have 21 questions: General 6, The Token 6, Product 6, Builders 3, and "What can I do with Augur today?" is gone. On the dev server, `#what-can-i-do-today`, `#faq-what-can-i-do-today`, `#trading`, `#can-i-use-augur-today` and `#old-markets` open "Is Augur back?", and `#need-rep` opens "What can I do with REP, and does holding it earn anything?" on `/faq/`.

## 13 November 2026: blog link in "Is Augur back?"

`npm run build` completes. On the dev server, the answer ends "The Foundation publishes quarterly progress reports on the blog.", with "blog" linking to `/blog/` and no ↗; `/faq.md` carries the same link.

## 13 November 2026: "Is Augur back?" rewritten

`npm run build` completes. On the dev server, `/faq/#is-augur-back` opens the question, renamed from "Is Augur back, and who's behind it?", with the two-paragraph answer; `#who-is-behind` and `#what-happened` open it too, and `/faq.md` carries the new text without a review flag.

## 13 November 2026: FAQ at 22 questions

`npm run build` completes. The built `/faq/` and `/faq.md` have 22 questions: General 7, The Token 6, Product 6, Builders 3, and "What happened to Augur after it launched?" is gone. On the dev server, `#what-happened` and `#faq-what-happened` open "Is Augur back, and who's behind it?", and `#old-markets` opens "What can I do with Augur today?".

## 13 November 2026: "How does Augur decide what happened?" rewritten

`npm run build` completes. On the dev server, `/faq/#who-decides` opens the question with the four-step answer, `/faq/#invalid` opens it too, and `/faq.md` carries the new text without a review flag.

## 13 November 2026: "What is an oracle?" rewritten

`npm run build` completes. On the dev server, `/faq/#what-is-an-oracle` opens the question with the new answer, `/faq/#prediction-market-or-oracle` opens "What is Augur?", and `/faq.md` carries the new text without a review flag.

## 13 November 2026: "What is Augur?" rewritten

`npm run build` completes. On the dev server, `/faq/#what-is-augur` opens the question with the new answer, and `/faq.md` carries the same text without a review flag.

## 11 November 2026: FAQ topic rail without counts

`npm run build` completes. The built `/faq/` topic rail lists General, The Token, Product and Builders with no question counts.

## 11 November 2026: FAQ at 23 questions

`npm run build` completes. The built `/faq/` and `/faq.md` have 23 questions: General 8, The Token 6, Product 6, Builders 3. All 99 earlier fragments resolve; the seven removed questions' ids open "What is Augur Lituus?", "How does Augur decide what happened?", "How would an app use Augur Lituus, and what would it cost?" or "Which REP token is current?". Five answers carry one inline link each.

## 11 November 2026: FAQ sections without intros

`npm run build` completes. The built `/faq/` and `/faq.md` show each section's name with no intro line under it.

## 11 November 2026: FAQ in four sections

`npm run build` completes. The built `/faq/` and `/faq.md` have the sections General (8), The Token (7), Product (11) and Builders (4). All 96 earlier fragments resolve, every old topic id through an alias, and the REP page's `/faq/#rep` link still opens The Token.

## 11 November 2026: FAQ without "As of" dates

`npm run build` completes. None of the built `/faq/`, `/rep/` or `/faq.md` contains the "As of 11 November 2026" line. Two answers still open a sentence with "As of" in their text ("As of the Q2 2026 report", "As of November 2026, CoinGecko…").

## 11 November 2026: FAQ regrouped into five topics

`npm run build` completes. The built `/faq/` has 30 questions in five topics (The basics 5; Augur, then and now 8; REP token 6; How answers are settled 7; Building with Augur 4), and `/faq.md` the same 30. All 96 fragments the FAQ answered before (question ids, aliases, the old site's anchors, `faq-` ids and topic ids, now including `security`) resolve on the built page. Six answers carry one link each, three internal and three off-site with ↗, in `/faq.md` as on the page; `www.augur.net` stays text. The REP page shows `rep-augur-ticker` in place of `honest-fork`. In the browser, `#which-rep` opened under the REP token topic with its Etherscan link.

## 11 November 2026: FAQ cut to 35 questions

`npm run build` completes. The built `/faq/` has 35 questions in six topics, and `/faq.md` the same 35. Every one of the 96 fragments the FAQ answered before the cut (question ids, aliases, the old site's anchors, `faq-` ids and topic ids) resolves to a question or topic on the built page. In the browser, `#moon-fork-proves` opened "What was the Moon Fork?". With smooth scrolling turned off, `#following` was rewritten to `#history` and scrolled to it, and `#rep-augur-ticker` opened "Which REP token is current" at the top; smooth scrolling didn't run while the browser pane was hidden. The REP page shows its six questions, `which-rep` in place of the merged ticker question, with no links in its answers.

## 11 November 2026: FAQ answers as text only

After the links were removed, `npm run build` completes. In the built `/faq/index.html` none of the 65 answers contains an `<a>`; nor do the six answers on `/rep/`; `/faq.md` has no Markdown links. `www.augur.net` in the channels answer renders as text, not as GFM's autolink. In the browser, `#official-channels` opened that question with the channel addresses as plain text.

## 11 November 2026: FAQ without search, Start here or Copy link

Checked after the controls were removed and the questions made exclusive, against the working tree on the dev server. `npm run build` completes. The page has no search field, Start here block, Open all or Copy link, and its 65 questions share `name="faq-question"`. With real clicks, opening a second question closed the first; following `#which-rep` opened that question and closed the open one. Firing `beforeprint` opened all 65 and `afterprint` restored the one that was open and the shared name. No script errors were logged. At 375px there was no horizontal overflow. Not checked: the items listed under the FAQ rewrite entry below.

## 11 November 2026: FAQ rewrite

Checked on `feat/new-faq-page` against the working tree, with `npm run build` and the dev server, in a Chromium-based browser.

- **Build.** `npm run build` completes and writes `/faq/index.html` and `/faq.md`. Lightning CSS warns that `:target-current` is not a known pseudo-class and keeps the rule. The duplicate-fragment guard in [index.ts](../../src/data/faq/index.ts) failed a build once, on an alias that matched a topic id, before it was removed.
- **Deep links.** `/faq/#question-lifecycle` opened that question. The old fragment `#faq-rep-wallet` was rewritten to `#rep-wallet`, opened, and scrolled to 48px from the top, and the topic rail marked REP. A Start here link, followed with the keyboard, opened its question, and the next Tab moved into it.
- **Search.** "wallet" matched 5 questions, "fork window" 7 and "chainlink" 1, with the count announced in the status line and `?q=` in the address; "zzzz" showed the empty state; clearing restored all questions. The CSS Custom Highlight API marked the matches.
- **Open all.** It opened all 65 questions and then closed them, and its label and `aria-expanded` followed.
- **Print.** Firing `beforeprint` opened all 65 questions; `afterprint` restored the one that was open. Print preview itself was not checked.
- **Copy link.** In the browser pane the clipboard write was refused, even on a real click, so the fallback ran: the label and the live region said "Link is in the address bar", and the address held the question's fragment. Each link's accessible name includes its question. A successful copy was not observed.
- **Keyboard.** The Tab order ran search, Open all, the nine topic links, the Start here links, then the questions. Enter on a question opened it, and the next Tab reached its links and Copy link.
- **Widths.** At 375px with every answer open, and at 768px, there was no horizontal overflow. At 375px the topics sit in two columns.
- **No JavaScript.** Scripts were blocked with a `script-src 'none'` header on a static server over `dist/`. The page rendered with every question listed and closed, the search hidden, and "Link to this answer" as a plain anchor; `#which-rep` scrolled to its question, which stayed closed.
- **Contrast.** Computed against solid backgrounds at 768px, the page's text ranged from 7.03:1 (Start here labels) to 17.49:1.
- **REP page.** `/rep/#questions` still shows its six questions from the same entries, as an exclusive accordion with `faq-` ids; its links back to `/rep/` are dropped, and the wallet answer shows "As of".
- **Content.** Every answer was checked against the sources in its `sources` field. A second reviewer then read the whole FAQ against the whitepaper, the Lituus-CS code, the blog and the fork guides and reported 21 findings. The material ones were fixed: the supply-restoration amount, the token answer (the code has protocol tokens, and the Foundation sent holders a notification token), current REP's exposure to another Augur v2 fork, "Augur v2 still runs" without a warning that no trading app has relaunched, turnout against the whitepaper's 90% assumption, the Foundation's reported REP holdings, and the code's further differences from the paper. Overlap between answers was kept where a reader landing on one answer needs it ([FAQ research](faq-research.md)).

Not checked: reduced motion in a browser (the code skips the transitions and the CSS removes them under `prefers-reduced-motion`, but the setting wasn't emulated), Safari and Firefox (including Find in page opening closed answers), a real phone, screen readers, forced colors, print preview, a successful clipboard write, and the production host.

## 11 November 2026: blog index and post pages

Checked on `feat/new-blog-page` at `2fba518` with headless Chromium driven over the DevTools protocol, against `astro dev` and against `npm run build` served by `astro preview`. The desktop app's built-in browser ran hidden, which throttles scrolling, so it was used for a first look only. Pages: `/blog/`, the longest post (`augur-testing-past-building-future`, seven sections), a short one (`phase-1-the-escalation-game`, two) and the one with X embeds (`q2-2026-progress-report`).

- Widths 320, 360, 375, 390, 430, 768, 820, 1000, 1024, 1100, 1280 and 1440px: no horizontal overflow on those pages.
- Reading measure on the longest post: full lines ran to a median of 91 characters (78 to 98) in the 780px column and run to 78 (74 to 82) in the 680px one, at every width from 820 to 1440px.
- "On this page" rail at 1440px: each of the seven links brought its heading to 152px below the top of the window and marked it current. The Contents bar at 390 and 820px: before the change, choosing the fourth section left its heading 154px above the window; after it, the heading lands 152px down, under the 54px bar, and a press outside the open list closes it. Escape was not tried.
- A jump made in the first 3 seconds of a first visit, while the announcement bar waits to drop in: a real mouse click or Enter lands on the heading; a scripted `element.click()`, which sends no pointer or key event, is cut short about 40px down by the bar's settle scroll.
- `/blog/`: a topic filter, page 2 and the back button updated the grid, the address and the status text; the tab order ran from the skip link through the header, the RSS link, the four filters and the cards, and a focused card showed a 2px ring.
- No JavaScript (script execution turned off through the protocol, not a browser setting): the featured card and all 15 other posts show and the filters and page links stay hidden; on a post the Contents disclosure opens over the text and stays open after a jump until it is closed.
- Reduced motion (emulated): no running animations, every entrance element visible and smooth scrolling off, on `/blog/` and a post.
- X embeds: the frame's corner pixels were white (255, 255, 255) before and match the page after.

Not checked: Safari, Firefox, a real phone, screen readers, print, forced colors, 200% zoom and page performance.

## 31 October 2026: production after the deploy race

PR #1 (merge `e4939a0`) and PR #2 (merge `1cd2034`) were merged into `main` seconds apart, and Workers Builds built each merge. The two builds raced: PR #1's build, which did not contain PR #2, finished last and its deploy replaced production with the old site. Production was restored by deploying the already-built version `8824ad7a-d85a-4ef2-b6db-1562feeb4917` to 100% with `cf workers deployments create`; nothing was rebuilt. The recovery steps and the one-at-a-time merge rule are in [deploy](../guides/deploy.md#one-deploy-at-a-time).

After the fix, `node scripts/check-launch.mjs https://augur-website-next.bytebros.workers.dev`: 68 passed, 0 failed, 1 warning (the supply `meta.json` block is older than www.augur.net's; the supply is the same), 1 skipped (the apex redirect). Run again later the same day with the same result.

With curl against the production host, the same day:

- **404.** An unknown path returns status 404 with the 404 page (about 60 KB of HTML) and the `_headers` headers, both as a browser navigation (`sec-fetch-mode: navigate`, as in `check-launch.mjs`'s `navigate` helper) and as a plain curl. Production does not show the preview build's split, where a non-navigation request gets the Worker's plain 9-byte `Not found` ([hosting](../reference/hosting.md#serving)). The preview host still shows that split.
- **X-Robots-Tag.** Every response from the production host carries `X-Robots-Tag: noindex` together with the other `_headers` headers: pages, the supply files, the `/mission` redirect, the 404 page and a `POST` answered 405. No path escapes the `/*` rule, so there is no unmatched path to compare. Cloudflare's own `/cdn-cgi/trace` on the same host has no `X-Robots-Tag`, so Cloudflare does not add it to everything on this host. On the preview host, the Worker's 9-byte 404, which carries no `_headers` headers, does have `X-Robots-Tag: noindex`, so Cloudflare adds it to preview responses itself. Inference: on production the header comes from the `_headers` rule; it cannot be shown directly, because every production response passes through that rule.

Not checked: the forms (offline on production), a real browser on production, www.augur.net (still the old site), and everything listed under Not yet checked.

## 31 October 2026: Melo's homepage at lab `795ca0c`

Checked against `launch/melo-latest`: augur-web-lab `abfb3b5..795ca0c` merged into the `melo` design, the shared footer, PageHero, About, the announcement bar and the page field. Every ported file was compared with the lab at `795ca0c` after rewriting the lab's import paths, `.container` and `--web-hover-edge` to the site's; what remains is the site's own: the roadmap's and Learn more's `isExternal` checks and blog door, the footer's newsletter consent, Privacy and Terms links and `pages.contact`, the local Blog nav item, the tabs controller's phone scroll, and the section reveal rendering as an inline module instead of in the lab layout's "end" slot. `npm run build` (59 pages) and `npm run check:designs` (`current`, `melo`) pass. Served by `npx wrangler dev`, `node scripts/check-launch.mjs http://127.0.0.1:8813`: 67 passed, 0 failed, 1 warning (the supply snapshot is byte-identical to www.augur.net's), 2 skipped.

Headless Chromium (Playwright) at 1440×900 and 390×844, fresh context each, the built site against a built `git worktree` of the lab at `795ca0c` (its own fonts): on `/` every section (hero, Why Augur, Applications, How It Works with Holding REP, Roadmap, Learn more) has identical text and identical height; the footer differs only by the site's Privacy and Terms links and its "Statoblast" spelling, and neither shows contact@augur.net. `/about/`'s hero has identical text and height, with the stack at the same box (1112, 306, 232×162 at 1440; under the text, 180 wide, at 390). The announcement bar waits above the page, then bar and header land together between 3.0 and 3.6 s on both. The section reveal arms 21 groups below the fold on both and leaves none armed after a scroll through. All four How It Works steps and all three use cases select on click; the example button stays 290 px wide open and closed. Neither logged console errors or failed requests.

Not checked: pixel diffs (screenshots compared by eye); reduced motion, print and no-JavaScript for the reveal and the drop-in; a reload or `#section` arrival skipping them; the `current` design beyond its build; everything listed under Not yet checked.

## 31 October 2026: Melo's homepage at lab `abfb3b5`

Checked against `launch/melo-latest`: `melo`'s Applications and How It Works files merged from augur-web-lab `1b95a3a..abfb3b5`. Each of the seven files differs from the lab at `abfb3b5` only as it differed from `1b95a3a` (import paths, `.site-container`, `--brand-hover-edge`); the lab's dropped `rep` import is dropped here too, and every module the new code imports exists. `npm run build` (59 pages) and `npm run check:designs` (`current`, `melo`) pass. Served by `npx wrangler dev`, `node scripts/check-launch.mjs http://127.0.0.1:8812`: 67 passed, 0 failed, 1 warning (the supply snapshot's block is behind www.augur.net's), 2 skipped.

Headless Chromium (Playwright) at 1440×900 and 390×844, the built site against the lab's `/melo/` at `abfb3b5` under `astro dev`: Applications, How It Works and Holding REP have identical text and identical section sizes, and screenshots match. All four How It Works steps and all three use cases (DAOs & governance shows the switch card) select on click. The site logged no console errors.

Not checked: the lab rendered with fallback fonts (its dev server refused the font files from a copied checkout), so line wraps were compared by eye only; no pixel diff; the other sections, which this change does not touch; everything listed under Not yet checked.

## 30 October 2026: Workers Builds preview of the launch branch

`node scripts/check-launch.mjs https://launch-replace-augur-net-augur-website-next.bytebros.workers.dev` against the preview build (`npx wrangler preview`): 69 passed, 0 failed, 1 skipped (the apex redirect). The preview carries Astro's Worker script: a browser navigation to an unknown path gets the 404 page, while a non-navigation request gets the Worker's plain 9-byte `Not found` with status 404 and without the `_headers` headers ([hosting](../reference/hosting.md#serving)). `X-Robots-Tag: noindex` is present on the preview host, but it also appears on the Worker's own 404, so Cloudflare may add it to preview URLs itself; the `_headers` rule for the production workers.dev host was confirmed only under `wrangler dev` at this point (production: see [31 October](#31-october-2026-production-after-the-deploy-race)).

## 30 October 2026: merged launch branch under `wrangler dev`

Checked against `launch/replace-augur-net` after merging the content port and the launch plumbing, with the Blog navigation item made local. `npm run build` (59 pages) and `npm run check:designs` (`current`, `melo`) pass. The build was served by `npx wrangler dev` and checked with `node scripts/check-launch.mjs http://127.0.0.1:8811`: 67 passed, 0 failed, 2 skipped (the workers.dev `X-Robots-Tag` and the apex redirect, which need the real hosts). Every URL in the old sitemap answers 200, or 301 to `/about/` for `/mission/` and `/team/`; the supply endpoints are byte-identical to www.augur.net; the sitemap lists 51 pages and no form result pages; the header Blog link points to `/blog/` without ↗.

Not checked: everything listed as not checked in the two entries below, and a deploy to Cloudflare (production was checked on 31 October 2026; see [production after the deploy race](#31-october-2026-production-after-the-deploy-race)).

## 30 October 2026: launch plumbing under `wrangler dev`

Checked against the `launch/plumbing` branch (base `84d15a3`), before the blog, whitepaper, fork guides, privacy, terms and RSS were merged in. `npm run build` and `npm run check:designs` pass. The build was served by `npx wrangler dev` (Wrangler 4.151) and checked with `node scripts/check-launch.mjs http://127.0.0.1:8799`: 31 passed, 36 failed, 2 skipped. All 36 failures are routes that branch did not have yet (17 blog URLs, 6 fork guides, 10 whitepaper URLs, `/privacy/`, `/terms/`, `/rss.xml`).

- Supply endpoints byte-identical to www.augur.net, served as `text/html; charset=utf-8` and `application/json`; `/api/supply/total` 301s to `/api/supply/total/`.
- `/mission`, `/mission/`, `/team` and `/team/` 301 to `/about/`; `/about` 301s to `/about/`, keeping a query string, with no loop. `/data/fork-risk.json` and unknown paths return 404 with the 404 page.
- The `_headers` security headers arrive on pages, on the 404 response and on redirects. HTML is `public, max-age=0, must-revalidate`; `/brand/` stays revalidated while its files get one day.
- With `Host: augur-website-next.bytebros.workers.dev` or a preview-style host, `/` carries `X-Robots-Tag: noindex`; with `www.augur.net`, `augur.net` or `127.0.0.1`, it does not.
- In headless Chrome with `www.augur.net` mapped to the local server, the GA4 script is added; at `127.0.0.1` it is not. No hit was confirmed in GA.
- The 404 page and footer were looked at in headless Chrome at 1440 and 1024 px. Narrower widths were not: headless Chrome would not size the window below about 500 px.

Not checked: anything on Cloudflare itself (the deployed Worker, the host-scoped header on real workers.dev hosts, managed robots.txt, the custom domain and apex redirect), CSP reports in a browser, share-card rendering on social sites, and phone widths.

## 30 October 2026: content ported from the old augur.net

Checked against `launch/port-content` at `c0355d9` ([ported content](../reference/ported-content.md)), with the old site's source at `ba18725` and the live www.augur.net for comparison.

- `npm run build` and `npm run check:designs` (`current` and `melo`) pass; each commit on the branch builds on its own.
- Every blog, whitepaper, fork-guide, privacy and terms URL in the old sitemap (35) has `dist/client/<path>/index.html`.
- `dist/client/rss.xml` is byte-identical to the live `https://www.augur.net/rss.xml` (16 items).
- Text of the 16 posts, 6 fork guides and 9 whitepaper pages, tags removed, matches the live pages except for the listed differences: the monitor removals, the guide titles moved to the header, the "References" heading, and two posts where the old site had turned `$…$` into math. Privacy and terms match word for word apart from the case of the three community links.
- In the ported pages, 2,003 internal links and fragments resolve to built files and ids, and all 84 image URLs exist in `dist/client`. The appendices carry KaTeX markup, and the KaTeX stylesheet is linked from the whitepaper pages only.
- No `↗` or arrow icon on any `/blog/` link except the navigation's Blog entry, which was made local later the same day ([decisions](decisions.md#30-october-2026)). `fork-risk`, `/data/fork`, "fork monitor" and "gauge" appear nowhere in `src/` or `dist/client/`.
- `wrangler dev` on the build: the ported pages, `/rss.xml`, the whitepaper `.md` files and a figure answer 200 with HTML, XML, Markdown and JPEG types; `/blog` and `/learn/fork` 307 to the trailing slash.
- Headless Chrome screenshots at 1440 px (blog index and post, a fork guide, the migration record, whitepaper appendix and index, privacy) and at 390 px through an iframe (blog index, a fork guide, a whitepaper appendix): layout holds, wide tables scroll inside their box, and inline and display math render.

Not checked: Safari and Firefox, a real phone, JavaScript turned off, keyboard and screen-reader use, reduced motion, print, and a deployed Worker.

## 29 October 2026: contact form sending through a real SMTP server

Checked against the #35 branch after `36862df`, with the SMTP timeout raised to 25 seconds. The forms Worker ran under `wrangler dev` with `MAIL_PROVIDER=proton`, pointed by `PROTON_SMTP_HOST` and `PROTON_SMTP_PORT` at Ethereal (`smtp.ethereal.email:587`), a free test SMTP service that accepts and keeps mail without delivering it, using a throwaway account the owner created. This exercises the same path Proton will use: STARTTLS on 587, `AUTH PLAIN`, `MAIL FROM`, `RCPT TO`, `DATA`.

- Three JSON submits returned 200 `accepted` in 4.4 to 6.3 seconds; a form post 303'd to `/contact/sent/` in 8 seconds; a submit from the `/contact/` page in the browser showed "Message sent. We’ll reply to the email you gave." after 4 seconds and cleared the form.
- With the earlier 15-second limit, four of five submits returned 503 `unavailable` ("timed out"), and one of those was a form post that still reached `/contact/sent/` only because it happened to finish in 8 seconds. Ethereal pauses 2 to 4 seconds before some replies (a direct session took 8.5 seconds from greeting to `QUIT` without logging in), so the limit is now 25 seconds. A timeout reports "not sent" even if the server got the message, never the reverse.

Not checked: the messages' arrival in the Ethereal mailbox (the owner can see it there), Proton itself, and how long Proton takes.

## 29 October 2026: contact page and `POST /contact`

Checked against the #35 branch on top of `main` at `41e9317`. Local only: the forms Worker under `wrangler dev` (Wrangler 4.155) and the static build served by a plain static file server, in the desktop app's Chromium-based browser.

- `npm run build`, `npm run check:designs` (both designs) and the Worker's `npm run check` (`tsc`) pass. The build emits `/contact/` and the four result pages.
- Worker, `log` provider, with curl: valid submit 200 `accepted` (JSON) and 303 to `/contact/sent/` (form post); blank name, `a@b` and an `ftp://` website give 422 with one message per field; a name with a line break gives 422 "Keep this to one line."; an invalid form post 303s to `/contact/invalid/`; a filled honeypot 400 `rejected`; a JSON body 400; a 20 KB body 400; a foreign `Origin` 403; the fourth post in a minute from one IP 429, and as a form post 303 to `/contact/rate-limited/`; `OPTIONS` 204 with the allowed origin; `/subscribe` still routed.
- Delivery failure, `proton` provider pointed at a local fake SMTP server without TLS: the Worker's real socket sent EHLO and STARTTLS, the TLS upgrade failed, and the route answered 503 `unavailable` (JSON) and 303 to `/contact/error/` (form post). The log line was `contact unavailable connection failed: Error`, with no submitted values.
- SMTP dialogue against a scripted fake server, in Node with the same `smtp.ts`: STARTTLS before `AUTH`, then `MAIL FROM`, `RCPT TO`, `DATA` and `QUIT`; a 535 login, a 554 after `DATA`, a server that never greets (timeout) and a refused connection each throw. The built message decodes back to the original UTF-8 subject, names and body, and encoded words stay under 75 characters.
- Browser, with JavaScript: an empty submit shows three field errors, the summary "Please correct the 3 highlighted fields." and focuses Name; an `ftp://` website shows its error; a valid submit shows "Message sent. We’ll reply to the email you gave." and clears the form.
- Browser, native form post (the page script's handler bypassed with `HTMLFormElement.prototype.submit`, JavaScript still on): lands on `/contact/sent/`. With browser validation on, `pattern` rejects a blank name, `a@b` and an `ftp://` website, matching the server.
- Labels: each of the five fields has a visible label tied to its input. Keyboard: five Tabs from Name reach "Send message", skipping the honeypot; the focused button shows its outline.
- Phone width (375 px): one-column form, no horizontal overflow.
- Homepage: every “Talk to us” links to `/contact/`; clicking “Why Augur” (now `/#why-augur`) scrolls to the section without reloading.

Not checked: real Proton delivery (no token yet), a deployed Worker, JavaScript actually turned off, reduced motion (the page adds no motion of its own), screen readers, Safari and Firefox.

## 29 October 2026: homepage design structure

Checked against `main` at `8e929c2` (before) and the change that moves the homepage into `src/designs/current/`, adds `src/designs/melo/` as a copy, the `homeDesign` switch, `HOME_DESIGN` and `npm run check:designs`. Builds only; nothing was checked in a browser, because the rendered output is unchanged.

- Built output for `current`: `dist/` before and after have the same files except two renamed by the move: the page script is now `Home.astro_astro_type_script_index_0_lang.*.js` (was `index.astro_…`), and `index.*.css` has a new hash. Every other file, including `dist/server/`, is byte-identical. `index.html` and the CSS differ only in the 16 `data-astro-cid-*` scoped-style ids, which Astro derives from each component's file path; mapped one to one, both files are byte-identical. The page script has the same length (33,964 bytes) but a different module order. Built unminified, before and after have the same 2,351 lines once `//#region` path comments and chunk hashes are removed; the only move is the answer-ribbon block (now `src/motion/answer-ribbon.ts`, first in the bundle) and one import line.
- Only the live design ships: a dynamic `import()` per design was tried first and rejected, because the build then emitted both designs' chunks and `/` linked both designs' CSS. The build now resolves `virtual:home-design` to the live design's `Home.astro` in `astro.config.mjs`, so the other design never enters the build: `dist/` for `current` has the same file list as before.
- `HOME_DESIGN=melo` builds; its `index.html` carries `melo`'s own scoped ids, and is otherwise identical to `current`'s. `HOME_DESIGN=melo` in `astro dev` serves `src/designs/melo/Home.astro`. An unknown name stops the build with `Unknown HOME_DESIGN`.
- `npm run check:designs` builds `current` and `melo`. With a broken import in `melo` it reports `melo: build failed` and exits 1.
- With `src/designs/melo/` deleted and its entry removed from `src/designs/index.ts`, `npm run build` and `npm run check:designs` pass, and `current`'s output is as above.
- Preview command: `HOME_DESIGN=melo npm run build`, then `npx wrangler versions upload --dry-run` compiles the upload with no errors (Wrangler 4.151.2). `npx wrangler preview --name home-melo` itself was not run: it needs Cloudflare access to the account.

- Rebased onto `main` at `f740422` (the newsletter change): `npm run build` and `npm run check:designs` pass, and against that revision's build the result is the same as above. The three `/newsletter/` pages are byte-identical, and `dist/client/wrangler.json` differs only in the absolute path of the folder it was built in.

Not checked: a real Cloudflare preview deployment, `astro check` (not installed), and the rendered page in a browser.

## 29 October 2026: newsletter interest list

Run against the newsletter change on its task branch, with the forms Worker under `wrangler dev` on port 8790 (local D1, `SITE_URL` and `ALLOWED_ORIGINS` set to `http://localhost:4335`) and the site under `astro dev` on port 4335 with `PUBLIC_FORMS_URL=http://localhost:8790`, in a Chromium-based browser and with `curl`. `npm run build` passed with and without `PUBLIC_FORMS_URL`; `tsc` passed for the Worker; `wrangler deploy --dry-run` bundled it. No remote database existed; nothing was sent to production.

- Worker, JSON (`Accept: application/json`, allowed Origin): a new address returned 200 `accepted` and was stored lowercased with `created_at`, `consent_version` `2026-10-29` and `source` `footer`; the same address again returned 200 `accepted` and no second row; `nope` and an empty address returned 422 `invalid` with an `email` field error; a filled `nickname` honeypot returned 400 `rejected` and stored nothing; a JSON body and a 20 KB body returned 400 `rejected`; responses carried `Access-Control-Allow-Origin` for the allowed origin and `Vary: Origin`, and `OPTIONS` answered 204 with the same origin.
- Worker, refusals: a foreign Origin and a missing Origin returned 403; `GET` returned 405; an unknown path returned 404.
- Worker, without JavaScript: valid and invalid addresses redirected 303 to `/newsletter/subscribed/` and `/newsletter/invalid/` on `SITE_URL`. With the table renamed to simulate a database failure, JSON returned 503 `unavailable`, the form POST redirected to `/newsletter/error/`, and the log line held only the D1 error text.
- Rate limit: the sixth request from one IP within a minute (invalid attempts count) was answered as rate-limited, redirecting to `/newsletter/error/`.
- Browser, with JavaScript: the form posted cross-origin from `localhost:4335` to `localhost:8790` as one `POST` with no preflight. Typing an address, Tab to Subscribe and Enter showed the thanks message in the `role="status"` element, cleared the field and left focus on the button. The field kept its visible label, `autocomplete="email"` and `aria-describedby` (error and consent); the honeypot had `tabindex="-1"`. Earlier the same day, against the first build, the invalid-address error kept focus in the field and the layout had no overflow at 375px; those parts are unchanged.
- Browser, no-JavaScript path: simulated by submitting with `HTMLFormElement.prototype.submit`, which bypasses the script; it landed on `localhost:4335/newsletter/subscribed/` with title "Interest noted | Augur", `noindex` and the message. JavaScript was not turned off in the browser.
- Offline build (no `PUBLIC_FORMS_URL`, `astro preview` on port 4336): the form had `method="dialog"`, no `action`, no consent line and no honeypot; submitting said "Email sign-up isn’t connected yet, so nothing was sent or saved." and stayed on the page.

Not checked: a browser with JavaScript turned off, a real screen reader, Safari and Firefox, a deployed Worker or remote D1 database, the rate limit across Cloudflare locations, and the JavaScript path's server-side error messages in the browser (checked only as JSON).

## 26 October 2026: homepage browser checks

Run against `main` at fd9018e (`npm run build`, then `astro preview`) in a Chromium-based browser. Findings are filed as comments on Track task #7 and are not fixed here.

- Phone and tablet: at 390px and 768px the page had no horizontal overflow. The mobile menu dialog opened as a modal, kept Tab and Shift+Tab inside it, closed on Escape and returned focus to the menu button, and closed when an in-page link was chosen. Choosing a link left focus on the menu button instead of the target section. The FAQ reveal in [FaqItem.astro](../../src/components/content/FaqItem.astro) brought the opened question into view. The tab reveal in [tabs.ts](../../src/motion/tabs.ts) ran but overshot in the How taking part works tabs, leaving the panel top 40 to 88px above the viewport. Several small links (20px or 17px tall) fall under the 24px WCAG 2.2 target size.
- Keyboard: the tab order from the skip link through the header, hero and first tab was logical, every focused element had a 2px outline, tabs followed the manual-activation pattern (arrows and Home/End move focus, Enter selects), and the desktop navigation disclosure opened with Enter and closed with Escape. Not walked: the full page tab order below the first section.
- No JavaScript: scripts were blocked with a `script-src 'none'` response header. The page rendered without overflow, but only the first panel of the use cases, walkthrough and roadmap tabs was readable; the rest are hidden and unreachable. The `<noscript>` navigation fallback could not be exercised, because that method does not switch off scripting for `<noscript>`. A browser with JavaScript turned off is still needed.
- Reduced motion: simulated by rewriting the `prefers-reduced-motion` media queries and `matchMedia` through a local proxy, not by an operating-system setting. Infinite animations fell from 16 to 0, total running animations from 303 to 21 (the remainder were 0.01ms colour transitions), and smooth scrolling was off. Not checked: how each scene looks under the setting.
- Print: simulated by applying the `@media print` rules on screen. The header, announcement and footer were hidden and motion was removed. Print preview, page breaks and print colours are unchecked; the page may print light text on a white page.
- Accessibility: landmarks (banner, three named navigation regions, main, footer, a labelled complementary region), one `h1`, no duplicate ids, no unnamed links or buttons, a skip link whose target exists and a labelled newsletter field with an error association were present. Text contrast was computed for 483 text elements in the default dark state at 1024px: none fell below 4.5:1 (3:1 for large text) against solid backgrounds. Not checked: text over images or gradients, hover and focus states, non-text contrast, screen readers, forced colors, 200% zoom and light scheme.
- External links: all 22 `http` destinations in [links.ts](../../src/data/links.ts) returned HTTP 200 on 26 October 2026 with GET after redirects. `x.com` pages answer 200 from a login wall, so they show reachability only; `xShare` redirects to the X login page. `mailto:contact@augur.net` was not tested and its inbox is unconfirmed. Of these, the 12 `http` destinations rendered on `/` were compared with the page.

Not checked in this run: browsers other than the built-in Chromium-based pane, a real phone, widths above 1024px, Safari or Firefox behaviour, page performance, and the newsletter form (no form was submitted).

## 27 October 2026: design-system 0.3.0 square-cut icons

Checked on the #28 task branch against its base (`main` at `b20c1c1`) with the `0.3.0` tarball installed, using Chrome driven over the DevTools protocol against two dev servers (base and branch). `npm run build` completes. The six glyphs render square-cut at 320, 390 and 1280px in the dark scheme: the desktop header chevrons, the footer and hero arrows, the announcement close, the walkthrough details chevron (closed and rotated open), the walkthrough and outcome checks, the roadmap check and plus, and the answer-chip and gate checks. The page has no horizontal overflow at 320px, and the rendered icon boxes match each call site's size (10 to 22px). Both hand-drawn checks draw in under normal motion (dash offset 1.05 to 0, total length 15.56, matching the DS path) and end complete. With `prefers-reduced-motion: reduce` they render complete with no running animation. Under print media they render complete. In the built `dist/client/index.html` all six glyph paths are inlined and both checks are polylines with a static `stroke-dasharray:1 3`, so they show complete without JavaScript. Light does not apply: `PageLayout.astro` hardcodes `class="dark"` and there is no light scheme. Before and after screenshots of each affected section at the three widths were taken as viewport-clipped element captures, not full-page; they are not stored in the repository. Not checked: a real no-JavaScript browser session (checked from the built HTML only), other browsers, a real phone, and the print preview's page layout.

## 24 October 2026: design-system 0.2.0 alignment

Checked on 24 October 2026 against `main` with the `0.2.0` tarball installed from the release URL: `npm ci` and `npm run build` complete, and React is not installed; at 1280 and 390px, in light and dark OS schemes, with reduced motion, full motion and without JavaScript, computed element styles match except the font fallback lists after the first family and the reduced-motion durations. Full-page screenshots are identical at 1280px and without JavaScript. At 390px with reduced motion, after a viewport resize, `main` leaves a 28px gap under the walkthrough steps that this version does not; injecting the 0.01ms duration into `main` removes it. Link focus is 2px Green at 6px once the ring's transition settles, and filled-button hover and pressed, the tenet hover edge, `--card` and `--border` resolve to the same values as on `main`. Not checked: animation playback and other browsers.

## 19 October 2026: landing page and icon migration

`npm run build` passed for the landing page and after the icon package migration. Desktop review covered rendering, use-case selection and the combined walkthrough/REP display. The icon migration compared 25 previously copied SVGs with packaged shapes and matched all 82 rendered icon instances before and after replacement.

## 15 November 2026 — content dividers and blog filters

Checked the working tree on `feat/consistent-page-headers`, based on `e887ff3`, from a local production build in Chromium 156. `npm run build` passed.

- Rendered the site at 1440px and 390px and checked for horizontal overflow and remaining divider borders. Visually inspected the homepage groups, blog filters and featured post, article contents menu, REP comparisons, product facts, About principles, contact columns, brand examples and a fork guide table.
- Tab and Enter selected all four blog topics. The active topic had a Green underline, a transparent background and a visible keyboard focus ring. The topic query and displayed posts updated. The filters wrapped at 320px without horizontal overflow.
- The article contents menu opened with an opaque quiet surface. Escape closed it and returned focus to its summary. The sticky site header used the quiet surface after scrolling.
- With JavaScript disabled, the blog filters stayed hidden, the page headings and product link rendered, and a FAQ disclosure opened from the keyboard. Reduced motion settled the blog underline, forced colors rendered its selection mark, and print media hid the article contents menu and rendered the article's thematic break with a zero-width border.

Safari, Firefox, real phones, screen readers and a deployed site were not checked in this pass.

## 15 November 2026 — blog folder tabs

Checked the working tree based on `7e346c8` in Chromium 156. `npm run build` passed. At 1440, 1024, 768, 600, 390 and 320px, the folder shapes measured 50px tall, the labels stayed on one line and the page had no horizontal overflow. The tabs wrapped onto additional rows at smaller widths.

Tab and Enter selected all four topics with a visible focus ring, updated the topic query and displayed the corresponding posts. Reduced motion settled the underline, forced colors rendered the selection mark, and print media displayed all four labels. With JavaScript disabled, the filters stayed hidden and the posts rendered.

Safari, Firefox, real phones and screen readers were not checked in this pass.

## 25 November 2026 — design system 0.4.0

Built the site twice in Chromium 156: `main` at `71b16a0` with `0.3.0`, and this branch with a locally packed `0.4.0` tarball from the design-system branch (the release did not exist yet). `npm run build` passed for both. Full-page screenshots of `/`, `/faq/`, `/blog/`, a blog post, `/rep/`, `/about/`, `/products/`, `/contact/`, `/brand/`, `/learn/how-augur-answers-a-question/`, `/learn/fork/` and `/whitepapers/augur-v2/` at 1440px and 390px, with reduced motion, matched pixel for pixel, except the whitepaper's inline commit hash: on Linux, without `ui-monospace`, `<code>` outside prose now falls back to the generic monospace face (see [design reference](../reference/design.md#design-system-alignment)).

Computed styles matched on the homepage between the two builds: outline button edge at rest and on hover (edge and fill), a probe field's invalid rule, placeholder colour, hover fill and focus rule, the text-action easing, and the content width at 1440px and 390px.

Keyboard, Safari, Firefox, real phones and screen readers were not checked in this pass.

## 3 December 2026 — Products, Augus's review

On `feat/products-augus-review` (from `next` at 9477f3de), uncommitted. `npm run build` completes with 38 pages; the built `/products/` contains no code name and names no other oracle. On the dev server in the desktop app's browser pane at 1440px, 1280px and 375px wide: the page has six sections and 700 words in `main` (954 before); the rail reads 1 Ask, 2 Answer, 3 Dispute, 4 Escalation game, a tick for Final, 5 Fork; at 1440px the Answer step's rising reward counted 0.0 to 2.5 $REP and 15.0 to 12.5 $REP, then showed 12 h, and Alice's 15 $REP landed under it; the Dispute, Final and Fork steps showed Augus's words; every step's picture is 360px tall at 1440px and 1280px, and the stage is 661px at 1440px (667px on `next`); the fork section played two holders to Yes and six to No and then emptied No; the slip showed its new label, "Other trader" and "The oracle reported No."; no console errors; at 375px nothing is wider than the page. The pane was hidden for part of the pass, which stops animation frames, so motion was watched only at 1440px. Every sentence of Augus's in the steps and the fork section was read against the January 2026 Augur Lituus whitepaper (§2.1, §2.2, §4.1, §4.2.2, §4.2.4, §4.3, §4.3.1-4.3.3, §4.4.2-4.4.4, §4.5, §5.1, §5.3); what was corrected is in [decisions](decisions.md#3-december-2026). Not checked: keyboard on the rail, no JavaScript, reduced motion, print, Safari, Firefox, real phones and screen readers.

## 4 December 2026 — Products, six suggestions

On `feat/products-augus-review`, uncommitted, on the dev server at port 4328 in the desktop app's browser pane. At 1440px: the rail reads 1 Ask, 2 Answer, 3 Challenge ("Only if someone disagrees"), 4 Escalation game, a tick for Final, 5 Fork ("Only at the fork threshold"); the Answer step's words are 350px tall and the Fork step's 396px, so the stage stays 492px and every step's picture 360px; Augur Lituus's figure ends on "You were right, and you are paid."; the fork section's closing paragraph is three sentences, ending on the forking layer; no console errors. At 375px nothing but the rail, which scrolls sideways by design, is wider than the page. Not built; not checked: keyboard, no JavaScript, reduced motion, print, Safari, Firefox, real phones and screen readers.

## 4 December 2026 — Products, the figures rebuilt

On `feat/products-augus-review`, uncommitted, on the dev server at port 4328. `npm run build` completes with 38 pages; the built `/products/` contains no code name and names no other oracle. In the desktop app's browser pane the page loads with no console errors and has six sections and 709 words in `main` as shown, with one step open.

Filmed in headless Chromium over CDP, in real time, at 1440px wide: the seat figure, the slip (one full run, about 18 seconds), the readers' cards (all six causes and "It only takes one."), the stage through Ask, Answer, Challenge, Escalation game and Final, and the fork section (three beats of four seconds). The Fork step was opened from the rail and captured at rest at 1440px and 375px. At 375px: the slip (19 seconds), the stage (13 seconds, across the first change of step) and the fork section (13 seconds). With scripts off, and with reduced motion, the seat figure, the slip, the cards, the fork section and three of the stage's steps each show their finished picture.

Measured in the page at 1440px: the slip is 672px tall; its header and closing line start at 716px and its rows' words at 736px and 1032px; each half of the pot is as wide as the bet over it. The two cards' values start 200px from their cards' edge and their closing sentences stand on one line. The fork section's tile and its points are both 536px tall, and the drawing ends at the tile's padding. The rising reward's amounts sit beside its square from 1260px up and under it below that, where the column is narrower than 248px. The stage is 641px tall at every step, each step 492px and each picture 328px, so nothing moves when it turns.

Both fork drawings were measured at twenty widths from 320px to 1920px with scripts off: at every one the last branch ends on the bar's right edge, no bar is wider than its branch, and the holders of each branch stand in one row. At 320px, 360px and 375px nothing but the rail, which scrolls sideways by design, is wider than the page. A first pass had found the fork section's last branch reaching up to 25px past the bar between 1024px and 1300px, both drawings and "You lose" too wide at 320px and 360px, and the holders on two rows on phones; the sizes now follow the drawing's own width (a size container), and the cards' names take less room under 375px.

Every amount added to the pictures was read against the January 2026 Augur Lituus whitepaper: a challenge stakes twice the stake before it (§4.1); 80% of a losing stake goes to the winning side and 20% is burned (§4.3.1); the reward rises in a straight line from zero and the rest of the fee is burned (§4.4.2-4.4.4); a sixth of a 15 $REP fee after 12 hours is 2.5 $REP, with 12.5 $REP burned (§4.5).

Not checked: the cards' and the seat figure's motion on a phone; the stage's later steps playing at 375px; widths between 376px and 1023px other than by measurement; keyboard on the rail; print; Safari, Firefox, real phones and screen readers. The stage still reads reduced motion once, when the page loads.

## 4 December 2026 — Products, three figures redrawn

On `feat/products-augus-review`, uncommitted, on the dev server at port 4328. This replaces what the section above says of the seat figure, the slip and the readers' cards; the rest of it stands. `npm run build` completes with 38 pages; the built `/products/` contains no code name, names no other oracle, and no longer contains "Who resolves it?" or "An open protocol". In the desktop app's browser pane a fresh load has no console errors, the slip, the switch and the crowd are all playing, and `main` has six sections and 638 words as the browser counts them, with one step open (709 before); the slip has 54, the block under the band 78 and the crowd 18.

Filmed in headless Chromium over CDP, in real time: the slip for one full run of seventeen seconds at 1440px and at 375px; the crowd at 1440px, at 1100px (nine seconds) and at 375px (twelve seconds, one full round); the row of three tiles at 1440px, and for three seconds at 1100px, where the switch flips to No under its first cause. Stills: with reduced motion the problem section at 1440px and 1024px; with scripts off the slip, the row of three tiles and the crowd at 375px; with reduced motion the crowd at 1440px. Each shows its finished picture: the slip's four sentences as a list with both results, the switch on No over the six causes in small print, and the crowd's end.

Measured in the page with scripts off at thirteen widths from 320px to 1440px (320, 375, 599, 600, 700, 1024, 1060, 1100, 1200, 1201, 1280, 1343, 1440): nothing is wider than the page; each bet and its result stand on one line (a first pass had them on two lines at 600px, 1024px, 1200px, 1201px and 1280px, so the amount's size now follows its tile's width, 17.4px at 1024px and 24px from 1343px up); the crowd's people are evenly stepped, its rows end flush with the tile's inner edges and the middle row is offset by half a step; the three tiles are equal, with their names at one height and their contents at one height. While playing, the slip is 392px tall at 1440px and 480px at 375px, the block under the band 481px at 1440px, and the crowd's tile 417px at 1440px and 354px at 375px. At rest the crowd's tile is 24px taller, since its three lines stand together (441px at 1440px, 378px at 375px).

Not checked: the switch's later causes and the crowd's later rounds on film; widths between 376px and 1023px other than the three measured; print; keyboard; Safari, Firefox, real phones and screen readers.

## Products: the problem's figure as a score (4 December 2026)

- `npm run build` passes (38 pages).
- Not checked: the figure has not been seen playing on the page, and no widths, reduced-motion or no-JavaScript states were measured. Only the standalone sketch was filmed, at 1440px and 375px.

## 4 December 2026 — $REP, Augus's review

On `feat/rep-augus-review` (from `next` at 9477f3de), uncommitted, on the dev server at port 4329 in the desktop app's browser pane. At 1440px and 1024px "What a lie costs." has three tiles whose labels each keep one line ("Earned by a correction" included) and whose numbers and pictures stand on the same lines; the earned tile's four Green squares stand over ten Paper ones, the same rows as the doubling tile's. The burn sentence under the fee tile starts at the same left edge as the lead and the fee's squares (670px at 1440px), 24px under the tile. The Earn tile and "Just hold." show their new sentences. At 375px nothing is wider than the page and the burn sentence takes the full column. The whitepaper passages quoted in [decisions](decisions.md#4-december-2026) were read again in the PDF (§2.2, §4.1, §4.3.1, §4.4.4, §4.5, §5.3). Not built; not checked: the tiles' motion (the pane was hidden), keyboard, no JavaScript, reduced motion, print, Safari, Firefox, real phones and screen readers.

## 4 December 2026 — $REP, three corrections to the figures

On `feat/rep-augus-review`, uncommitted, on the dev server at port 4329. `npm run build` completes with 38 pages. Filmed in headless Chromium over CDP, in real time, at 1440px wide: in "One token, two roles." the amounts count −3 to −15 and +3 to +12 with "$REP" beside the number in every frame and no zero; in "What a lie costs." the lost stake is four squares in the soft red beside one open square; in the timeline the REPv2_Yes_1 card is lit in every frame while the years take the light in turn. Not checked: these three at phone widths, no JavaScript, reduced motion, keyboard, print, Safari, Firefox, real phones and screen readers.

## 4 December 2026 — Products, the problem's figure as a phone

On `feat/products-phone-figure` (from `next` at b94a8568), uncommitted, on the dev server at port 4331. `npm run build` completes with 38 pages. Filmed on `/products/` in headless Chromium over CDP, in real time, at 1440px, 1024px and 390px wide: the screen wakes with the bet, the news and the resolution land in turn and push the older ones down, the ages change, the phone drops and dims and the line comes up, and the screen sleeps before the next round; no console errors; no sideways scroll at any of the three widths. At 1440px each notification's text stays on one line; at 390px "The oracle reported No." takes two. Reduced motion (emulated) shows the line over the phone with all three notifications at full strength, with the time and date. With scripts disabled the figure is the same picture without the time, the date and the wallpaper. The time and date were seen only in the headless browser's own locale (en-US, 12-hour clock) and time zone.

Later the same night the page was measured at 320, 340, 360, 390, 414, 480, 600, 768, 900, 1023, 1024, 1100, 1280 and 1440px wide: no sideways scroll and no element overflowing the figure at any of them. At 320px "The oracle reported No." first took four lines beside "−$100", so below a 340px-wide figure the frame and the tiles give up some padding; after that it takes two lines at 320px, and the notifications take at most two lines at every width measured.

Not checked: other locales and 24-hour clocks in a real browser, print, keyboard and screen readers, and the figure seen by the owner.

## 4 December 2026 — Products, the phone polished, with the new market first

On `feat/products-phone-figure`, uncommitted, on the dev server at port 4331. `npm run build` completes with 38 pages. Filmed on `/products/` in headless Chromium over CDP, in real time, at 1440px and 390px wide: the screen wakes with the new market, then the bet, the news and the resolution land in turn and push the older ones down, the ages change, the phone drops and dims and the line comes up; no console errors. Measured at 320, 340, 360, 390, 414, 480, 600, 768, 900, 1023, 1024, 1100, 1280 and 1440px wide: no sideways scroll and no element overflowing the figure. The phone is 296 × 588px from 390px up and 232 × 461px at 320px; the figure is 752px tall at 1440px (557px before, with three notifications and the square phone). "New market: Will the trial succeed? Bet on it." takes two lines at every width, "The oracle reported No." takes two at 320px and 340px, and every other notification one. Reduced motion (emulated) shows the line over the phone with all four notifications and the time and date; with scripts disabled the same picture without the time and date, the wallpaper still there.

Not checked: other locales and 24-hour clocks in a real browser, browsers without backdrop-filter, print, keyboard and screen readers, and the figure seen by the owner.

## 4 December 2026 — Products, the phone flat and without its tile

On `feat/products-phone-figure`, uncommitted, on the dev server at port 4331. `npm run build` completes with 38 pages. Filmed on `/products/` in headless Chromium over CDP, in real time, at 1440px and 390px wide: the same round as before (the new market wakes the screen, then the bet, the news and the resolution, then the line); no console errors; the figure has no tile and the wallpaper's light lies under the notifications. Measured at 320, 340, 360, 390, 414, 480, 600, 768, 900, 1023, 1024, 1100, 1280 and 1440px wide: no sideways scroll and no element overflowing the figure. The phone is 296 × 578px from 360px up and 272 × 531px at 320px; the figure is 678px tall at 1440px. "New market: Will the trial succeed? Bet on it." takes two lines at every width and every other notification one.

Not checked: other locales and 24-hour clocks in a real browser, print, keyboard and screen readers, and the figure seen by the owner.

## 4 December 2026 — Products, the phone's words larger and its round slower

On `feat/products-phone-figure`, uncommitted, on the dev server at port 4331. `npm run build` completes with 38 pages. Filmed on `/products/` in headless Chromium over CDP, in real time, at 1440px and 390px wide, with frames at 2, 4.5, 7, 9.5, 12.5 and 16.3 seconds: one, two, three and four notifications on the screen in turn, then the line; no console errors. Measured at 320, 340, 360, 390, 414, 480, 600, 768, 900, 1023, 1024, 1100, 1280 and 1440px wide: no sideways scroll and no element overflowing the figure; the message is 15.7px from 390px up and 13.3px at 320px; "New market: Will the trial succeed? Bet on it." takes two lines and every other message one, at every width. With reduced motion (all four on the screen) the lowest notification ends 87px above the foot of the screen at 320px and 106px above it at 1440px. The figure is 691px tall at 1440px.

Not checked: other locales and 24-hour clocks in a real browser, print, keyboard and screen readers, and the figure seen by the owner.

## 4 December 2026 — Products, the phone's loss as a sentence

On `feat/products-phone-figure`, uncommitted, on the dev server at port 4331. `npm run build` completes with 38 pages. Filmed on `/products/` at 1440px and 390px wide: "The oracle reported No." on one line and "You lost $100." under it in the red of a loss; no console errors. Measured at 320, 360, 768, 1024 and 1440px wide: no sideways scroll and no element overflowing the figure; with all four notifications on the screen the lowest ends 90px above the screen's foot at 320px and 109px above it at 1440px.

Not checked: other locales and 24-hour clocks in a real browser, print, keyboard and screen readers, and the figure seen by the owner.

## 4 December 2026 — Products, the phone shows time passing

On `feat/products-phone-figure`, uncommitted, on the dev server at port 4331. `npm run build` completes with 38 pages. Logged in headless Chromium over CDP through one round in real time at 1440px wide, with the visitor's time at 10:05 on Friday 4 December: the screen wakes on "Friday, November 13", 9:16, with the new market "now"; at 3.1 s the clock rolls to 9:22 and the new market says "6m ago", and the bet lands "now"; at 5.9 s the date and clock roll to "Thursday, December 3", 5:54, and both say "2w ago", and the news lands; at 8.4 s they roll to "Friday, December 4", 10:05, the three say "3w ago", "3w ago", "1d ago", and the result lands "now"; the line comes at 11.6 s; while the screen sleeps before the next round it goes back to 13 November. Frames filmed during two rolls show the old date and time leaving upward and the new coming up. No console errors. With reduced motion (emulated) at 320px and 1440px the screen shows the visitor's date and time with "3w ago", "3w ago", "1d ago", "now".

Not checked: other locales and 24-hour clocks in a real browser, a visitor whose time is just after midnight (the news's date is then two days back while it says "1d ago"), print, keyboard and screen readers, and the figure seen by the owner.

## 4 December 2026 — Products, the phone's notifications named and the last held longer

On `feat/products-phone-figure`, uncommitted, on the dev server at port 4331. `npm run build` completes with 38 pages. Logged through one round at 1440px: the settlement lands at 8.8 s and the line comes at 13.3 s, and the next round starts at 19 s; no console errors. Measured at 320, 340, 360, 390, 414, 480, 600, 768, 900, 1023, 1024, 1100, 1280 and 1440px wide: no sideways scroll and no element overflowing the figure. Every top line takes one line, except "Will the trial succeed?" over the bet at 320px, which takes two; "Will the trial succeed? Bet on it." breaks after the question at 1440px and 320px (filmed); "The antibiotic trial succeeded." and the settlement take two lines, "Bet placed: $100 on Yes." one. With reduced motion and all four on the screen, the lowest notification ends 56px above the screen's foot at 320px and 88px above it at 1440px.

Not checked: other locales and 24-hour clocks in a real browser, print, keyboard and screen readers, and the figure seen by the owner.

## 4 December 2026 — Products, the closing line in the phone's place

On `feat/products-phone-figure`, uncommitted, on the dev server at port 4331. `npm run build` completes with 38 pages. Filmed on `/products/` in headless Chromium over CDP at 1440px and 390px wide, at 12.6, 13.7, 14.2 and 15.1 s into a round: the phone with all four notifications; the phone gone and "To rig the payout," come up; the second half coming; the whole line, centred where the phone stood (at 1440px on the heading's middle). No console errors. The playing figure is 591px tall at both widths. Measured at 320, 360, 414, 768, 1024, 1280 and 1440px: no sideways scroll and no element overflowing the figure.

Not checked: the round in a real browser, other locales and 24-hour clocks, print, keyboard and screen readers, and the figure seen by the owner.

## 5 December 2026 — Products, where resolution can go wrong as six pictures

On `feat/products-phone-figure`, uncommitted, on the dev server at port 4331. `npm run build` completes with 38 pages. Measured on `/products/` in headless Chromium over CDP: at 1440px the block is 1248px wide and 683px tall, the heading 36px over three lines, the six tiles 413 × 132px, 4px apart, and the close and the two readers start on the tiles' column edges (0, 417, 835px); at 390px it is 342px wide and 1080px tall, the heading 26px, one column of tiles 92px tall. No sideways scroll, no element overflowing, no console errors at either width. The animations' own clocks, read 1, 3 and 5 s after the block came into view at 1440px, follow the set delays: the question at 0.3 s, the rule's sentences at 1.4 and 2.5 s, "Someone can flip it" at 4.5 s, the tiles from 5.3 s 0.65 s apart, the close at 9.05 s and the readers at 9.99 and 11.73 s; once all have played, every piece is fully shown. Filmed at both widths: one piece comes at a time and each stays.

Not checked: a real browser, print, keyboard and screen readers, reduced motion (the markup is the finished block and the script leaves it as it is), and the block seen by the owner.

## 5 December 2026 — Products, where resolution can go wrong in one looping tile

On `feat/products-phone-figure`, uncommitted, on the dev server at port 4331. Measured on `/products/` in headless Chromium over CDP. At 1440px the block is 1248 × 294px: the tile 500px wide on the left, the words from 580px, the phone section's own columns; "Who has the final say?" 36px on one line, the rule 24px on two; the readers start 208px down and end with the tile's foot. At 1024px it is 311px tall, the heading 28px, the rule 20px on three lines. At 768px (one column) 586px; at 390px 613px, the tile 342 × 230px. Every cause name takes one or two lines beside its picture at 1440, 1024 and 390px. Filmed at 1440px: the whales, then 2.6 s later the committee, the step square moving with it. With reduced motion emulated the tile is the list of six with small pictures, each name on one line at 390px (block 803px) and on one or two at 1440px (323px). No sideways scroll, no element overflowing and no console errors at any width checked.

Not checked: a real browser, print, keyboard and screen readers, and the block seen by the owner.

## 5 December 2026 — Products, where resolution can go wrong in tiles under a band

On `feat/products-phone-figure`, uncommitted, on the dev server at port 4331. Measured on `/products/` in headless Chromium over CDP. At 1440px the block is 1248 × 386px: the band 48px tall; the causes' tile 477 × 334px; the question's tile 767 × 180px ("Who has the final say?" 36px on one line, the rule 24px on two); the readers' tiles 382 × 150px each, their sentences on one and two lines. The band's square and every tile's name square start 40px in. At 1024px 395px tall; at 768px 650px; at 390px 754px, one tile under another, the band 44px. Cause names take one or two lines at every width. No sideways scroll, no element overflowing and no console errors at any width checked.

Not checked: a real browser, print, keyboard and screen readers, reduced motion since the tiles (the list in the causes' tile was checked before them), and the block seen by the owner.

## 5 December 2026 — Products, the words that roll over the question

On `feat/products-phone-figure`, uncommitted, on the dev server at port 4331. Filmed on `/products/` in headless Chromium over CDP, in real time. At 1440px the tile is 668 × 417px; the card 588 × 136px, the answer's cell 136 × 136px; every line and every state of the answer shows at its time (open with the caret, the question, No, Yes, the check's line, Final answer), and the round starts again on "Augur Lituus is open.". At 390px the tile is 342 × 248px, the card 302 × 98px and the cell 96 × 98px; "challenge." fits at 48px. At 1024px the tile is 503 × 302px and takes the phone's sizes (its inside is under 460px), the card 439 × 120px. The large words' left edges sit within 2px of the card's. No overflow and no script errors at either width. With reduced motion the tile shows "No one can veto it." over the final answer.

Not checked: a real browser, print, keyboard and screen readers, widths between 1025px and 1439px, and the picture seen by the owner.

## 5 December 2026 — Products, "Augur Lituus is open." standing still

Same branch and server. Filmed on `/products/` in real time at 1440px and 390px. At 1440px the tile is 668 × 432px, the card unchanged at 588 × 136px; at 390px the tile is 342 × 286px. "Augur Lituus is open." stays in place through the round and the fade between rounds; the Green squares sit on the baseline after "ask", "answer", "challenge", "check", "veto it" and "open". No overflow and no script errors.

Not checked: a real browser, print, keyboard and screen readers, and the picture seen by the owner.

## 5 December 2026 — Products, the answers in an L of wells

Same branch and server, filmed on `/products/` in real time. Tile sizes: 668 × 432px at 1440px (wells 159 × 174px), 631 × 393px at 1280px, 591 × 409px at 1210px, 547 × 356px at 1100px, 503 × 298px at 1024px and 342 × 274px at 390px (the narrow layout from 1024px down: words across the top, the question's well beside two 60px answers' wells). The words' capitals start level with the wells' top; "challenge." fits beside the column at every width checked; the No is struck once Yes is in; no overflow and no script errors at any width.

Not checked: a real browser, print, keyboard and screen readers, reduced motion since the L, and the picture seen by the owner.

## 5 December 2026 — Products, the answer's field

Same branch and server, filmed on `/products/` in real time. Tile sizes: 668 × 340px at 1440px (card 588 × 118px, field 147 × 70px; the copy beside it is 345px), 591 × 329px at 1210px, 547 × 308px at 1100px, 503 × 250px at 1024px and 342 × 240px at 390px (the narrow layout from 1024px down: 22px lead, 48px verb, 16px question, 30px answer). Six frames at 1440px through a round: "–" while the question comes in, No, Yes, the check's line over the card, and "Final answer" over "Yes." with its Green square; one No or Yes at a time. "In Augur Lituus, anyone can" stays on one line at every width checked; no overflow, nothing outside the tile and no script errors at any width.

Not checked: 1280px, a real browser, print, keyboard and screen readers, reduced motion, and the picture seen by the owner.

## 5 December 2026 — Products, the problem's block one sentence at a time

Same branch and server, filmed on `/products/` in real time. The block is 1248 × 351px at 1440px, 1004 × 313px at 1100px, 736 × 528px at 800px and 342 × 501px at 390px (the question's tile over the causes' tile below 1024px). At 1440px, frames at 1.5, 5.4, 5.7, 6.5 and 11 seconds: "The market follows its oracle." with the first cause, the second sentence rolling in with the third cause at 5.2 seconds, one sentence on screen at a time; on wide tiles the sentence's last line is level with "It only takes one.". No overflow, nothing outside the block and no script errors at any width.

Not checked: a real browser, print, keyboard and screen readers, reduced motion, and the block seen by the owner.

## 5 December 2026 — Products, the rule's sentences stay

Same branch and server. Looked at in the desktop app's Browser pane (Chromium, in front) at 800 × 726, and filmed in headless Chromium over the DevTools protocol in real time: each run lands on `/products/#problem` and scrolls down with the mouse wheel. Sizes: 1625 × 885, 1440 × 900, 1100 × 800, 800 × 726 and 390 × 844. Before the change everything rendered in both: the owner's complaint was the sentence that leaves.

After the change, at every size, the first sentence is in 0.3 seconds after the scroll and both are in by 2.5 seconds. Both are still there at 6 and 9 seconds, and the causes go on turning. The block is 1248 × 351px at 1440px and 1004 × 313px at 1100px, both unchanged. It is 736 × 557px at 800px and 342 × 558px at 390px, taller by the second sentence's room. On wide tiles the last line is level with "It only takes one.". Under emulated reduced motion, at 1625px, both sentences and all six causes show from the start. No script errors.

Landing on `#problem` at any of these sizes, the block starts at the fold or below it: the band is the last thing on the first screen.

Not checked: Firefox and Safari, print, keyboard and screen readers, no JavaScript, and the block seen by the owner.

## 5 December 2026 — Products, the question in three tiles

Same branch and server, filmed in headless Chromium over the DevTools protocol in real time: each run lands on `/products/#problem` and scrolls down with the mouse wheel, at 1440 × 900, 1100 × 800, 800 × 726 and 390 × 844. The sentences' tiles are hidden on landing at every size, the first is in about a second into the scroll and both by 2.5 seconds, and both are still there at 9 seconds. No script errors and no sideways scroll.

Measured after the sentences were in. At 1440px the causes' tile and the column are both 299px tall; the three tiles are 89, 101 and 101px, the question 36px and the sentences 23px; every line starts 40px inside its tile, and the last line ends on the same pixel as "It only takes one." At 1100px the column is 267px, as tall as the causes' tile, with a 29px question and 19px sentences; the last line ends 4px above "It only takes one." At 800px and 390px the three tiles stand over the causes' tile. Under emulated reduced motion, at 1440px, both sentences show from the start. The block was looked at in frames at 1440, 1100 and 390.

Not checked: Firefox and Safari, print, keyboard and screen readers, no JavaScript, and the block seen by the owner.

## 5 December 2026 — Products, the claim on the picture's lines

Same branch and server, in headless Chromium over the DevTools protocol, after the picture had played for nine seconds. Measured from the fonts' own metrics (Sora's capitals start 0.1725em into a line 1.125 high; a Schibsted Grotesk line 1.5 high ends 0.39em under its baseline). At 1920, 1440, 1280, 1150 and 1100px the claim's capitals start on the tile's top edge (0px) and the sentence's last baseline is on the card's foot (0px); the column is as tall as the tile, so the tile keeps its own height (340, 340, 334, 312 and 308px); the space between the claim and the sentence is 34px at 1440px and 57px at 1100px; the sentence is four lines at every width. At 1060 and 1024px the tile keeps its narrow form's 250px and the words, 254px, stand centred beside it. No sideways scroll and no script errors. Looked at in frames at 1440 and 1100px, beside a frame from before the change.

Not checked: a real browser by eye, 1024 to 1099px by eye, Firefox and Safari, and the section seen by the owner.

## 5 December 2026 — Products, the question over its sentences

Same branch and server, filmed in headless Chromium over the DevTools protocol in real time: each run lands on `/products/#problem` and scrolls down with the mouse wheel, at 1440 × 900 and 390 × 844. On landing the sentences' tile is hidden; about a second into the scroll it is in with the first sentence, the second is in by 2.5 seconds, and both are still there at 9 seconds. Under emulated reduced motion, at 1440px, both sentences show from the start. No script errors.

Measured with both sentences in. At 1440px the causes' tile is 299px and the two tiles 89 and 206px; the sentences' capitals start 34px under their tile's top and the question's 34.7px under its own; 81px is left under the last line. At 1100px the tiles are 82 and 175px, the insets 32.9 and 33.4px, and 70px is left under the last line. At 800px and 390px the two tiles stand over the causes' tile, as tall as their words (89 and 154px, 66 and 136px), with the same insets. No sideways scroll at any of the four. Looked at in frames at 1440, 1100 and 390px.

Not checked: Firefox and Safari, print, keyboard and screen readers, no JavaScript, and the block seen by the owner.

## 5 December 2026 — Products, the causes' tile tighter

Same branch and server, in headless Chromium over the DevTools protocol, with both sentences in. At 1440, 1280, 1100 and 1024px the causes' tile is 268, 260, 233 and 228px (299, 290, 261 and 254px before), its picture 113, 106, 91 and 86px tall, and the sentences 26, 24.8, 21 and 19.4px. The sentences' tile needs 167, 163, 144 and 138px of the 174, 168, 147 and 145px it has, so 13, 11.6, 9.2 and 13.1px stand between the sentences. The first sentence's capitals start 34.8, 34.4, 33.5 and 33px under its tile's top, against the question's 34.7, 34.4, 33.4 and 33px. The last line's baseline is 0.2, 0.8, 0.6 and 1px from that of "It only takes one.". At 800 and 390px, one column, the tiles are as tall as their words, the sentences 26 and 18px. No sideways scroll at any of the six. Filmed landing at 1440 × 900: the sentences still come in one after the other and stay. No script errors. Looked at in frames at 1440 and 1100px.

Every cause, two-line names included, is as tall as its picture at 1024 and 1440px, so the names fit beside the smaller pictures.

Not checked: Firefox and Safari, and the block seen by the owner.

## 5 December 2026 — Products, How it works lets the picture explain

Same branch and server, in headless Chromium over the DevTools protocol. Measured at 1920, 1440, 1400, 1366, 1280, 1279, 1201 and 1100px: the picture is 790, 790, 781, 773, 745, 697, 645 and 588px wide and 447, 447, 447, 412, 412, 360, 360 and 360px tall (the Answer step's taller at 1201 and 1100px, as before, where its amounts stand under the square); nothing in any place of any step reaches past the place's edge; the question is 22.5px from 1400px, 20.7px from 1280px and 18px below; the stage is 692px tall at 1440px. On the stage the steps' own heads are hidden at every width. Each step was played at 1440 × 900 from the rail and its sentences' opacity read at set moments: Ask's two come in at 2.2 and 4.2 seconds, Answer's three at 0.3, 1.2 and 4.2, Challenge's two at 2.2 and 4.2, Final's three at 0.5, 2.8 and 6.3, the fork's two at 0.5 and 2.1, and every one is still there at the step's end. Under emulated reduced motion at 1440px the six steps stand one under the other with their heads and all fourteen sentences. No sideways scroll at 1440, 800 and 390px. All six steps looked at in frames at 1440px, Answer and Fork at 390px.

Not checked: Firefox and Safari, keyboard and screen readers, no JavaScript, and the section seen by the owner.

## 5 December 2026 — Products, How it works polished and continuous

Same branch and server, in headless Chromium over the DevTools protocol. Continuity: a script played each step for seven seconds from the rail, pressed the next, and compared every visible piece of the picture (text, squares, rows, places, lanes) by position, size, opacity and colour at the step's end and the next step's first state. For Ask to Answer, Answer to Challenge, Challenge to Escalation game and Escalation game to Final it found 27, 41, 36 and 43 pieces and no difference at 1920, 1440, 1366, 1280, 1201, 1100, 800 and 390px. The first runs found differences that led to the fixes: a closed room still took its gap inside a grid; a piece that was still to come faded out over 0.4 seconds instead of starting out of sight; below 1100px the picture started lower in steps with longer words. The four changes were filmed at 1440px and looked at in frames: no cut, Yes carried to the app, the three payouts carried to Alice, the rising reward opening and closing with its room. Augur Lituus's place in Answer, sampled every frame: 137px at the start, 312px by 0.6 seconds as the rising reward opens, 384px by 1.5 seconds as the first answer's room opens, never shrinking. Its inset is 20px above the name and 20px under the last line in all five steps at 1440px. No sideways scroll at 1920, 1366, 1280, 1201, 1100, 800 and 390px. Stage: 666px tall at 1920 and 1440px, 640 at 1366, 660 at 1280, 679 at 1201, 731 at 1100, 899 at 800 and 1235 at 390. Under emulated reduced motion the steps stand one under the other at rest, and Challenge's closed room takes no height. Ask, Answer and Final looked at at rest at 1440px; Ask and Final at 390px; Ask and Answer at 800px.

Not checked: Firefox and Safari (the layout relies on `:has()` and subgrid), keyboard and screen readers, no JavaScript, and the section seen by the owner.

## 5 December 2026 — Products, How it works: the question sent, calmer type, spent squares gone, clicks that play

Same branch and server, in headless Chromium over the DevTools protocol.

- **Continuity.** The piece-by-piece comparison between each step's end and the next step's start found no difference for all four changes at 1920, 1440, 1366, 1280, 1201, 1100, 800 and 390px (26, 39, 32 and 35 pieces).
- **Layout.**
  - No sideways scroll at those widths.
  - Stage height: 601px at 1920, 1440 and 1366; 621 at 1280; 679 at 1201; 731 at 1100; 849 at 800; 1211 at 390. It was 666 at 1440.
  - The app's place is 60px tall from Ask's end to Escalation game and 110px in Final with Yes.
  - Augur Lituus's name and fee share one 20px line from 1280px; at 1201 and 1100px the fee stands on a second line, 12px in from the place's edge as above.
- **Ask, filmed.** At 1440, 1100 and 390px and looked at in frames: the caret alone, the question typed letter by letter, the question and the fee on their plates together, room opening in Augur Lituus, both carried across and landing, the typed question giving way to the set one, the fee marked. At 390px a second film logged the stage's state every frame (about every 50ms) and showed the typing from the caret with no other step in view. A frame in the first phone film that showed Ask's end mid-typing did not recur, and the logged state never showed it.
- **Answer, filmed at 1440px.** Alice's square fades under its plate and the seven left close up as the plate sets off. Counted at rest:
  - Alice holds 8, 7, 7, 3 and 3 squares across Ask, Answer, Challenge, Escalation game and Final.
  - Bob holds 4, 4, 2, 2 and 2.
  - The app shows none after Ask.
- **Clicks**, with real mouse events on the rail:
  - "Answer" clicked 1.5 and 2.6 seconds into Ask: the two pictures cross-fade, then Answer plays from its start (the reward counts down from 15.0 to 12.5), and Ask stands at its end once out of sight.
  - "Answer" clicked while the stage was below the fold, then the page scrolled 600px: it stayed on Answer and played.
  - "Ask" clicked: it plays from the caret.
  - The rail line from Ask to Answer reads solid white at full strength on Answer; the lines ahead read at half strength.
- **Reduced motion.** Ask stands at rest with the question in Augur Lituus, the typed one out of sight and taking no room, and the app's place 60px.
- **Looked at at rest.** Ask, Answer and Final at 1440px, with the calmer type.

Not checked: Firefox and Safari, keyboard and screen readers, no JavaScript, how the typing feels by hand, and the section seen by the owner.

## 5 December 2026 — Products, the fork section redesigned

On `feat/products-fork-redesign` (from `next` at 76a923ab), on the dev server at port 4332. `npm run build` completes with 38 pages. In headless Chromium over CDP:

- Filmed in real time at 1440px wide: the branches appear as outlines, the red squares stream down to No and its first sentence comes in, the green ones move to Yes with its sentence, the bar becomes an outline, Green crosses the Yes tile with its second sentence, No's squares pale with its second sentence, the branches withdraw and the bar fills again.
- With reduced motion the finished picture shows. Measured there at 1440, 1280, 1024, 768, 390 and 320px: no horizontal overflow; the two branch tiles are equal; the attacker's block in the bar stands over its block in No at the widths where the branches are side by side.
- Before the squares were made small, the sentences of the two branches were counted at twelve widths from 1920 to 640px: one line each from 1200px, two lines each from 768 to 1190px, and the branches one under the other below that. The loop was also filmed at 390px then.
- The closing band at 1440, 1200, 1024 and 390px: each of its two parts is one line at 1440 and 1200px.
- The Fork step of "How it works", which shares the drawing, measured at 1440px: bar 76px, branches 104px, squares 14px, colours as before.

Not checked: the loop in motion on a phone with the small squares, the Fork step's drawing at phone widths, no JavaScript, keyboard, print, Firefox and Safari (the Green crosses the tile with `clip-path`), real phones and screen readers.

## 5 December 2026 — Products, Augur Lituus's claim in one line

On `next` at `ea84b2d5` with the change uncommitted, on the dev server at port 4332. `npm run build` completes with 38 pages; in the built output `dist/products/index.html` has the heading "No one has the final say." and neither it nor `dist/products.md` has "Same question". In the app's browser pane, at 1920, 1600, 1440, 1366, 1280, 1200, 1100, 1024, 900, 768, 390 and 320px:

- The claim is Paper and breaks as "No one has" / "the final say." at every width but 768px and 900px, where it is one line. No width scrolls sideways.
- From 1100px up the claim's top is 6px to 8px above the tile's, as before (its capitals on the tile's edge), and the sentence's box ends 32px above the tile's foot (25px at 1100px and 1200px), as before. Between the claim and the sentence there is 87px to 99px.
- At 1024px the words stand centred beside the picture, 24px between claim and sentence; below that they are one column.

Not checked: no JavaScript, reduced motion, print, keyboard, Firefox and Safari, real phones and screen readers. The space between the claim and the sentence before the change was not measured; it is taken as one line of the claim less.

## 5 December 2026 — Products, Augur Lituus's claim set larger

On `next` at `1eb6f0a0` with the change uncommitted, on the dev server at port 4332, in the app's browser pane at 1100, 1200, 1280, 1366, 1440 and 1920px: the claim is 64px, 64px, 64px, 68.3px, 72px and 72px, on two lines and inside its column; between it and the sentence there is 41px, 50px, 48px, 42px, 37px and 38px; its top is 11px to 12px above the tile's (its capitals on the tile's edge) and the sentence's box ends 25px or 32px above the tile's foot, as before.

Not checked: `npm run build` after this change, widths below 1100px (the rule does not apply there), no JavaScript, reduced motion, print, Firefox and Safari, and real phones.

## 7 December 2026 — Products, the claim names Augur Lituus

On `feat/products-claim-lituus` from `next` at `17a277af`, with the change uncommitted, on the dev server at port 4333, in the app's browser pane. At 1100, 1200, 1280, 1440 and 1920px: the tile keeps its own height (307px, 316px, 333px, 339px and 340px), the claim's words need 290px to 326px of it, the claim's capitals are on the tile's top edge, there is 41px, 50px, 48px, 37px and 38px between the claim and the sentence, and the name's line starts 57px to 59px above the tile and 61px to 63px below the section's top. At 1050px and 375px the name is inside the column on its own line, the claim keeps its two lines and nothing is wider than the column or the page. With `?motion=replay` at 1440px, sampled every 50ms to 100ms: the roll starts 900ms after the heading is on screen, the rolling word's window and the words move together (168px to 243px wide), the name is in at 1.7s, the sentences at 2.4s, 2.9s and 3.4s, the picture asks its question at 3.9s, and at 4.2s the heading is the markup's. On a fresh visit (session storage cleared, scrolled down from the top in 40px steps), the heading was held by the reveal until it landed, the roll started 940ms after that, and the picture asked its question 3s after the roll. `npm run build` completes.

Not checked: no JavaScript, reduced motion, print and forced colours (each shows the markup, from the code), Firefox and Safari, and real phones.

## 9 December 2026 — Home, the roadmap reviewed stop by stop

On `fix/roadmap-copy` from `next` at `c9a48830`, with the change uncommitted, on the dev server at port 4321, in the app's browser pane. The six status lines read Completed, Completed, Completed, In progress, Up next and Then on the page. At 1440px every roadmap panel is 376px tall and every body is three lines but Testing & audits' two, so the text and links end 292px down five panels and 264px down that one. At 375px the bodies run four to six lines, the panels are 603px, 599px, 694px, 699px, 562px and 669px tall in order, and nothing is wider than the page.

Not checked: `npm run build`, other widths, no JavaScript, reduced motion, print, Firefox and Safari, and real phones.

## 9 December 2026 — Home, Holding $REP's answer rolling in over its question

On `feat/holding-earn-text` from `next` at `d3ebc4fc`, uncommitted, on the dev server at port 4321, filmed in headless Chromium 158 over CDP in real time on a fresh profile, scrolling down to the card. At 1440px the card lands about 1.1 s after the scroll, "Holding $REP?" stands alone about 1 s more, and the roll takes about 0.7 s: each word moves exactly one line (36px), the question's up and out and the answer's up and in, "$REP" 80 ms after the first word, so no two words ever overlap; filmed at a quarter speed, the words are cut 4px beyond the line's top and bottom edges and none shows past them. The heading is then one line, 580 × 36px, "Earn $REP." starting at x 144 as the question did. At 1024, 375 and 320px it ends as one line (425 × 32, 287 × 30 and 232 × 30px) and nothing is wider than the page. With reduced motion the heading keeps its two lines (580 × 72px), the answer under the question, and nothing moves.

Not checked: `npm run build`, no JavaScript and print (both use the same rest state as reduced motion, from the markup and the print rule), Firefox and Safari, and real phones.


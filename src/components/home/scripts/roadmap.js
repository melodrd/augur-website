// The roadmap on the review copies (Roadmap.astro renders this right after the section). The picker's motion, as
// home-interactions.ts plays it on "/" (which binds only "/"'s [data-roadmap]): a pick moves the selected box and lands
// the picked panel's figure part by part. And the track's entrance, chained in the section (owner's ask, 29 Oct 2026; the
// scroll-motion brief): once the stops are on screen and the lead above them has landed (reveal.js), the track draws
// to Now with its Green leg last, the road ahead fades in over the track's last two fifths and the stops pop in turn.
// The shown panel's evidence bars no longer draw with it: three things moving at once pulled the eye three ways. Phones
// (no track below 768 px) skip it.
// seen.ts's rules, mirrored under its storage key: once per tab session, never on a reload or a history visit. A press,
// focus or key in it, a resize, print or page hide (the controller's tabssettled), a hidden page, the stops leaving the
// screen or reduced motion settle it on the final frame, which is the markup. Transform and opacity only; timings and
// easings come from timelines.ts (roadmapTimeline, timing, easing and revealTimeline.ready), written in at build time
// (inline.ts).
(() => {
const T = __ROADMAP__, E = T.easing, L = T.timeline, root = document.querySelector('[data-roadmap]');
if (!root) return;
const reduced = matchMedia('(prefers-reduced-motion: reduce)'), animates = typeof Element.prototype.animate === 'function';
// Now's slow pulse (Roadmap.astro's CSS loop) rests while the roadmap is off screen (data-still, home-extra.css): its
// ring restyled the page on every frame that anything else drew, up in the hero or while scrolling (measured 29 Oct 2026).
if ('IntersectionObserver' in window) { root.toggleAttribute('data-still', true); new IntersectionObserver(entries => { root.toggleAttribute('data-still', !entries[entries.length - 1].isIntersecting); tally(); }).observe(root); }
root.addEventListener('tabschange', ({ detail: { index } }) => {
root.style.setProperty('--selected', String(index));
if (reduced.matches || !animates) return;
// A picked stop's figure plays in: its parts (blog rows, tiles, gates, callers) land one after another. The figures'
// own loops are CSS (Roadmap.astro) and start over each time their panel is shown, the Moon Fork's bars among them.
root.querySelectorAll('[role="tabpanel"]')[index]?.querySelectorAll('[data-evidence-step]').forEach((step, i) => {
step.getAnimations().forEach(animation => animation.cancel());
step.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { delay: T.fadeOut + i * L.stepStagger, duration: L.stepDuration, easing: E.reveal, fill: 'backwards' });
});
});
// The controller's settle (a resize, print, page hide) cancels every animation under the track, the figures' CSS loops
// included, and a cancelled CSS animation stays off. Laying the open panel out afresh starts its loops again.
root.addEventListener('tabssettled', () => {
const open = root.querySelector('[role="tabpanel"]:not([hidden])');
if (reduced.matches || !open) return;
open.style.display = 'none'; void open.offsetHeight; open.style.display = '';
});
// The Moon Fork's two totals count up with their bars (melo, 29 Nov 2026): each number is its total times its bar's
// drawn width, read from the bar's transform on every frame while that panel is shown, the roadmap is on screen and
// motion is allowed. Off screen the count rests where it is; without motion, or without this script, the markup's
// totals stand.
const counts = [...root.querySelectorAll('[data-count]')].map(el => ({ el, total: Number(el.dataset.count), bar: el.closest('.evidence-stat')?.querySelector('.evidence-bar > span'), shown: -1 }));
const group = new Intl.NumberFormat('en-US');
let frame = 0;
const write = (item, value) => { if (value !== item.shown) { item.shown = value; item.el.textContent = group.format(value); } };
const count = () => {
frame = 0;
if (reduced.matches) { counts.forEach(item => write(item, item.total)); return; }
if (document.hidden || root.hasAttribute('data-still') || !counts.some(item => item.el.getClientRects().length)) return;
counts.forEach(item => { const drawn = item.bar ? getComputedStyle(item.bar).transform : 'none'; write(item, Math.round(item.total * (drawn === 'none' ? 1 : Math.min(1, Math.max(0, parseFloat(drawn.slice(7))))))); });
frame = requestAnimationFrame(count);
};
function tally() { if (!frame && counts.length) frame = requestAnimationFrame(count); }
['tabspanelshown', 'tabssettled'].forEach(type => root.addEventListener(type, tally));
document.addEventListener('visibilitychange', tally);
reduced.addEventListener('change', tally);
tally();
const STORE = 'augur:motion-seen', KEY = `${location.pathname}:roadmap:entrance`, nav = performance.getEntriesByType?.('navigation')[0];
const read = () => { try { return JSON.parse(sessionStorage.getItem(STORE) ?? '[]'); } catch { return []; } };
const stops = root.querySelector('[role="tablist"]'), lead = root.closest('section')?.querySelector('.section-heading .lead'), track = root.querySelector('[data-track-done]');
// Phones show the milestones as a list with no track (below 768 px), so there the list simply stands under its heading.
if (!stops || !track?.getClientRects().length || reduced.matches || !animates || !('IntersectionObserver' in window) || nav?.type === 'reload' || nav?.type === 'back_forward' || read().includes(KEY)) return;
let motion = [], state = 'waiting', ready = false, timer = 0;
const settle = () => { state = 'done'; clearTimeout(timer); motion.forEach(animation => animation.cancel()); motion = []; observer.disconnect(); };
const go = (el, keyframes, delay, duration, easing = E.reveal) => { if (el) motion.push(el.animate(keyframes, { delay, duration, easing, fill: 'backwards' })); };
const draw = [{ transform: 'scaleX(0)' }, { transform: 'none' }];
// Built now and held on its first frame, so the track never shows, vanishes and draws again while the lead lands.
go(track, draw, 0, L.track, E.draw);
go(root.querySelector('[data-track-live]'), draw, L.track * 2 / 3, L.track / 3, E.draw);
go(root.querySelector('[data-track-ahead]'), [{ opacity: 0 }, { opacity: 1 }], L.track * 3 / 5, L.track * 2 / 5);
root.querySelectorAll('[data-stop]').forEach((stop, i) => go(stop, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'none' }], i * L.stopStagger, L.stopDuration));
motion.forEach(animation => animation.pause());
const play = () => {
state = 'playing';
try { const keys = read(); if (!keys.includes(KEY)) sessionStorage.setItem(STORE, JSON.stringify([...keys, KEY])); } catch { /* Storage blocked: a later visit may play it again. */ }
motion.forEach(animation => animation.play());
Promise.all(motion.map(animation => animation.finished)).then(settle, () => {});
};
// The track waits for the lead (reveal.js) while it is still landing, and for the stops to stay on screen for
// `dwell`, so a fly-by (End, a jump) never spends it off screen.
const begin = () => {
clearTimeout(timer);
if (state !== 'waiting' || !ready || document.hidden) return;
const group = lead?.closest('[data-armed]');
if (group) { group.addEventListener('revealed', begin, { once: true }); return; }
timer = setTimeout(() => { if (state === 'waiting' && ready && !document.hidden) play(); }, T.dwell);
};
const observer = new IntersectionObserver(entries => {
const { isIntersecting, intersectionRatio, intersectionRect, rootBounds } = entries[entries.length - 1];
ready = isIntersecting && (intersectionRatio >= T.ready || intersectionRect.height >= (rootBounds?.height ?? innerHeight) * T.ready);
if (!isIntersecting && state === 'playing') { settle(); return; }
begin();
}, { threshold: [0, .25, .5, .75, T.ready] });
observer.observe(stops);
['pointerdown', 'focusin', 'keydown'].forEach(type => root.addEventListener(type, settle));
root.addEventListener('tabssettled', settle);
reduced.addEventListener('change', settle);
document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'playing') settle(); });
})();

// Melo's header: a partially persistent header (NN/g): once the
// page has scrolled past the header's own place, scrolling down slides it out of view and any scroll up
// brings it back. Native scroll throughout: this only reads scrollY and sets attributes; the slide is a
// transform (chrome.css).
// It stays while a menu is open or keyboard focus is inside it, and focus moving in shows it at once
// (WCAG 2.4.11: focus not obscured). Small moves under 6 px add up before they count, so a trackpad's
// jitter doesn't flicker it. Without JavaScript the header stays in the flow, as it ships.
// A page that opens already past the header's place (a #link, land-on-hash.js) opens with the header out of view, as
// if the reader had scrolled there, so it never covers the top of the section they came to; until the reader
// scrolls, presses a key or touches the page, or the page has finished loading, the page's own moves (the
// browser's jump at load, scroll anchoring as figures above settle) don't bring it back.
(() => {
const header = document.querySelector<HTMLElement>('[data-site-header]');
if (!header) return;
header.setAttribute('data-headroom', '');
let last = Math.max(scrollY, 0), queued = false, landing = false;
const busy = () => header.querySelector('details[open], dialog[open], :focus-visible') !== null;
// Where the header's own place begins: under the announcement while it shows, else the top of the page.
const top = () => { const bar = document.querySelector<HTMLElement>('.announcement'); return bar && bar.offsetParent ? bar.getBoundingClientRect().bottom + scrollY : 0; };
const update = () => {
queued = false;
const start = top();
const y = Math.max(scrollY, 0), delta = y - last;
header.toggleAttribute('data-stuck', y > start);
if (landing) { last = y; return; }
if (y <= start + header.offsetHeight) { header.removeAttribute('data-hidden'); last = y; return; }
if (Math.abs(delta) < 6) return;
if (delta > 0 && !busy()) header.setAttribute('data-hidden', '');
if (delta < 0) header.removeAttribute('data-hidden');
last = y;
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
header.addEventListener('focusin', () => header.removeAttribute('data-hidden'));
update();
if (scrollY > top() + header.offsetHeight && !busy()) {
  header.setAttribute('data-hidden', '');
  landing = true;
  const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
  const done = () => { landing = false; inputs.forEach(type => removeEventListener(type, done, true)); };
  inputs.forEach(type => addEventListener(type, done, { capture: true, passive: true }));
  if (document.readyState === 'complete') setTimeout(done, 600); else addEventListener('load', () => setTimeout(done, 600), { once: true });
}
})();

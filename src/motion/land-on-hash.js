// Inlined in <head> (PageLayout.astro). A link to a section (/products/#forking-layer) lands on it while the page is
// still being parsed. The browser's own jump waits for the load event, after the page's deferred scripts, so the
// top of the page showed for half a second or more and then, under `scroll-behavior:smooth`, the page glided
// through every section to the target. Here the first paint waits until the target is in the document, where the
// browser can (`<link rel=expect blocking=render>`: Chromium; elsewhere it is ignored), so the page does not paint
// its top first; and as soon as the target is in the document, and again whenever more of the page arrives above
// or below it, the target is brought to the top, instantly, at most once a frame (in the frame's own layout, before
// it paints), until the document is parsed; the reader scrolling,
// pressing a key or touching the page stops it at once. The
// scroll stays instant until a moment after load, so the browser's own jump at load, if anything above the target
// has moved, is a step of a few pixels rather than a glide. A reload or a history visit keeps the place the
// browser restores; the hero arrival, the reveal, the homepage veil and the announcement's drop-in already stand
// still for a #link (arrive.js, reveal.js, page-intro.js, announcement-state.js).
(() => {
  const hash = location.hash;
  if (!hash || hash === '#top' || typeof MutationObserver !== 'function') return;
  const navigation = performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : undefined;
  if (navigation && navigation.type !== 'navigate') return;
  let id = '';
  try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
  const root = document.documentElement, inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
  const land = () => { const target = document.getElementById(id); if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' }); };
  let stopped = false, frame = 0;
  const observer = new MutationObserver(() => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; if (!stopped) land(); }); });
  const stop = () => { stopped = true; observer.disconnect(); cancelAnimationFrame(frame); inputs.forEach(type => removeEventListener(type, stop, true)); };
  const expect = document.createElement('link');
  expect.rel = 'expect'; expect.href = hash; expect.setAttribute('blocking', 'render');
  document.head.append(expect);
  root.style.scrollBehavior = 'auto';
  observer.observe(root, { childList: true, subtree: true });
  inputs.forEach(type => addEventListener(type, stop, { capture: true, passive: true }));
  document.addEventListener('DOMContentLoaded', () => { if (!stopped) land(); stop(); }, { once: true });
  addEventListener('load', () => setTimeout(() => { root.style.scrollBehavior = ''; }, 500), { once: true });
})();

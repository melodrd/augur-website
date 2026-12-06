// Inlined as the first child of a page hero (Products, $REP), so it runs before the hero's first paint. On the first
// visit to the page in this tab it marks the hero `data-arrive`, and CSS (global.css) plays the words in from their
// very first painted frame, so nothing paints finished and then jumps back to its start. A reload, a history visit,
// a #section link, a hidden tab and reduced motion leave the hero settled, as every entrance on the site is (seen.ts;
// owner, 5 and 6 October 2026: pressing F5 must not replay any animation). Without JavaScript nothing is hidden.
(() => {
  const hero = document.currentScript && document.currentScript.parentElement;
  if (!hero) return;
  try {
    const navigation = performance.getEntriesByType('navigation')[0];
    const key = 'augur:arrived:' + location.pathname;
    if ((navigation && navigation.type !== 'navigate') || location.hash || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
    hero.dataset.arrive = '';
  } catch { /* Storage unavailable: the hero shows settled. */ }
})();

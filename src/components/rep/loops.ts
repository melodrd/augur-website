/** Each diagram renders its finished state in HTML, which is what shows without JavaScript, under reduced motion and
 * in print, and its CSS loop begins and ends on that finished state. With motion, a diagram is set to the moment its
 * loop starts to build (`data-loop-from`, in seconds; the loop's start without it) while no one can see it (still
 * hidden by the section reveal, or wholly off screen), held there, and played on from that moment 350 ms after it is
 * in view and its section has landed: the reader first sees it build, never its result and then a wipe. Each time it
 * leaves the screen entirely it goes back to that moment, to play from there when it returns. A diagram already on
 * screen when the page opens (a reload, a #link) keeps its finished frame until it has left the screen once. */
export function initLoops(root: ParentNode = document) {
  const figures = [...root.querySelectorAll<HTMLElement>('[data-loop]')];
  if (!figures.length || !('IntersectionObserver' in window)) return;

  const staticView = matchMedia('(prefers-reduced-motion: reduce), print');
  const out = new WeakSet<HTMLElement>(), visible = new WeakSet<HTMLElement>(), primed = new WeakSet<HTMLElement>();
  const timers = new WeakMap<HTMLElement, number>();

  // The loop's animations attached afresh, paused (data-held, rep.astro) on the moment it starts to build.
  const prime = (figure: HTMLElement) => {
    if (figure.classList.contains('is-live')) { figure.classList.remove('is-live'); void figure.offsetWidth; }
    figure.setAttribute('data-held', '');
    figure.classList.add('is-live');
    const from = Number(figure.dataset.loopFrom) * 1000;
    if (from) figure.getAnimations({ subtree: true }).forEach(animation => { animation.currentTime = from; });
    primed.add(figure);
  };

  const sync = (figure: HTMLElement) => {
    clearTimeout(timers.get(figure));
    if (staticView.matches) {
      figure.classList.remove('is-live');
      figure.removeAttribute('data-held');
      primed.delete(figure);
      return;
    }
    if (out.has(figure)) {
      if (!primed.has(figure)) prime(figure);
      return;
    }
    // On screen with its finished frame: it waits until it has left the screen.
    if (!figure.classList.contains('is-live')) return;
    if (!visible.has(figure) || document.hidden || figure.closest('[data-armed]')) {
      figure.setAttribute('data-held', '');
      return;
    }
    if (!figure.hasAttribute('data-held')) return;
    timers.set(figure, window.setTimeout(() => { figure.removeAttribute('data-held'); primed.delete(figure); }, 350));
  };

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const figure = entry.target as HTMLElement;
      if (entry.isIntersecting) out.delete(figure);
      else out.add(figure);
      if (entry.intersectionRatio >= .35) visible.add(figure);
      else visible.delete(figure);
      sync(figure);
    }
  }, { threshold: [0, .35] });

  // One read of the layout: what is off screen now starts on its first frame.
  const offScreen = figures.filter(figure => { const box = figure.getBoundingClientRect(); return box.bottom <= 0 || box.top >= innerHeight; });
  offScreen.forEach(figure => out.add(figure));
  for (const figure of figures) {
    figure.closest('[data-reveal]')?.addEventListener('revealed', () => sync(figure), { once: true });
    observer.observe(figure);
  }

  const syncPage = () => {
    document.documentElement.toggleAttribute('data-loops-hidden', document.hidden);
    figures.forEach(sync);
  };
  document.addEventListener('visibilitychange', syncPage);
  staticView.addEventListener('change', syncPage);
  syncPage();
}

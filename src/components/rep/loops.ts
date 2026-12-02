/** Each diagram renders its finished state in HTML. Its CSS loop runs only while
 * it is in view, after the section reveal has finished. */
export function initLoops(root: ParentNode = document) {
  const figures = [...root.querySelectorAll<HTMLElement>('[data-loop]')];
  if (!figures.length || !('IntersectionObserver' in window)) return;

  const staticView = matchMedia('(prefers-reduced-motion: reduce), print');
  const visible = new WeakSet<HTMLElement>();
  const timers = new WeakMap<HTMLElement, number>();

  const sync = (figure: HTMLElement) => {
    clearTimeout(timers.get(figure));
    if (staticView.matches || !visible.has(figure)) {
      figure.classList.remove('is-live');
      return;
    }
    if (document.hidden || figure.classList.contains('is-live') || figure.closest('[data-armed]')) return;
    timers.set(figure, window.setTimeout(() => figure.classList.add('is-live'), 350));
  };

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const figure = entry.target as HTMLElement;
      if (entry.isIntersecting) visible.add(figure);
      else visible.delete(figure);
      sync(figure);
    }
  }, { threshold: .35 });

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

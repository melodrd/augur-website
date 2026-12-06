/**
 * Pausing a figure (WCAG 2.2.2; melo, 6 December 2026: "clicking a figure pauses it"). The figures play by
 * themselves and have no pause buttons (melo, 27 November 2026), so the figure itself is the control: a click on
 * it, or Enter or Space while it has focus, holds it where it is, and the same again plays it on from there.
 *
 * The contract is the DOM, so inline scripts can follow it without importing anything:
 * - a figure that plays by itself carries `data-figure` on its root;
 * - while paused, the root carries `data-paused`; every CSS animation inside holds (global.css);
 * - each change fires `figurepause` on the root, which bubbles; a script engine checks
 *   `element.closest('[data-paused]')` wherever it checks for a hidden tab, and listens for the event to look again.
 * Animations started with the Web Animations API that are running when the figure pauses are held too, and only
 * those are played on, so nothing finished starts over. A click on a link, button or field inside a figure keeps
 * its own meaning. A figure with nothing focusable inside joins the tab order, so a keyboard can reach it.
 */
const focusable = 'a[href],button,input,select,textarea,summary,[tabindex]:not([tabindex="-1"])';

/** True while the element, or the figure it is in, is paused. */
export const isPaused = (element: Element) => !!element.closest('[data-paused]');

/** Timers that stop with their figure: while it is paused each keeps what was left of its wait, and runs that much
 *  later once the figure plays on, so a sequence of steps carries on from the step it was at. `clear` cancels them
 *  all, for a figure that resets. */
export function pausableTimers(figure: Element) {
  interface Timer { run: () => void; left: number; armed: number; id: number }
  let timers: Timer[] = [];
  const arm = (timer: Timer) => {
    timer.armed = performance.now();
    timer.id = window.setTimeout(() => { timers = timers.filter(other => other !== timer); timer.run(); }, timer.left);
  };
  document.addEventListener('figurepause', () => {
    const paused = isPaused(figure);
    for (const timer of timers) {
      if (paused && timer.id) { clearTimeout(timer.id); timer.id = 0; timer.left = Math.max(0, timer.left - (performance.now() - timer.armed)); }
      else if (!paused && !timer.id) arm(timer);
    }
  });
  return {
    later(ms: number, run: () => void) { const timer: Timer = { run, left: ms, armed: 0, id: 0 }; timers.push(timer); if (!isPaused(figure)) arm(timer); },
    clear() { timers.forEach(timer => clearTimeout(timer.id)); timers = []; },
  };
}

export function initFigurePause(root: ParentNode = document) {
  for (const figure of root.querySelectorAll<HTMLElement>('[data-figure]')) {
    if (figure.hasAttribute('data-figure-ready')) continue;
    figure.setAttribute('data-figure-ready', '');
    if (!figure.querySelector(focusable) && !figure.closest('[aria-hidden="true"]') && !figure.hasAttribute('tabindex')) figure.tabIndex = 0;
    const held = new Set<Animation>();
    const toggle = () => {
      const pausing = !figure.hasAttribute('data-paused');
      figure.toggleAttribute('data-paused', pausing);
      if (pausing) {
        for (const animation of figure.getAnimations({ subtree: true })) {
          if (animation instanceof CSSAnimation || animation instanceof CSSTransition || animation.playState !== 'running') continue;
          animation.pause(); held.add(animation);
        }
      } else {
        held.forEach(animation => { if (animation.playState === 'paused') animation.play(); });
        held.clear();
      }
      figure.dispatchEvent(new CustomEvent('figurepause', { bubbles: true, detail: pausing }));
    };
    figure.addEventListener('click', event => {
      const control = (event.target as Element).closest(focusable);
      if (control && control !== figure) return;
      if (String(getSelection() ?? '')) return;
      toggle();
    });
    figure.addEventListener('keydown', event => {
      if (event.target !== figure || (event.key !== 'Enter' && event.key !== ' ') || event.repeat) return;
      event.preventDefault();
      toggle();
    });
  }
}

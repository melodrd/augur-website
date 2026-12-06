/** Where a page hero's canvas starts (Products, $REP): from empty while the arrival (arrive.js, global.css) keeps the
 * page's still hidden, else on the still's own frame, so the swap from still to canvas shows no jump. */
export const heroStart = (art: HTMLElement): { from?: 'still' } => {
  const still = art.querySelector('img');
  return still && Number(getComputedStyle(still).opacity) < .5 ? {} : { from: 'still' };
};

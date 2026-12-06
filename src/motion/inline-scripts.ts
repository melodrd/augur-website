// The small scripts a page inlines to run before its first paint, compacted (compact.ts): land-on-hash.js in every
// page's head (PageLayout), arrive.js as the first child of a hero (Products, $REP, About).
import { compact } from './compact';
import arrive from './arrive.js?raw';
import landOnHash from './land-on-hash.js?raw';
export const inlineScripts = { arrive: compact(arrive), landOnHash: compact(landOnHash) };

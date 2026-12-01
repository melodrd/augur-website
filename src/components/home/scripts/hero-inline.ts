// The hero's scripts, kept apart from the rest of the homepage's (inline.ts) and rendered by Hero.astro in the
// same way: `art` the hero's art engine, `artG` its scene (the question on the map) and `field` the hero's field.
// `?raw` is the file as written, with its data written in below.
import artScript from './hero-art.js?raw';
import artGScript from './hero-art-g.js?raw';
import fieldScript from './hero-field.js?raw';
import {heroQuestions} from '../data/hero-questions';
import {heroTimeline,heroFieldTimeline} from '../motion/timelines';
// Comment lines and indentation are dropped; the line breaks stay, so the script parses as written (as in inline.ts).
const compact = (js: string) => js.replace(/^\s*\/\/.*\n/gm, '').replace(/^[ \t]+/gm, '').trim();
export const heroScripts: Record<string, string> = {
  art: compact(artScript).replace('__ART__', JSON.stringify(heroTimeline.art)),
  artG: compact(artGScript).replace('__QUESTIONS__', JSON.stringify(heroQuestions)),
  field: compact(fieldScript).replace('__FIELD__', JSON.stringify(heroFieldTimeline)),
};

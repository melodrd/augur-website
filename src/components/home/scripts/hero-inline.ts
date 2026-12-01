// The hero's scripts, kept apart from the rest of the homepage's (inline.ts) and rendered by Hero.astro in the
// same way: `art` the hero's art engine, `artA` to `artG` its scenes and `field` the hero's field.
// `?raw` is the file as written, with its data written in below.
import artScript from './hero-art.js?raw';
import artAScript from './hero-art-a.js?raw';
import artBScript from './hero-art-b.js?raw';
import artCScript from './hero-art-c.js?raw';
import artDScript from './hero-art-d.js?raw';
import artEScript from './hero-art-e.js?raw';
import artFScript from './hero-art-f.js?raw';
import artGScript from './hero-art-g.js?raw';
import fieldScript from './hero-field.js?raw';
import {applications} from '../../../data/applications';
import {heroQuestions} from '../data/hero-questions';
import {heroTimeline,heroFieldTimeline} from '../motion/timelines';
// Comment lines and indentation are dropped; the line breaks stay, so the script parses as written (as in inline.ts).
const compact = (js: string) => js.replace(/^\s*\/\/.*\n/gm, '').replace(/^[ \t]+/gm, '').trim();
// The hero's questions are the use cases' own (applications.ts), so the picture and the cards never disagree.
const questions = JSON.stringify(applications.map(({ id, question, answer }) => ({ id, question, answer })));
export const heroScripts: Record<string, string> = {
  art: compact(artScript).replace('__ART__', JSON.stringify(heroTimeline.art)),
  artA: compact(artAScript),
  artB: compact(artBScript),
  artC: compact(artCScript),
  artD: compact(artDScript),
  artE: compact(artEScript).replace('__QUESTIONS__', questions),
  artF: compact(artFScript).replace('__QUESTIONS__', questions),
  artG: compact(artGScript).replace('__QUESTIONS__', JSON.stringify(heroQuestions)),
  field: compact(fieldScript).replace('__FIELD__', JSON.stringify(heroFieldTimeline)),
};

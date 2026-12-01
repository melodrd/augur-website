import { applications } from '../../../data/applications';

/**
 * The hero's questions (owner, 1 Dec 2026: "add more questions ... different topics all related to good stuff
 * like science research etc no gambling and bad stuff"; then "some No results as well", one in Rio de Janeiro and
 * one in Canada). Each is a yes/no question an oracle could settle, pinned to the place it is about, which the hero's
 * Earth turns to; the first, Rio de Janeiro's, is the still and the first a visitor sees. They are examples, not
 * claims: no date, no named study, company or person, and the answers are illustrative. The rocket and the flight
 * are the use cases' own (applications.ts), so the hero and the cards
 * below it never disagree. `reported` marks a question whose first report is wrong and is challenged: the report
 * says that, a challenge stakes on `answer`, and `answer` becomes final, as the whitepaper's design has it (one
 * reporter, then anyone may challenge with a larger stake; FAQ "How does Augur Lituus resolve an outcome?").
 * Places are [longitude, latitude] in degrees; the order alternates hemispheres so the Earth turns a fair way.
 */
const use = (id: string) => {
  const app = applications.find(a => a.id === id);
  if (!app) throw new Error(`No use case "${id}"`);
  return { question: app.question, answer: app.answer };
};

export const heroQuestions = [
  { topic: 'Forests', place: 'Rio de Janeiro, Brazil', at: [-43.2, -22.9], question: 'Did the reforestation project plant 100,000 native trees?', answer: 'Yes' },
  { topic: 'Farming', place: 'Kenya', at: [37.4, 0.3], question: 'Did more than 50 mm of rain fall on the farms this month?', answer: 'No' },
  { topic: 'Research', place: 'Cambridge, United Kingdom', at: [0.12, 52.2], question: 'Did the replication study confirm the original result?', answer: 'No' },
  { topic: 'Oceans', place: 'Great Barrier Reef, Australia', at: [146.0, -18.3], question: 'Did the reef project plant its first 10,000 corals?', answer: 'Yes' },
  { topic: 'Wildlife', place: 'British Columbia, Canada', at: [-123.5, 53.5], question: 'Did the salmon run return above its ten-year average?', answer: 'No' },
  { topic: 'Health', place: 'Uganda', at: [32.6, 0.6], question: 'Did the malaria trial meet its main goal?', answer: 'Yes' },
  { topic: 'Energy', place: 'Atacama Desert, Chile', at: [-69.4, -24.0], question: 'Did the solar farm deliver its promised output?', answer: 'No', reported: 'Yes' },
  { topic: 'Climate', place: 'Greenland', at: [-45.0, 70.0], question: 'Did the ice survey publish its data openly?', answer: 'Yes' },
  { topic: 'Space', place: 'Florida, United States', at: [-80.6, 28.4], ...use('prediction') },
  { topic: 'Water', place: 'Malawi', at: [34.3, -13.3], question: 'Did the new wells pass their water-quality tests?', answer: 'Yes' },
  { topic: 'Travel', place: 'Paris, France', at: [2.55, 49.0], ...use('insurance'), reported: 'No' }
] as const;

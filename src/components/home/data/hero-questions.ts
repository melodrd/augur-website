import { applications } from '../../../data/applications';

/**
 * The hero's questions (owner, 1 Dec 2026: "add more questions ... different topics all related to good stuff like
 * science research etc no gambling and bad stuff"; then "some No results as well", one in Rio de Janeiro and one in
 * Canada; then "can we have a bit gamble questions? ... we gotta have a mix": market-style questions on film,
 * football, games, running and tennis; then one on the stock market and one on crypto, with "a real stock"; and
 * "pick the order ... it is quite important to have good questions first"). Each is a yes/no question an oracle
 * could settle, pinned to the place it is about, which the hero's Earth turns to. The order puts the clearest first
 * (the first is also the still): the rocket, rain on farms for a No, a real stock and Bitcoin for traders, then a
 * challenge by the sixth so the mechanism shows within a minute; after that no two neighbours sit less than 40
 * degrees of longitude apart, so the Earth always turns a fair way, and no three answers in a row are the same. The
 * questions are examples: no date, and no named study, team, film or person. The stock and crypto questions name
 * real assets and rest on things that happened (Nvidia became the first company worth $4 trillion in July 2025;
 * Bitcoin first traded above $100,000 in December 2024), recalled, not checked against a source in this repository.
 * The rocket and the flight are the use cases' own (applications.ts), so the hero and the cards below it never
 * disagree. `reported` marks a question whose first report is wrong and is challenged: the report says that, a
 * challenge stakes on `answer`, and `answer` becomes final, as the whitepaper's design has it (one reporter, then
 * anyone may challenge with a larger stake; FAQ "How does Augur Lituus resolve an outcome?"). Places are
 * [longitude, latitude] in degrees.
 */
const use = (id: string) => {
  const app = applications.find(a => a.id === id);
  if (!app) throw new Error(`No use case "${id}"`);
  return { question: app.question, answer: app.answer };
};

export const heroQuestions = [
  { topic: 'Space', place: 'Florida, United States', at: [-80.6, 28.4], ...use('prediction') },
  { topic: 'Farming', place: 'Kenya', at: [37.4, 0.3], question: 'Did more than 50 mm of rain fall on the farms this month?', answer: 'No' },
  { topic: 'Stocks', place: 'New York, United States', at: [-74.0, 40.7], question: 'Did Nvidia become the first company worth $4 trillion?', answer: 'Yes' },
  { topic: 'Crypto', place: 'Singapore', at: [103.8, 1.35], question: 'Did Bitcoin trade above $100,000?', answer: 'Yes' },
  { topic: 'Film', place: 'Los Angeles, United States', at: [-118.2, 34.1], question: 'Did the debut film win Best Picture?', answer: 'No' },
  { topic: 'Travel', place: 'Paris, France', at: [2.55, 49.0], ...use('insurance'), reported: 'No' },
  { topic: 'Forests', place: 'Rio de Janeiro, Brazil', at: [-43.2, -22.9], question: 'Did the reforestation project plant 100,000 native trees?', answer: 'Yes' },
  { topic: 'Running', place: 'Berlin, Germany', at: [13.4, 52.5], question: 'Did the marathon winner finish under two hours?', answer: 'No' },
  { topic: 'Games', place: 'Tokyo, Japan', at: [139.7, 35.7], question: 'Did the new console sell out on launch day?', answer: 'Yes' },
  { topic: 'Health', place: 'Uganda', at: [32.6, 0.6], question: 'Did the malaria trial meet its main goal?', answer: 'Yes' },
  { topic: 'Energy', place: 'Atacama Desert, Chile', at: [-69.4, -24.0], question: 'Did the solar farm deliver its promised output?', answer: 'No', reported: 'Yes' },
  { topic: 'Football', place: 'Madrid, Spain', at: [-3.7, 40.4], question: 'Did the home side win the cup final?', answer: 'Yes' },
  { topic: 'Oceans', place: 'Great Barrier Reef, Australia', at: [146.0, -18.3], question: 'Did the reef project plant its first 10,000 corals?', answer: 'Yes' },
  { topic: 'Research', place: 'Cambridge, United Kingdom', at: [0.12, 52.2], question: 'Did the replication study confirm the original result?', answer: 'No' },
  { topic: 'Climate', place: 'Greenland', at: [-45.0, 70.0], question: 'Did the ice survey publish its data openly?', answer: 'Yes' },
  { topic: 'Tennis', place: 'London, United Kingdom', at: [-0.2, 51.4], question: 'Did the defending champion win the final?', answer: 'Yes' },
  { topic: 'Wildlife', place: 'British Columbia, Canada', at: [-123.5, 53.5], question: 'Did the salmon run return above its ten-year average?', answer: 'No' },
  { topic: 'Water', place: 'Malawi', at: [34.3, -13.3], question: 'Did the new wells pass their water-quality tests?', answer: 'Yes' }
] as const;

import { links } from './links';
import { pages } from './navigation';
import { rep as example } from './walkthrough';

/** Proposed mechanism: January 2026 Augur Lituus whitepaper. The worked example's amounts
 * are shared with the walkthrough. Historical migration counts come from the Q2 2026 report. */
export const repPageReview = { needsReview: true, source: 'Draft copy, 27 November 2026: a first set was accepted as a whole; what was written after the owner’s reviews that day has not been reviewed.' } as const;

/** The current token, as the Lituus Foundation's contract reference lists it. */
export const currentRep = {
  symbol: 'REPv2_Yes_1', name: 'Reputation', listing: 'AUGUR',
  chain: 'Ethereum mainnet', chainId: 1, decimals: 18,
  address: '0xCf6A0A7826fa124B7705d6f3c675eAD76f1e540D',
  checked: '19 October 2026',
  needsReview: true,
  source: 'augur.net/rep, the Lituus Foundation REP contract reference (updated 13 August 2026), and the Etherscan token page, read 19 October 2026. Maintainers confirm before launch.',
} as const;
// One source for the address: the explorer link must point at the same contract.
if (!links.repToken.url.endsWith(currentRep.address)) throw new Error('links.repToken must point at currentRep.address');
/** The legacy tokens, so a holder can tell which one they have: the Moon Fork record
 * (src/content/fork-guides/migration.mdx), confirmed on-chain on 11 November 2026. None is current REP. */
export const legacyRep = [
  { symbol: 'REPv1', role: 'Augur’s original token', address: '0x1985365e9f78359a9B6AD760e32412f4a445E862' },
  { symbol: 'REPv2', role: 'Augur v2’s token from before the Moon Fork', address: '0x221657776846890989a759BA2973e427DfF5C9bB' },
  { symbol: 'REPv2_No_1', role: 'the REP of the Moon Fork’s losing No universe', address: '0x2F4005456c2F098358213f01DbE34abDAa2989A4' },
] as const;
/** As wallets show it: the first six and last four characters. */
export const shortAddress = `${currentRep.address.slice(0, 6)}…${currentRep.address.slice(-4)}`;

/** Also the homepage's How it works lead (components/home/data/homepage.ts): one source for the fact. */
export const stakedBehind = 'Every Augur Lituus answer has REP staked behind it';

export const meta = {
  title: '$REP | Augur’s token',
  description: 'What $REP is: the stake behind every Augur Lituus answer. How it keeps the oracle honest, how to earn it by reporting and challenging, what a fork asks of holders, and its contract.',
};

/** The hero: one title, one sentence, one picture (owner, 27 November 2026, of the Products hero; the same rule
 * holds here). Outcomes are backed by staked REP, and a stake behind an outcome that does not stand is forfeited,
 * 80% of it to those who backed the outcome that stands and 20% destroyed (§4.1, §4.3.1); the stake behind the
 * outcome that stands comes back (§4.3.1, §4.4.3). The picture plays the sentence with the whitepaper's own
 * example (§4.5), one square to 3 REP: a lie is answered with 15 REP behind it; the truth challenges it, which
 * takes twice that, 30 (§4.1: each stake is "twice the amount of the previous stake", so two answers in one
 * dispute never have the same stake behind them); the lie falls, 12 of its 15 go to the truth and 3 are gone. */
const square = example.bond / 5;
const squares = (amount: number) => { const count = amount / square; if (!Number.isInteger(count)) throw new Error('the hero draws whole squares'); return count; };
export const hero = {
  name: '$REP', kind: 'Augur’s token',
  title: ['The stake behind', 'every answer.'],
  lead: '$REP is Augur’s token. Anyone who answers a question on Augur Lituus puts $REP behind the answer: back the truth and it comes back with a reward, back a lie and it is gone.',
  // Each card: what the answer is, its verdict in the page's own words (an answer stands or falls), the answer,
  // and the $REP behind it, as squares and as a number that runs from what was staked to what is left.
  art: {
    behind: '$REP behind it',
    truth: { label: 'The truth', answer: 'Yes', verdict: 'Stands', stake: squares(example.challenge), from: example.challenge, to: example.challenge + example.share },
    lie: { label: 'A lie', answer: 'No', verdict: 'Falls', stake: squares(example.bond), from: example.bond, to: 0 },
    won: squares(example.share),
  },
};

/** §§4.1, 4.3.1 and 3. The 134% estimate uses pre-attack FDV and the paper's model parameters (§7.0.1). */
export const protect = {
  title: '$REP keeps the oracle honest.',
  lead: 'Augur Lituus is in development. Under its proposed rules, anyone who spots a wrong answer can put $REP behind a correction.',
  stats: [
    { id: 'lost', label: 'Stake at risk', figure: '100%', text: 'Back the losing answer and you lose your stake. Winners share 80% of it in proportion to their stakes. The other 20% is burned.' },
    { id: 'double', label: 'Next challenge', figure: '2×', text: 'Each challenge backs a different answer with twice the previous stake, up to the threshold that triggers a fork.' },
    { id: 'cost', label: 'Estimated attack cost', figure: '134%', text: 'of $REP’s fully diluted valuation (FDV). The whitepaper models the cost of forcing a false answer relative to the value of the full supply before an attack.' },
  ],
} as const;

/** §4.5 supplies one observation. Later rows extend its linear, no-tip offer (§4.4.3)
 * while the question is still open. The time to reach the full fee is configurable. */
const reportHour = 12;
const feeSplitAt = (hours: number) => {
  const pay = Math.min(example.fee, example.reward0 * hours / reportHour);
  return { hours, pay, burn: example.fee - pay };
};
export const fee = {
  title: 'Every question pays in $REP.',
  lead: 'Whoever asks the question pays a fee. The first person to report the answer that becomes final earns a share. The oracle burns the rest.',
  total: example.fee,
  reportHour,
  samples: [reportHour, 24, 48].map(feeSplitAt),
  titleForFigure: `How a ${example.fee} $REP fee is split`,
  note: 'The whitepaper gives the 12-hour split for a question with no tip. Later rows use the same rate. The protocol can set a different pace.',
} as const;

/** §4.5 has no appeal. The second case applies §4.3.1 to a single successful challenge:
 * 42 REP from the bonds, plus Reporter Pay. The paper gives no amount for that challenger's fee. */
export const earn = {
  title: 'Earn $REP by backing the truth.',
  lead: 'Once Augur Lituus is live, anyone can report or challenge. If your answer loses, you forfeit everything you staked on it.',
  ways: [
    {
      title: 'Report', context: 'Whitepaper example',
      summary: `You’re first to report. You stake ${example.bond} $REP on Yes after ${reportHour} hours, and nobody challenges it.`,
      stake: example.bond, rewardLabel: 'Reporter pay', reward: example.reward0,
      total: example.bond + example.reward0,
      note: `The fee adds about ${(100 * example.reward0 / example.bond).toFixed(1)}% to this stake. A different reporting time changes the payment.`,
    },
    {
      title: 'Challenge', context: 'One successful challenge',
      summary: `Suppose the first report is wrong. You stake ${example.challenge} $REP on a different answer and your correction stands.`,
      stake: example.challenge, rewardLabel: '80% of the losing stake', reward: example.share,
      total: example.challenge + example.share, extra: '+ reporter pay',
      note: `The losing stake adds ${100 * example.share / example.challenge}% to yours. You also receive reporter pay as the first to back the final answer.`,
    },
  ],
} as const;

/** Proposed fork and auction: §§2.2, 4.2.1–4.2.4. Augur v2 history: the Q2 report
 * distinguishes migration counters from the total supply on each branch. */
const original = 11_000_000;
const toYes = 6_398_081.41;
const toNo = 1_786.23;
const unmoved = original - toYes - toNo;
const millions = (value: number) => `${(value / 1e6).toFixed(1)}M`;
const toNoRounded = Math.round(toNo).toLocaleString('en-US');
export const forkRecord = {
  title: 'What a fork asks of holders.',
  lead: 'You can hold $REP without reporting or challenging. During a fork, even holders who sat out the dispute must choose where their tokens go.',
  steps: [
    { title: 'A dispute escalates', text: 'The stake reaches the fork threshold, a set share of all $REP.' },
    { title: 'The oracle splits', text: 'Each possible answer gets its own version of the oracle and of $REP.' },
    { title: 'You choose a fork', text: 'Move your $REP to the version whose answer you believe. The move is one-way. Tokens left behind can no longer participate.' },
  ],
  restoration: {
    title: 'What happens after holders migrate?',
    text: 'Augur Lituus proposes minting and auctioning new $REP to replace the supply missing from the leading fork. Buyers must choose a fork for those tokens too. This makes it more expensive to keep a false answer ahead. The fork that receives the most $REP across the migration rounds wins.',
  },
  rare: { lead: 'Forks are rare by design.', rest: 'One may never happen again.' },
  label: 'Augur v2 · 2026',
  name: 'The Moon Fork',
  question: 'Did Artemis II lift off in the first week of April?',
  answer: 'Yes',
  note: 'Holders deliberately triggered this fork to test Augur v2. Of the original 11 million $REP, the largest share moved to Yes.',
  stats: [
    { id: 'yes', figure: millions(toYes), share: toYes / original, text: 'Moved to Yes' },
    { id: 'no', figure: toNoRounded, share: toNo / original, text: 'Moved to No' },
    { id: 'unmoved', figure: millions(unmoved), share: unmoved / original, text: 'Stayed behind' },
  ],
  link: { href: `${links.q2Report.url}#the-moon-fork`, label: 'View the migration counts' },
} as const;

/** Token versions in the FAQ’s history and the Q2 report. */
export const lineage = {
  title: 'Which $REP is which',
  lead: 'A contract upgrade and the Moon Fork explain why several tokens still carry the REP name.',
  stops: [
    { year: '2018', symbol: legacyRep[0].symbol, text: 'Augur goes live on Ethereum with the first $REP.' },
    { year: '2020', symbol: legacyRep[1].symbol, text: 'Augur v2 is a new set of contracts. Holders convert one for one.' },
    { year: '2026', text: 'The Moon Fork splits REPv2 in two.' },
  ],
  yes: { symbol: currentRep.symbol, tag: 'Current $REP', text: 'The Yes branch won. This is the token Augur Lituus is being built on.' },
  no: { symbol: legacyRep[2].symbol, text: 'The No branch keeps its own token.' },
} as const;

/** Which token, exactly: the page's reference block, last on the page (owner, 27 November 2026), and the
 * contract reference linked from outside as `#contract`. */
export const token = {
  title: 'Find the current $REP contract.',
  lead: 'A token name can be copied. Check the full address on Ethereum mainnet to identify today’s $REP.',
  contractLabel: 'Contract address',
  // What a wallet shows is not one name (owner, 27 November 2026: "in the wallet it might be displayed as 'REP'
  // 'AUGUR' or 'REPv2_Yes_1'"): the on-chain symbol, the ticker exchanges list it under, or plain REP. So the
  // name settles nothing and the address does.
  wallet: { names: { label: 'A wallet may call it', list: ['REP', currentRep.listing, currentRep.symbol], or: 'or' }, label: 'Short address', how: 'Expand it in your wallet to compare the full address.' },
  facts: [
    { label: 'Symbol', value: currentRep.symbol },
    { label: 'Name', value: currentRep.name },
    { label: 'Network', value: currentRep.chain },
    { label: 'Decimals', value: String(currentRep.decimals) },
  ],
  supply: 'Supply',
  copy: { idle: 'Copy address', done: 'Copied', ok: 'Contract address copied', failed: 'Could not copy. Select the address and copy it instead.' },
  explorer: { href: links.repToken.url, label: 'View on Etherscan' },
} as const;

/** The page's own closing, in place of the footer's contact call: the ways on. */
export const closing = {
  title: 'Still have a question?',
  action: { href: `${pages.faq}#rep`, label: 'Read the FAQ' },
  links: [{ href: '/products/', label: 'How the oracle works' }, { href: links.whitepaper.url, label: 'Whitepaper' }],
};

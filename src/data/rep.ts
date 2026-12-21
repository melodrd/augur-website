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

/** Also the homepage's How it works lead (components/home/data/homepage.ts): one source for the fact. "That stands"
 * since 6 December 2026 (launch review proposal 8, picked by melo): a question nobody answers in 3 days resolves as
 * Invalid with no stake behind it (whitepaper §4.3). */
export const stakedBehind = 'Every answer that stands has $REP staked behind it';

export const meta = {
  title: '$REP | Augur’s token',
  description: 'What $REP is: the stake behind every Augur Lituus answer, how it keeps the oracle honest, and how to earn it.',
};

/** The hero: one title, one sentence, one picture (owner, 27 November 2026, of the Products hero; the same rule
 * holds here). Outcomes are backed by staked REP, and a stake behind an outcome that does not stand is forfeited,
 * 80% of it to those who backed the outcome that stands and 20% destroyed (§4.1, §4.3.1); the stake behind the
 * outcome that stands comes back (§4.3.1, §4.4.3). The picture plays the sentence with the whitepaper's own
 * example (§4.5), one cube to 3 REP: a lie is answered with 15 REP behind it; the truth challenges it, which
 * takes twice that, 30 (§4.1: each stake is "twice the amount of the previous stake", so two answers in one
 * dispute never have the same stake behind them); the lie falls, 12 of its 15 go to the truth and 3 are gone.
 * Since 4 December 2026 the picture is screened into squares on a canvas (hero-art.ts), which takes `art` as it is. */
const square = example.bond / 5;
const squares = (amount: number) => { const count = amount / square; if (!Number.isInteger(count)) throw new Error('the hero draws whole cubes'); return count; };
export const hero = {
  title: ['The stake behind', 'every answer.'],
  lead: '$REP is Augur’s token. Anyone who answers a question on Augur Lituus will put $REP behind the answer: back the truth and it comes back with a reward, back a lie and it is gone.',
  // How many cubes of $REP stand behind each answer, and how many cross from the lie to the truth (the rest of the
  // lie's are burned). The picture has no words: the truth is Green and the lie red.
  art: { truth: squares(example.challenge), lie: squares(example.bond), won: squares(example.share) },
};

/** The page's introduction, first under the hero (owner, 28 November 2026: "a first section that explains
 * succintly, briefly, clearly that $REP has two mains roles: keep the oracle honest and its users earn by helping
 * the oracle", with the Products page's "$REP does two jobs." as its model, in other words and another picture).
 * Each role is one leading word (owner: "I'd like one leading word for each box then subtext"), a little text
 * that says how and why (owner: "a bit of text as well explaining why/how"), and one figure.
 * The figure, after squares, a line, a chart and a pair of numbers with an arrow, is the owner's own: "at the end
 * delete the stuff and add '-15 $REP for those who lie' and '+2.5 $REP for those who said the truth'", with the
 * owner's doubt beside it: "this gives the impression that pays too litle to the ones who are truthful ... and idk
 * too much text?" So each figure is one signed amount and three words or fewer. The two amounts are one dispute's,
 * the hero's: the 15 REP behind the lie is lost, and 12 of it, the 80% of §4.3.1, goes to whoever backed the
 * truth (the other 3 are burned). The 2.5 REP was a different case, the fee's share for a first report that nobody
 * disputes (§4.5); set beside the 15 it compared a loss in one case with a gain in another. The earning part
 * shows both cases.
 * Facts: every answer has $REP staked behind it, and a stake behind an outcome that does not stand is forfeited
 * (§4.1, §4.3.1); a reporter whose outcome stands and a challenger whose outcome stands get the stake back and
 * are paid (§4.3.1, §4.4.3). */
export const roles = {
  title: 'One token, two roles.',
  unit: '$REP',
  list: [
    {
      id: 'protects', word: 'Protects.',
      text: 'A false answer loses the $REP staked behind it. That keeps the oracle honest.',
      figure: { amount: -example.bond, text: 'for lying' },
    },
    {
      id: 'pays', word: 'Pays.',
      text: 'Report what happened, or correct a wrong answer. If you are right, you earn $REP.',
      figure: { amount: example.share, text: 'for telling the truth' },
    },
  ],
} as const;

/** §§4.1 and 4.3.1. Augus's review (4 December 2026) put the profit in a correction where the modeled attack cost
 * was: the whitepaper calls its 134% "highly sensitive to our underlying predictions" (§5.3), and the FAQ keeps it
 * with its assumptions. A challenge stakes twice the stake behind the answer it corrects (§4.1) and wins 80% of that
 * stake (§4.3.1), so one winning challenge always earns 40% of what it staked, plus the Reporter Pay it is owed as
 * the first to back the answer that stands (§4.3.1), which the page leaves out. The 80% split leaves the first
 * tile for the third ("focus on +40% ROI instead of 80% share back"). His label said "Return"; the page says
 * what is earned, as his own text does, since holding $REP pays no yield (the FAQ). */
const earned = Math.round(example.share / example.challenge * 100);
export const protect = {
  // The introduction above names the role ("It keeps the oracle honest."), so this part's heading says what its
  // three numbers are: what a lie costs.
  title: 'What a lie costs.',
  lead: 'Augur Lituus is in development. Under its proposed rules, anyone who spots a wrong answer can put $REP behind a correction.',
  stats: [
    { id: 'lost', label: 'Stake at risk', figure: '100%', text: 'Back the losing answer and you lose your stake.' },
    { id: 'double', label: 'Next challenge', figure: '2×', text: 'Each challenge backs a different answer with twice the previous stake, up to the threshold that triggers a fork.' },
    // The picture: the challenger's stake in Paper and what it earns in Green, one square to 3 $REP as in the hero.
    { id: 'earned', label: 'Earned by a correction', figure: `${earned}%`, text: `In this example, the challenger takes 80% of the losing ${example.bond} $REP: ${example.share} $REP on ${example.challenge} staked. The other ${example.bond - example.share} $REP burns.`, squares: { stake: squares(example.challenge), earned: squares(example.share) } },
  ],
} as const;

/** §4.5 supplies one observation: a 15 REP fee, of which the reporter takes 2.5 after 12 hours. The offer rises
 * in a straight line while the question waits (§4.4.3), up to the whole fee; how fast is a setting, so the page
 * shows amounts and no hours. What the reporter is not paid is burned (§4.4.4). */
const reportHour = 12;
export const fee = {
  title: 'Every question pays in $REP.',
  lead: 'Whoever asks the question pays a fee. The first person to report the answer that becomes final earns a share. The oracle burns the rest.',
  // One square for each sixth of the fee: the paper's example is the first, and the offer rises by the same
  // amount until the reporter's share is the whole fee (as on the homepage's meter).
  steps: Array.from({ length: example.fee / example.reward0 }, (_, i) => example.reward0 * (i + 1)),
  figure: {
    label: 'Reward', of: `of a ${example.fee} $REP fee`,
    grows: 'The longer a question waits, the larger the reward.',
    // What the burn does for holders (Augus, 4 December 2026: "Highlighted the fact that the burn is beneficial for
    // holders (reduces total supply)"): "Burning REP reduces total supply" (§4.4.4). After a fork new REP is minted
    // only to bring the supply back to its size before the fork (§2.2), so a burn is not undone. His label, "What
    // holders gain.", is left out: the FAQ's approved answer says holding pays "no yield, dividend or share of
    // fees", and the whitepaper calls this burn "a dividend" (§4.5). The sentence says it as arithmetic.
    // Set as a note in two parts (owner, 6 December 2026: "presented in a better way ... maybe in a callout"):
    // the fact, then what it means for a balance.
    burn: { fact: 'Burned $REP is gone for good.', text: 'Each burn reduces the supply, so the same balance is a larger share of all $REP.' },
    key: { reward: 'Reward', burned: 'Burned' },
  },
} as const;

/** Two ways, one sentence and one example each. The report is the paper's own example (§4.5): a 15 REP stake
 * comes back with 2.5 REP of the fee. The challenge applies §4.3.1 to one successful challenge: a 30 REP stake
 * comes back with 80% of the 15 REP behind the answer it corrected. That challenger is also the first to back
 * the final answer and so is owed Reporter Pay (§4.4.3); the paper gives no amount for it, so the page leaves it
 * out and the 40% is the least such a challenge returns. The percentages are these examples' gains on a stake,
 * never a rate. */
export const earn = {
  title: 'Earn $REP by backing the truth.',
  lead: 'Once Augur Lituus is live, anyone can report or challenge. If your answer loses, you forfeit everything you staked on it.',
  ways: [
    { title: 'Report', text: 'Be the first to report the answer that stands, and earn part of the fee.', stake: example.bond, back: example.bond + example.reward0 },
    // Augus (4 December 2026): the stake back with a reward, not 80% of someone else's stake; the numbers are the tile's.
    { title: 'Challenge', text: 'Correct a wrong answer. If it stands, your stake comes back with a reward.', stake: example.challenge, back: example.challenge + example.share },
  ],
  // Under each bar, what its two colours are (owner, 28 November 2026: "make it clear ... The white bar is the
  // stake. The green is the earn/reward").
  labels: { stake: 'Stake', reward: 'Reward', unit: '$REP', on: 'on the stake' },
  example: `From the whitepaper’s example: a ${example.fee} $REP fee, first reported after ${reportHour} hours.`,
} as const;

/** Two ways to hold $REP, a part of its own before the band (owner, 28 November 2026). Six forms came before
 * this one: two boxes over the Moon Fork's numbers; two wide boxes with a card in each; a ruled list with a strip
 * in each ("it occupies to omuch space", and nothing here is to imply that a fork happens); two small boxes with
 * a bar in each, on the band over the statement ("come up with something that actually looks good think dude");
 * two tiles side by side with a staircase of squares in each ("I love this! But ... the two boxes next by each
 * other literally copies the rest ... without being two retacngles next each to each other?"); one open
 * staircase with the two phrases beside it ("Nope. Redesign. I'd like them to be clearly separated. Not just two
 * text floating around."). So the fifth form's tiles are back, each way a box of its own with its own picture,
 * and they stand one over the other beside the heading, not side by side.
 * It says nothing of forks: what tells the two ways apart here is the reward. Taking part earns one each time the
 * holder is right; just holding earns none (the FAQ's approved answer: "Not passively. Holding $REP pays no yield,
 * dividend or share of fees"). Each picture is five turns side by side, the holder's $REP in Paper at the foot of
 * each: for taking part the rewards so far stand on it in Green, one more each turn, and for just holding those
 * places are empty.
 * `gains` is how many rewards stand on each turn's $REP. Ways.astro times its loop by these five turns. */
export const ways = {
  title: 'Two ways to hold $REP.',
  /** Owner's pick, 28 November 2026: "Taking part is optional. Rewards go to the people who do the work.", made more polite at the owner's ask. */
  lead: 'Taking part is always your choice. Rewards go to those who help keep the oracle honest.',
  gains: [0, 1, 2, 3, 4],
  list: [
    { id: 'active', word: 'Take part.', text: 'Report and challenge answers, and earn $REP when you are right.' },
    // "without taking part" (after Augus, 4 December 2026, "without reporting"): "do nothing" clashed with "$REP is
    // not a passive asset." after it. His "no reporting reward" is not taken: it hints at another reward for holding.
    { id: 'hold', word: 'Just hold.', text: 'Keep your $REP without taking part. Holding alone earns no reward.' },
  ],
} as const;

/** What holding $REP can ask, the page's one band and a part of its own (owner, 28 November 2026: "The '$REP is
 * not a passive asset.' should have its own section! Like it was before!"). The heading is the owner's sentence
 * ("Rep is not a passive asset. sometimes u gotta to act ... rare"), with three sentences beside it and no
 * figure; the owner approved it as built ("Great!").
 * Taking part is optional (AGENTS.md: do not imply that holding REP requires reporting or challenging), and a
 * fork is the one thing that asks every holder to act: REP that is not moved stays on the version left behind
 * (proposed fork: §§2.2, 4.2.1–4.2.2). Every sentence about a fork is conditional. */
export const holding = {
  title: '$REP is not a passive asset.',
  lead: 'Most of the time, holding it asks nothing of you. But if the oracle ever forks, every holder has to act: you move your $REP to the answer you believe, or it is left behind.',
  rare: { lead: 'Forks are rare by design.', rest: 'One may never happen.' },
} as const;

/** Token versions in the FAQ’s history and the Q2 report. */
export const lineage = {
  title: 'Which $REP is which.',
  lead: 'A contract upgrade and the Moon Fork explain why several tokens still carry the REP name.',
  stops: [
    { year: '2018', symbol: legacyRep[0].symbol, text: 'Augur goes live on Ethereum with $REP from its 2015 crowdsale.' },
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
  ],
  copy: { idle: 'Copy address', done: 'Copied', ok: 'Contract address copied', failed: 'Could not copy. Select the address and copy it instead.' },
  explorer: { href: links.repToken.url, label: 'View on Etherscan' },
} as const;

/** The page's own closing, in place of the footer's contact call: the ways on. */
export const closing = {
  title: 'Still have a question?',
  action: { href: `${pages.faq}#rep`, label: 'Read the FAQ' },
  links: [{ href: '/products/', label: 'How the oracle works' }, { href: links.whitepaper.url, label: 'Whitepaper' }],
};

/** When the parts of each "How it works" step arrive, in ms from the step's start. StepScene.astro and
 * ForkSplit.astro mark their pieces with these times; HowItWorks.astro marks the sentences beside the picture with
 * them too, so each sentence comes in when the picture does what it says (owner, 5 December 2026, of the
 * proposal to bring the words in with the picture: "Yes, build it").
 * The words are read first, so nothing is put in for two seconds. Then the answer's row appears, the $REP is
 * picked up where it is held (GO), and it lands (LAND). */
export const ROW = 1500, GO = 2200, LAND = GO + 1950;
// $REP that is put in shows where it is held for PICK before it is carried; the squares it leaves go then.
export const PICK = 450;
// Ask: the app's question is typed from TYPE to TYPED, after a moment with only the caret, and sent at GO with
// the fee (owner, 5 December 2026: "the user thinking then typing then sending or something maybe just the
// question moving from the app to augur lituus. it goes together with the fee").
export const TYPE = 600, TYPED = 1800;
// The rising reward (Answer step) runs from CLOCK until Alice picks up her stake, at GO; before it, its room opens
// and it comes in.
export const CLOCK = 550;
// The last step pays out: Yes goes out to the app at OUT, then Alice's three amounts follow one another from PAY,
// GAP apart, each TRIP long. One is carried only once the one before has landed, so a single amount is in flight
// at a time: the next is shown where it is held (PICK) while the one before ends its trip.
export const OUT = 1300, PAY = 3000, TRIP = 1450, GAP = TRIP - PICK;
// The fork (ForkSplit.astro in the step): the branches appear from COPY, NEXT apart; the holders leave all $REP
// from GO, EACH apart.
export const FORK = { COPY: 500, NEXT: 300, GO: 2100, EACH: 140 } as const;

/** When each sentence of a step's longer text comes in, one time per sentence, and what the picture does then. */
export const said: Record<string, readonly number[]> = {
 // The question and the fee leave the app; they land on Augur Lituus and the fee is marked.
 ask: [GO, LAND],
 // Alice is named as the reward starts to rise; the rising is said while it rises; her stake lands.
 answer: [CLOCK, CLOCK + 900, LAND],
 // Bob's stake leaves him; it lands, and No stands.
 challenge: [GO, LAND],
 // Alice's stake leaves her; it lands, and Yes stands again.
 escalation: [GO, LAND],
 // Yes is final; it reaches the app, just before the payouts; the last payout has landed.
 final: [500, OUT + TRIP, PAY + GAP * 2 + TRIP],
 // The branches appear; the holders move.
 fork: [FORK.COPY, FORK.GO],
};

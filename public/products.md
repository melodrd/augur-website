# Augur Lituus and the fork layer

## Augur Lituus: Many voices. One answer.

Augur Lituus is an oracle. It tells apps what happened in the world. Anyone can answer, anyone can challenge, and no one is in charge of the result.

The picture is abstract, drawn in squares like the blog covers: small cubes in three tones come in from all round, each along a straight line, and come together into one block, which turns Green. It sways slowly, and can be turned by hand.

## The problem: What if a market pays the wrong side?

You put $100 on Yes in a prediction market about an antibiotic trial. The trial meets its goal. Under the market’s own rules, Yes wins.

The picture is your own phone’s lock screen. Four notifications land on it in turn, each with a small buzz, and before each one the date and the clock move on to its moment: the bet six minutes after the new market, the news three weeks later, the result a day after that, at your own time and date. The last one stays a while on its own; then the phone fades away and the line below comes up alone in its place. It plays in about nineteen seconds and starts again.

- **New market, 3w ago.** Will the trial succeed? Bet on it.
- **Will the trial succeed?, 3w ago.** Bet placed: $100 on Yes.
- **News, 1d ago.** The antibiotic trial succeeded.
- **Will the trial succeed?, now.** The oracle reported No. You lost $100.

To rig the payout, you only have to rig the answer.

The next block stands under a thin red band, **Where resolution can go wrong**.

### Who has the final say?

The market follows its oracle. If one operator controls the answer, that operator picks the winner. (On the page the question stands in a tile of its own and the two sentences together in one under it; the sentences come in one after the other and stay, and “that operator picks the winner.” is in the red of a loss.)

- **Someone can flip it.** (Picture: one tile shows one cause at a time, each drawn in squares beside its name: colluding whales, a captured committee, a pressured operator, voters with a stake, a bribed insider, a vague rule.) It only takes one.

## Augur Lituus: Same question. No one has the final say.

Your app asks Augur Lituus what happened. Anyone can report or challenge an answer. Every dispute follows the same public rules, and anyone can verify the result.

The picture: large words that roll one line at a time, "In Augur Lituus, anyone can" ask, answer, challenge, check, then "no one can veto it.", the name standing still. Under them, the question, "Did the new antibiotic pass its final trial?", and after it a field named Answer. The first answer, No, is wrong; when it is challenged it changes to Yes, and the field's name turns to Final answer.

## How it works.

Follow one question from the query fee to the final answer. Each green square represents 15 [$REP](/rep.md), Augur’s token.

The whole process has six stages. Every question goes through three of them: ask, answer, final. A challenge and the escalation game come between only when they are needed, and the fork comes after, only at the fork threshold; each of those says when. On the page one stage shows a single step at a time and turns through all six. From Ask to Final each step starts as the one before ended, so the picture carries on and only what changes moves, while the words fade over; the fork, and the return to Ask, fade one picture into the next; on the line of stages above it, only the one being shown is at full strength, the line the story has come along is solid white, and the stage being shown alone gives the step's number and when it happens. A stage picked part-way through the one before fades in over it and plays from its start. Each step's longer text comes in a sentence at a time, as the picture does what the sentence says, and stays. Final is marked with a tick, so the fork is stage 5. One example runs through them: Alice answers, Bob challenges.

- **1 · Ask.** Anyone can ask a question by paying a fee. An app submits the question and its rules along with 15 $REP. Part of the fee rewards whoever gives the answer that stands. (Picture: the question is typed in the app, then sent with the fee; the question takes its place in Augur Lituus and the fee its mark.)
- **2 · Answer.** Anyone can stake $REP on an answer for a reward. Alice stakes $REP equal to the full query fee on an answer. The reward starts at zero and rises toward that fee over time. If Yes stands, she gets her stake back and the reward offered when she reported. (Picture: the rising reward. The fee is one large square that fills with Green from the bottom, against a scale from 0 to 72 hours, while the reporter reward counts up from 0 $REP and the protocol burn counts down from 15 $REP. When Alice reports, at 12 hours, they stop: a reporter reward of 2.5 $REP and a protocol burn of 12.5 $REP.)
- **3 · Challenge** (only if someone disagrees). Anyone can challenge an answer by staking twice as much. Bob backs No with 30 $REP. If no one challenges it in time, No will be the final answer and Bob gets most of Alice’s stake and the reward.
- **4 · Escalation game** (only if challenged again). Each new round doubles the stake. Alice stakes 60 $REP to make Yes the answer that stands again. Anyone who sees that Bob is wrong can back Yes and earn a share of his stake if Yes stands.
- **✓ · Final.** The challenge window closes. Yes is final. In this example Bob stops after Alice’s 60 $REP challenge. The app receives Yes and pays the winning side. But what if Bob kept going? (Picture: Alice gets her stakes back, 75 $REP; most of Bob’s, 24 $REP; and a reward, 2.5 $REP, each drawn in squares to the scene’s scale. The rest of the fee is burned: 12.5 $REP.)
- **5 · Fork** (only at the fork threshold; extremely rare). If nobody backs down, eventually $REP splits into one branch for each outcome (Yes, No, Invalid). Alice’s and Bob’s stakes go into every branch, and each branch pays whoever backed its answer. All other $REP holders are forced to choose where to migrate. (Picture: all $REP, a branch for each answer, and the holders moving: seven of eight to Yes, one to No. The fork layer’s section draws the same picture with the numbers turned round.)

Each step's picture is the same scene: the app on the left, Augur Lituus in the middle, Alice and Bob on the right. One green square is 15 $REP. Alice and Bob each hold some from the start, and what they stake leaves what they hold. The fee, 15 $REP, is a mark on Augur Lituus, apart from the answers; in the first step it is seen leaving the app with the question. The answer that stands has a Green border, and one that has been disputed fades. Each place is as tall as what it holds and grows as the story goes: in Answer the rising reward opens under the question, in Challenge it closes again, and each new answer's room opens before the answer appears. Final keeps the escalation game's answers: Yes is marked Final and No Lost, Yes is carried to the app, and the payouts are taken out of the answers and the fee, which keep open squares. In each step nothing is put in for two seconds; then the $REP is carried across slowly, on a plate with its amount written beside it, and what leaves a wallet is gone from it; the app's place is only its name until the answer comes back to it.

## The fork layer: What if most $REP backs the wrong answer?

The trial succeeded. Everyone knows Yes is the truth. Even if an attacker moves most of the $REP to No, the oracle’s Yes branch keeps running. Apps can still ask questions there, and reporters can still earn fees.

- **The flaw in rewarding the majority.** Some oracles punish you for disagreeing with the crowd. You know Yes is true, yet saying No can pay if you expect No to win. In an Augur fork, you can back Yes and keep your $REP even if most holders choose No.
- **You can follow the evidence.** Move your $REP to Yes and you can keep using the oracle there. Even if most $REP goes to No, you keep yours. There’s no protocol penalty for being in the minority.
- **A majority still needs a buyer.** To force No, the attacker must move their $REP there for good. If everyone uses Yes and nobody will buy the No tokens, the attacker loses their full value, even with a majority.

The picture is the Fork step’s own drawing, larger: all $REP, with a branch under it for each of the story’s two answers, Yes and No. Its $REP is a crowd of small squares: a quarter of them green, yours, and three quarters red, the attacker’s. It plays one thing at a time, and what it has said stays. First all $REP divides. Then the attacker’s squares stream down to No: the attacker moved more $REP here, giving up its claim on Yes. Then yours move to Yes: your $REP moves to the truthful branch. Then Yes fills Green: it keeps working and keeps rewarding its reporters. Last, No’s squares pale: no one uses this branch, so that $REP is worth nothing.

Two holders can reach the same answer just by checking the trial results. Neither needs to guess what the other will do. This is the fork layer: any oracle that can handle a fork can build on it and share $REP.

## Talk to the Augur team.

Augur Lituus is in development, with mainnet planned for 2027. Building something that needs an answer? Tell us about it.

[Talk to us](/contact.md) · [Read the FAQ](/faq.md) · [How $REP works](/rep.md)

Review flag: the product descriptions and development status in the site’s product data still need maintainer review. The example query (a drug trial), its description, its answer, its result and the $100 stakes are illustrative. The stakes and the fee follow the Augur Lituus whitepaper’s own example, and the rules described are the proposed ones. The whitepaper leaves the time the rising reward takes to reach the whole fee configurable; the 72 hours follow from its example, where a reporter takes a sixth of the fee after 12 hours. The fork layer’s description follows the site’s product data, which is unreviewed, its public repository and the About page; that Augur Lituus stands on it is the owner’s statement. The page names no platform or oracle. The six possible causes named in the figure are possibilities, not an account of any one case. The amounts in the Final step’s picture are the whitepaper’s rules applied to the example: 75 $REP is Alice’s two stakes, 15 and 60; 24 $REP is the 80% of Bob’s 30 $REP stake that goes to the winning side, the rest of it burned (§4.3.1); 2.5 $REP is the reward offered at 12 hours, and 12.5 $REP is the part of the fee that is burned (§4.5). The fork section’s shares, 25% and 75%, are its example’s own: two and six of its eight squares. That the question is answered Yes and the app pays the winning side when no one decides is an example of the design working as intended, not a promise about any market. So is the picture beside Augur Lituus’s claim, where a wrong first answer is challenged and put right. That a fork is extremely rare and may never happen is the owner’s statement of the design’s intent. The lead of “How it works”, the six steps’ words, the rising reward’s labels, the fork layer’s section (its heading, lead, three points, the words in its picture and its closing line), the slip’s label, “The oracle reported No.”, “Final answer” and the hero’s sentence are Augus’s copy of 3 December 2026, checked against the whitepaper and corrected where it differed. The hero’s heading (“Many voices. One answer.”), the problem, and Augur Lituus’s claim (“Same question. No one has the final say.”) are drafts, not yet reviewed.

# Augur Lituus and the fork layer

## Augur Lituus: Many voices. One answer.

Augur Lituus is an oracle: it tells apps what happened in the world. Anyone who knows can answer, anyone can challenge, and no one is in charge of the result.

The picture is abstract: small cubes in three tones stand apart in order, on a sphere; they come together into one block, which turns Green. It turns slowly, and can be turned by hand.

## The problem: You were right. Why didn’t you get paid?

This is not hypothetical. Real markets have been settled against what actually happened, more than once, and it is becoming more common as the stakes grow.

The picture is your stake on an example question, "Did the new antibiotic pass its final trial?", told one event at a time. Every event is on the slip from the start as one short line, the one that is happening is opened large, to the height of what it says, and any of them can be picked. Each stays about as long as its words take to read.

- **You.** You put $100 on Yes.
- **Them.** The other side put $100 on No.
- **What happened.** The trial succeeded. It met its main goal, and the result was published before the deadline. By the market’s own rules, the answer is Yes. You were right.
- **Settlement.** The market was settled as No. What could be behind it: colluding whales, a captured committee, a pressured operator, voters with a stake, a bribed insider, a vague rule. It only takes one.
- **Payout.** The wrong side got paid. You lost $100. They won $100. Being right was not enough. It should be.

The next block stands under a red band that says where it holds, **Without Augur Lituus**: because someone else decides what happened, **whoever settles the question controls who gets paid.**

- **If you trade.** You can be right and still lose. (Picture: what happened stays Yes. The result turns over from Yes to No, and "You win" becomes "You lose". It turns once, the first time it is seen, and stays No.)
- **If you run the market.** That someone is you, or whoever you hand it to. (Picture: the result as a switch between Yes and No. Someone can flip it. It goes on flipping; the first time it is flipped, the other picture's result turns over.)

## Augur Lituus, the oracle: Same question. No one decides.

Augur Lituus does one job: the settlement. Your app keeps the trades and the money, and asks it what happened. Anyone can answer, anyone can challenge, and being wrong costs money.

The picture has three parts. First, under a row that gives the question, "Did the new antibiotic pass its final trial?": who settles it? Elsewhere: a company, a committee, a vote, a few whales, each struck out. With Augur Lituus, the one Green part of the picture: no one; anyone can answer, and anyone can challenge. Then a row that gives the result: Yes. You were right, and you are paid.

## How it works.

No company, committee or vote decides. Anyone can answer and anyone can challenge, with [$REP](/rep.md), Augur’s token, behind every answer.

The whole process has six stages. Every question goes through three of them: ask, answer, final. The other three come between only when they are needed, and each says when. On the page one stage shows a single step at a time and turns through all six; on the line of stages above it, only the one being shown is at full strength. One example runs through them: Alice answers, Bob challenges.

1. **Ask.** An app asks a question and pays a fee. An app asks whether the antibiotic passed its trial, and pays a fee of 15 $REP. The fee rewards whoever gives the answer that stands.
2. **Answer.** Anyone can answer, by putting $REP behind it. Alice backs Yes, the outcome she believes is true, with 15 $REP. If she is wrong, she loses it. If no one disagrees, Yes is final.
3. **Challenge** (only if someone disagrees). If someone disagrees, they can challenge, with twice as much. Bob disagrees. He backs No with 30 $REP, and now No is the answer that stands.
4. **Escalation game** (only if challenged again). If the challenge is challenged in turn, each new one takes twice the stake before it. Alice backs Yes again, with 60 $REP. Whoever is wrong at the end loses everything they put in.
5. **Fork** (only if no one ever backs down; extremely rare). If no one ever backs down, $REP splits into a copy for each answer (Yes, No, Invalid), and holders move to the one that is true. It is the last resort, reached only when the escalation game runs to its very end. It is extremely rare, and may never happen.
6. **Final.** When no one challenges any more, the answer is final. Bob does not challenge again, so Yes is final. The app gets its answer. Alice gets her stakes back, most of Bob’s, and a reward. The rest of the fee is burned.

Each step's picture is the same scene: the app on the left, Augur Lituus in the middle, Alice and Bob on the right. One green square is 15 $REP. Alice and Bob each hold some from the start, and what they stake leaves what they hold. The fee, 15 $REP, is a mark on Augur Lituus, apart from the answers; in the first step it is seen leaving the app. The answer that stands has a Green border, and one that has been challenged fades. In each step nothing is put in for two seconds; then the $REP is carried across slowly, on a plate with its amount written beside it, and what has left a wallet stays there as an open square.

## What if someone lies?

Then the escalation game begins. Anyone can challenge, with twice the $REP, and whoever backs the truth takes most of what was staked on the lie. So the truth pays, a lie costs double every round, and it ends when no one challenges again.

The example is the same question, with its two answers: Yes, what happened (the trial met its main goal), and No, the lie (someone backs it anyway). The picture plays it one round at a time. There is no set number of rounds: a round happens only if someone pays for it. Someone backs No, the wrong answer, with 15 $REP. Someone else backs Yes, which takes twice as much: 30. To keep No standing takes twice as much again: 60. And so on: 120, 240, 480. Now No needs 960 $REP. No one puts it in, so the game ends. Yes is final, and the 315 $REP behind No is lost. The picture then plays again.

And if no one ever backs down? Then it goes to the fork layer.

## A lie costs more than it can win.

Forcing a false answer means buying more than half of all $REP, and losing it. That costs more than all the $REP in existence is worth.

On the page a slider sets $REP’s FDV, from $10M to $1B, as the reader’s own what-if. FDV is short for fully diluted value: what all the $REP in existence is worth at its current price. In this example, a tenth of that value is riding on the answers. At $100M:

- The attacker loses: $124M.
- Forcing a false answer costs: $134M.
- The most it could win back: $10M.

## $REP does two jobs.

$REP is Augur’s token. Every answer on Augur Lituus has $REP staked behind it.

1. **It protects the oracle.** A lie has to be backed with $REP. When it falls, that $REP is lost. (Picture: a lie, −15 $REP.)
2. **It pays whoever backs the truth.** Anyone with $REP can back an answer. If it stands, they get it back with a reward. (Picture: the truth, +12 $REP.)

A wire joins the two pictures: most of what is lost on the lie goes to whoever backed the truth.

Holding $REP never requires you to take part. [How $REP works](/rep.md).

## The fork layer, the foundation: If no one backs down, $REP itself splits.

That is a fork: the last resort, and built to be rare. The fork layer makes a copy of $REP for each answer, and every holder moves to the copy they believe.

- **Rare by design.** A dispute only forks once its stake has doubled all the way to a set share of all $REP. Augur’s own fork ran live for the first time in 2026.
- **No one judges.** The fork layer holds $REP and records questions. It never picks an answer.
- **Every holder chooses.** Each moves their $REP to the copy they believe is true.

The picture: all $REP, with a copy under it for each answer (Yes, No, Invalid). Everyone else moves to Yes. The copy behind No is left alone, worth nothing.

## Bring your own oracle.

Building an oracle usually means building a token and a way to end disputes from scratch. The fork layer takes care of both.

- **You bring.** Your own rules for asking, answering and challenging.
- **You get.** $REP, shared with every oracle on it, and the fork as the last resort.
- **Who can build.** Any oracle design that can handle a fork.

The picture: one base, the fork layer, holding $REP, one token, shared. On it stand Augur Lituus and two open places, “Another oracle” and “Yours”.

More on the fork layer soon.

## Talk to the Augur team.

Augur Lituus is in development, with mainnet planned for 2027. Building something that needs an answer? Tell us about it.

[Talk to us](/contact.md) · [Read the FAQ](/faq.md) · [How $REP works](/rep.md)

Review flag: the product descriptions and development status in the site’s product data still need maintainer review. The example query (a drug trial), its description, its answer, its result and the $100 stakes are illustrative. The slider’s dollar figures are what-ifs and say nothing about $REP’s price. The cost of forcing a false answer is the Augur Lituus whitepaper’s estimate, 134% of $REP’s value under its stated assumptions; the page gives the figure without that qualifier and does not link the whitepaper. The stakes and the fee follow the whitepaper’s own example, and the rules described are the proposed ones. The dispute plays six rounds and a seventh that no one takes; the whitepaper gives the fork threshold as a share of all $REP and fixes no number of rounds. The whitepaper measures the cost against $REP’s fully diluted valuation, which the page calls FDV; for $REP that is the same sum as its market cap, since the site’s supply feed gives circulating supply as equal to total supply. The fork layer’s description follows the site’s product data, which is unreviewed, its public repository and the About page; that Augur Lituus stands on it, and that any oracle able to handle a fork can build on it and share $REP, are the owner’s statements. That real markets have been settled against what happened follows the Lituus Foundation’s post of 21 July 2026, which tells of one market that flipped against wide media coverage and two other fights over resolution; “more than once” and “becoming more common” are the owner’s statements (the post itself says the pressure shows up wherever the stakes get high enough), and the page names no platform or oracle. The six possible causes named in the figure are possibilities, not an account of any one case. That the bet is settled as Yes and the reader paid when no one decides is an example of the design working as intended, not a promise about any market. That a fork is extremely rare and may never happen is the owner’s statement of the design’s intent. What $REP is for follows the $REP page and the whitepaper (a stake behind an overturned answer is lost; whoever backed the answer that stands gets the stake back with a reward); it promises no rate or yield. The −15 and +12 $REP beside the two jobs are one event in the whitepaper’s own example: a 15 $REP stake behind a lie is lost, and 80% of it goes to the side that was right. The headings and sentences of the hero (“Many voices. One answer.”), the problem, Augur Lituus’s claim (“Same question. No one decides.”), “How it works”, “What if someone lies?” (its lead and the labels of its example), the cost section (the explanation of FDV included), the labels “A lie” and “The truth” and the fork layer’s two sections are drafts, not yet reviewed.

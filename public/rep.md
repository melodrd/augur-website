# $REP

## The stake behind every answer.

$REP is Augur's token. Anyone who answers a question on Augur Lituus puts $REP behind the answer: back the truth and it comes back with a reward, back a lie and it is gone.

The hero shows only the staked $REP. Two answers stand side by side, each with its stake shown as a number and as green squares. "A lie: No" has 15 $REP, five squares. "The truth: Yes" has 30, ten squares, because the answer that challenges another has to put twice as much behind it. Then the lie falls: four of its five squares cross over to the truth, the fifth empties, and its card tips over, marked "Falls", with 0 behind it. The truth is left standing, marked "Stands", with 42.

## One token, two roles.

- **Protects.** A false answer loses the $REP staked behind it. That keeps the oracle honest. **−15 $REP** for lying.
- **Pays.** Report what happened, or correct a wrong answer. If you are right, you earn $REP. **+12 $REP** for telling the truth.

The two amounts are one dispute's, the one at the top of the page: the 15 $REP behind the lie is lost, and 12 of it goes to whoever backed the truth.

## What a lie costs.

Augur Lituus is in development. Under its proposed rules, anyone who spots a wrong answer can put $REP behind a correction.

- **Stake at risk · 100%.** Back the losing answer and you lose your stake.
- **Next challenge · 2×.** Each challenge backs a different answer with twice the previous stake, up to the threshold that triggers a fork.
- **Earned by a correction · 40%.** In this example, 80% of the losing 15 $REP stake goes to the challenger. That’s 12 $REP earned on 30 $REP staked. The protocol burns the remaining 3 $REP.

## Every question pays in $REP.

Whoever asks the question pays a fee. The first person to report the answer that becomes final earns a share. The oracle burns the rest.

**Reward: 2.5 $REP of a 15 $REP fee.** The longer a question waits, the larger the reward.

The figure shows the fee as six squares. One is green, the reward, and five are outlines ruled with slanting lines, the part that is burned. One more square turns green at a time and the reward steps with it (5, 7.5, 10, 12.5, 15 $REP) until the whole fee is the reward. Then the squares burn back one by one, from the last to the second, and the reward steps down with them to 2.5 $REP.

Burned $REP is gone for good. Each burn reduces the supply, so the same balance is a larger share of all $REP.

## Earn $REP by backing the truth.

Once Augur Lituus is live, anyone can report or challenge. If your answer loses, you forfeit everything you staked on it.

- **Report · +17% on the stake.** Be the first to report the answer that stands, and earn part of the fee. Stake: 15 $REP. Reward: +2.5 $REP.
- **Challenge · +40% on the stake.** Correct a wrong answer. If it stands, your stake comes back with a reward. Stake: 30 $REP. Reward: +12 $REP.

From the whitepaper’s example: a 15 $REP fee, first reported after 12 hours.

## Two ways to hold $REP.

Taking part is always your choice. Rewards go to those who help keep the oracle honest.

- **Take part.** Report and challenge answers, and earn $REP when you are right.
- **Just hold.** Keep your $REP without taking part. Holding alone earns no reward.

Each way has a picture of five turns side by side, the holder's $REP as a white square at the foot of each. For taking part, the rewards so far stand on it in green, one more each turn, so the picture climbs. For just holding, those places are empty, so it stays level.

## $REP is not a passive asset.

Most of the time, holding it asks nothing of you. But if the oracle ever forks, every holder has to act: you move your $REP to the answer you believe, or it is left behind.

> **Forks are rare by design.** One may never happen again.

## Which $REP is which

A contract upgrade and the Moon Fork explain why several tokens still carry the REP name.

- **2018 · REPv1.** Augur goes live on Ethereum with the first $REP.
- **2020 · REPv2.** Augur v2 is a new set of contracts. Holders convert one for one.
- **2026.** The Moon Fork splits REPv2 in two.
  - **REPv2_Yes_1 · Current $REP.** The Yes branch won. This is the token Augur Lituus is being built on.
  - **REPv2_No_1.** The No branch keeps its own token.

## Find the current $REP contract.

A token name can be copied. Check the full address on Ethereum mainnet to identify today’s $REP.

**Contract address** `0xCf6A0A7826fa124B7705d6f3c675eAD76f1e540D`

A wallet may call it REP, AUGUR or REPv2_Yes_1. The short address is `0xCf6A…540D`. Expand it in your wallet to compare the full address.

- Symbol — REPv2_Yes_1
- Name — Reputation
- Network — Ethereum mainnet

[View on Etherscan ↗](https://etherscan.io/token/0xCf6A0A7826fa124B7705d6f3c675eAD76f1e540D)

## Still have a question?

[Read the FAQ](/faq.md) · [How the oracle works](/products.md) · [Whitepaper ↗](https://github.com/AugurProject/whitepaper/blob/master/Lituus/English/Augur_Lituus_Whitepaper.pdf)

Review flag — the 27 November 2026 copy and figures await owner review. The mechanism is the proposed Augur Lituus design. The report is the paper’s worked example (§4.5), and the reward’s later steps follow its straight-line offer up to the whole fee (§4.4.3). The challenge applies the payoff rule in §4.3.1 to one successful challenge and leaves out the reporter pay that challenger is also owed, for which the paper gives no amount. The percentages are these examples’ gains on a stake, not a rate. The wallet names remain owner-supplied. The contract address was checked on Etherscan on 19 October 2026 and still needs maintainer confirmation.

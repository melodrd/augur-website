# $REP

## The stake behind every answer.

$REP is Augur's token. Anyone who answers a question on Augur Lituus puts $REP behind the answer: back the truth and it comes back with a reward, back a lie and it is gone.

The hero shows only the staked $REP. Two answers stand side by side, each with its stake shown as a number and as green squares. "A lie: No" has 15 $REP, five squares. "The truth: Yes" has 30, ten squares, because the answer that challenges another has to put twice as much behind it. Then the lie falls: four of its five squares cross over to the truth, the fifth empties, and its card tips over, marked "Falls", with 0 behind it. The truth is left standing, marked "Stands", with 42.

## $REP keeps the oracle honest.

Augur Lituus is in development. Under its proposed rules, anyone who spots a wrong answer can put $REP behind a correction.

- **Stake at risk · 100%.** Back the losing answer and you lose your stake. Winners share 80% of it in proportion to their stakes. The other 20% is burned.
- **Next challenge · 2×.** Each challenge backs a different answer with twice the previous stake, up to the threshold that triggers a fork.
- **Estimated attack cost · 134%** of $REP’s fully diluted valuation (FDV). The whitepaper models the cost of forcing a false answer relative to the value of the full supply before an attack.

## Every question pays in $REP.

Whoever asks the question pays a fee. The first person to report the answer that becomes final earns a share. The oracle burns the rest.

### How a 15 $REP fee is split

If the first report stands, the person who made it receives the reporter pay shown below.

| After | Reporter pay ($REP) | Burned ($REP) |
| --- | ---: | ---: |
| 12 h | 2.5 | 12.5 |
| 24 h | 5 | 10 |
| 48 h | 10 | 5 |

The whitepaper gives the 12-hour split for a question with no tip. Later rows use the same rate. The protocol can set a different pace.

## Earn $REP by backing the truth.

Once Augur Lituus is live, anyone can report or challenge. If your answer loses, you forfeit everything you staked on it.

### Report

In the whitepaper example, you’re first to report. You stake 15 $REP on Yes after 12 hours, and nobody challenges it.

| | $REP |
| --- | ---: |
| Stake returned | 15 |
| Reporter pay | +2.5 |
| Total returned | 17.5 |

The fee adds about 16.7% to this stake. A different reporting time changes the payment.

### Challenge

Suppose the first report is wrong. You stake 30 $REP on a different answer and your correction stands.

| | $REP |
| --- | ---: |
| Stake returned | 30 |
| 80% of the losing stake | +12 |
| Total returned | 42 plus reporter pay |

The losing stake adds 40% to yours. You also receive reporter pay as the first to back the final answer.

## What a fork asks of holders.

You can hold $REP without reporting or challenging. During a fork, even holders who sat out the dispute must choose where their tokens go.

1. **A dispute escalates.** The stake reaches the fork threshold, a set share of all $REP.
2. **The oracle splits.** Each possible answer gets its own version of the oracle and of $REP.
3. **You choose a fork.** Move your $REP to the version whose answer you believe. The move is one-way. Tokens left behind can no longer participate.

### What happens after holders migrate?

Augur Lituus proposes minting and auctioning new $REP to replace the supply missing from the leading fork. Buyers must choose a fork for those tokens too. This makes it more expensive to keep a false answer ahead. The fork that receives the most $REP across the migration rounds wins.

### The Moon Fork

Augur v2 · 2026. Did Artemis II lift off in the first week of April? **Yes.**

Holders deliberately triggered this fork to test Augur v2. Of the original 11 million $REP, the largest share moved to Yes.

- Moved to Yes — 6.4M $REP.
- Moved to No — 1,786 $REP.
- Stayed behind — 4.6M $REP.

[View the migration counts](/blog/q2-2026-progress-report/#the-moon-fork)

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
- Decimals — 18
- Supply — 6,546,320 on 3 November 2026. The page shows the site's latest snapshot. [Total supply](/api/supply/total/)

[View on Etherscan ↗](https://etherscan.io/token/0xCf6A0A7826fa124B7705d6f3c675eAD76f1e540D)

## Still have a question?

[Read the FAQ](/faq.md) · [How the oracle works](/products.md) · [Whitepaper ↗](https://github.com/AugurProject/whitepaper/blob/master/Lituus/English/Augur_Lituus_Whitepaper.pdf)

Review flag — the revised 27 November 2026 copy and figures await owner review. The mechanism is the proposed Augur Lituus design. The uncontested report is the paper’s worked example (§4.5). The challenge applies the payoff rule in §4.3.1 to one successful appeal. The wallet names remain owner-supplied. The contract address was checked on Etherscan on 19 October 2026 and still needs maintainer confirmation.

# The frontier of decentralized truth.

> Real-world answers for onchain apps, controlled by no one.

Augur Lituus is Augur’s next-generation oracle: it tells blockchain apps what happened in the real world. Anyone can answer, anyone can challenge, and lying is designed to cost more than ever before.

Jump to:

- [For traders](#smart-contracts-cant-see-the-world)
- [For builders](#what-can-augur-lituus-power)
- [For $REP holders](#know-what-happened-get-paid-to-report-it)

## Smart contracts can't see the world.

Blockchain apps need to know what happened before they pay out or act. With Augur, no middleman controls the answers.

- **Permissionless.** Anyone can ask. Anyone can answer. Ask a question, report what happened or challenge an answer you believe is wrong.
- **Trustless.** No governance. No multisigs. No company, developer, governing body or key holder can overrule a dispute.
- **Robust.** Harder to game. Costlier to manipulate. Designed with economic defenses against false outcomes that set a new bar.

### The answer is nobody’s call.

- **For traders:** You’ve probably seen a market misresolve. Here, no authority decides the outcome.
- **For builders:** One bad resolution can turn into a PR disaster. With Augur Lituus, your team isn’t the judge.

## What can Augur Lituus power?

Any protocol or app that needs to know what happened in the world.

### Prediction markets

Markets on any question with a result people can check: sports, elections, launches, weather or company news.

Example: the question "Will this year be the hottest on record?" is asked. A report comes in, the answer is open to challenge, and when it isn't challenged it is final: Yes. The market's Yes price climbs from 64¢ toward 99¢ and each Yes share pays $1.

For builders: markets settle once the answer is final, and no one on the team has to decide who won. A challenged result is settled in the open, so it isn’t the team’s to defend.

### Insurance & payments

Coverage and payments that trigger when something measurable happens: a delayed flight, a missed delivery, a storm or a canceled event.

Example: "Will flight AB123 land over 2 hours late?" The flight is due at 14:05 and lands 2 h 45 min late. Augur Lituus's final answer is Yes, so the delay cover pays every policyholder.

For builders: payouts run once the delay is confirmed, with no claims to review. An insurance app could also use a faster oracle and turn to Augur Lituus only when a claim is disputed.

### DAOs & governance

Upgrades and proposals checked against a DAO’s written rules: its constitution and mission.

Example: "Does this upgrade break a DAO rule?" A vote on a treasury upgrade passes and would go live in 2 days. If the final answer is Yes, the upgrade breaks a rule and it won't go live.

For builders: every upgrade is checked against the DAO’s own rules by a process the core team doesn’t control. Changes within the constitution can still go live.

Review flag: the example values in these three cards (64¢→99¢, flight AB123, "Goes live in 2 days") are illustrative and still need a source.

### Good for users. Easier for projects.

- **Stay out of the middle.** Disputes settle in the open. The project never picks a side.
- **No team to hire.** Pay per question instead of running resolution in-house.
- **Win user trust.** Users can check and challenge independent outcomes.

Review flag: "Win user trust" still needs a source.

Want Augur Lituus in a platform you use? Or one you’re building? [Talk to us](/contact.md).

## Know what happened? Get paid to report it.

Every answer that stands has $REP staked behind it. Be right and you’re paid. Be wrong and you lose your stake.

1. **Ask.** Pay a fee in $REP. Anyone can ask. A fee funds the reward. The reward grows until someone reports what happened.
2. **Report.** Stake on an answer. Do research. Stake on your answer. Timer starts. Nobody disputes? You earn the reward and get your stake back.
3. **Challenge.** Back another answer. Think somebody is wrong? Double their stake to dispute. Timer resets for another round with your answer.
4. **Get paid.** If your answer holds. No new stake in time? The answer is final. Whoever backed it wins most of the losing stake, plus rewards.

### An example

- **Ask.** Say someone asks, “Has room-temperature superconductivity been independently demonstrated at ambient pressure?” They set the rules for judging it and pay a fee in $REP. Part of it pays whoever first backs the right answer; the rest is burned. In this example, the fee is 15 $REP.
- **Report.** Anyone can report. Here, someone reports YES and stakes 15 $REP on it, the same as the fee.
- **Challenge.** You think the reporter is wrong, so you challenge with NO and stake 30 $REP on it, double theirs. The time to challenge starts again, and now anyone can challenge you.
- **Get paid.** No one challenges you in time, so the final answer is NO. You get your 30 $REP back, plus 12 $REP from the reporter’s stake, plus the reward. The other 3 $REP of their stake is burned.

### Holding $REP?

- **Earn $REP.** Report or challenge when you know what happened, and get paid in $REP when your answer holds.
- **When Augur forks.** Holding is mostly hands-off. If Augur ever splits in two over a disputed answer, there’s a window to move your $REP to the answer you believe in.

[How $REP works](/rep.md)

## Roadmap

The road to Augur Lituus. The research is published and the build is underway.

- 2025: Augur reboots (completed)
- January 2026: Whitepaper (completed)
- August 2026: Moon Fork (completed)
- Now: Implementation (in progress)
- 2027: Testing & audits (up next)
- 2027: Launch (then)

### Augur starts again (completed, 2025)

The Lituus Foundation restarted Augur in March 2025. In May it proposed Generalized Augur: a universal, permissionless oracle for any application. [Read the mission](/about.md).

From the blog:

- [Augur Reboot 2025 Roadmap](/blog/augur-reboot-2025/), 1 April 2025, 2 min read
- [Generalized Augur](/blog/generalized-augur/), 13 May 2025, 2 min read

### The design, published (completed, 29 January 2026)

The whitepaper explains how Augur Lituus works. It also estimates what it would cost to force a false answer, and compares that cost with other oracle designs. [Read the whitepaper ↗](https://github.com/AugurProject/whitepaper/blob/master/Lituus/English/Augur_Lituus_Whitepaper.pdf)

The paper: Augur Lituus Whitepaper, PDF, January 2026, AugurProject/whitepaper on GitHub.

### A fork, run live (completed, Augur v2, 3 August 2026)

Augur v2's fork mechanism completed its first live run on Ethereum mainnet. It split Augur into one universe per answer; REP holders migrated to the one they backed, and Yes won. [Read the Q2 2026 report](/blog/q2-2026-progress-report/)

REP migrated, by universe: Yes universe 6,398,081 REP; No universe 1,786 REP. That is 6.4 million REP in total, about 58.2% of the original 11 million supply. Source: Q2 2026 report, 1 October 2026.

### Building Augur Lituus (in progress, first milestones completed in July 2026)

ChainSafe is building Augur Lituus in the open, and the Foundation checks the code against the whitepaper. Asking, reporting and resolving are built. Disputes and forks are being built now. [Follow the build ↗](https://github.com/AugurProject/Lituus-CS) · [Q2 2026 report](/blog/q2-2026-progress-report/)

Built piece by piece: each piece goes through four steps (1 Plan, 2 Write, 3 Test, 4 Review) and is then added to Augur Lituus.

### Tested and audited (up next, 2027)

An oracle matters most when someone wants it to lie. So before any app relies on Augur Lituus, the code gets tested and audited, and we explain how it works in plain language. [Read the Q2 2026 report](/blog/q2-2026-progress-report/)

Before launch:

- Tested
- Audited
- Explained

### Ready for applications (then, 2027)

Augur Lituus is designed for the prediction markets, insurance apps and DAOs that call on it when a real-world outcome is disputed. [Talk to us](/contact.md)

Apps ask, Augur Lituus answers: prediction markets, insurance and DAOs each send a question to Augur Lituus and get its answer back.

## Keep going

Answers, updates and the people around Augur.

- [FAQ](/faq.md): plain answers on markets, $REP and how questions get settled.
- [Blog](/blog/): progress reports, research and design notes from the team.
- [Community ↗](https://discord.gg/Y3tCZsSmz3): ask questions, share ideas and follow the build on Discord.

## We’d like to talk to you.

Questions, feedback and ideas are all welcome. Send us a message, or join us on Discord and Telegram.

[Talk to us](/contact.md) · [Discord ↗](https://discord.gg/Y3tCZsSmz3) · [Telegram ↗](https://t.me/augurlituus)

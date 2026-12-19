/** The About page's facts (rebuilt 19 November 2026). The story is the revival, one section per year: each
 * year since the restart lists its biggest moments as a date, a headline and one sentence, with no links (owner, 19 November 2026; the sources are the three things to
 * check further down the page). The Moon Fork and the new REP are named as accomplishments and are not
 * explained; the page says nothing about how Augur Lituus resolves a question.
 * Sources. 2025: Reboot roadmap (1 April 2025), Generalized Augur (13 May 2025), Augur's Decade (2 January 2026:
 * the fork crowdsourcer of 200k REP filled in October to December 2025). 2026: whitepaper (29 January), Q2 2026 report
 * (2 July: the Foundation partnered with ChainSafe to build Augur Lituus; the announcement post it embeds dates to 27 April), Q3 2026 report
 * (1 October: first milestones in July; tests from about 40 to more than 300 over the quarter; work now on
 * dispute resolution and forking; 6.4 million REP, about 58.2% of the original 11 million, migrated), fork report
 * (5 August: Kraken, OKX and Bitpanda migrated balances for their customers; since 10 December 2026 it gives the
 * same count as the Q3 report, melo). */
export interface Moment { when: string; title: string; text: string; pool?: boolean; fork?: boolean; audit?: boolean; now?: boolean }
export interface Chapter { year: number; title: string; lead: string; future?: boolean; moments: Moment[] }

export const story: Chapter[] = [
  { year: 2025, title: 'Back in public', lead: 'After years of quiet, Augur restarts in the open.', moments: [
    { when: 'Mar', title: 'The restart', text: 'The Lituus Foundation restarts Augur in public. From here on, it funds and coordinates the work.' },
    { when: 'May', title: 'The proposal', text: 'The Foundation proposes Generalized Augur: a universal, permissionless oracle that any application can use. That idea becomes Augur Lituus.' },
    { when: 'Oct–Dec', title: 'The community calls a fork', text: 'The community raises the 200,000\u00a0REP needed to trigger Augur v2’s first live fork.', pool: true },
  ] },
  { year: 2026, title: 'Words into work', lead: 'The design is published, the build begins and the fork runs live.', moments: [
    { when: 'Jan', title: 'The whitepaper', text: 'The Foundation publishes the design for Augur Lituus, one of the next iterations of Augur’s oracle.' },
    { when: 'Apr', title: 'The build begins', text: 'The Foundation engages ChainSafe, an independent engineering firm, to build Augur Lituus.' },
    { when: 'Jul', title: 'First build milestones', text: 'ChainSafe completes the first milestones, in the open. All of the code is public, and development is in full swing.' },
    { when: 'Aug', title: 'The Moon Fork', text: 'Augur v2’s fork runs live for the first time, start to finish. A new $REP token comes out of it.', fork: true },
    { when: 'Now', title: 'The build continues', text: 'The work continues on two fronts. Augur Lituus is being built right now, in the open. And the Lituus Foundation keeps funding Dark Florist, an independent team building its own oracle and prediction market.', now: true },
  ] },
  /** 2027 is one path of goals in order, not dates (owner, 25 November 2026: audits and launch are the fixed
   * points; the earlier REP, integrators and growth goals read as departments and were dropped). Finishing the
   * build, the Q3 2026 report's current work, is 2026's "Now" step, so 2027 no longer repeats it (melo, 6 December
   * 2026). Testing, audits and launch are
   * the homepage roadmap's (src/components/home/data/roadmap.ts). A step on resolving the first question,
   * which carried the year's picture, was removed at the owner's request (25 November 2026), and its sketch went
   * on 26 November 2026. A picture of the launch step built that day (Augur Lituus dropping into a row of mainnet
   * blocks) was rejected by the owner at once, as was a first set of five drafts. The year's picture is now the
   * test bench, a scene under "Get it audited", the owner's pick from a second set of five (26 November 2026;
   * src/components/about/story-scenes.ts). Explaining it and making the case are the year's non-technical work, as
   * two steps (owner, 25 November 2026): the Q3 2026 report promises a plain-language walkthrough and educational
   * content, and lists the press, podcasts and conferences so far. A step on serving the first apps was cut
   * the same day. The last step is the owner's own ambition for the year, in the owner's words (25 November
   * 2026); no published report states it. */
  { year: 2027, title: 'Going live', lead: 'The last mile. Ship it, prove it, and make sure everyone knows.', future: true, moments: [
    { when: 'Underway', title: 'Explain it', text: 'Explain Augur from the beginning: the problem few people see yet, why it matters, and how Augur Lituus solves it. Stay active on socials, and publish guides and explainers for traders, builders and newcomers.' },
    { when: 'Next', title: 'Get it audited', text: 'Put the smart contracts through testing and independent audits. Nothing launches until they pass.', audit: true },
    { when: 'Next', title: 'Make the case', text: 'Put Augur in the conversation, through press, podcasts and conference talks, and in the room with the partners and integrators who will build on it.' },
    { when: 'Launch', title: 'Deploy it on mainnet', text: 'Deploy Augur Lituus on mainnet. From then on, anyone can ask and get truth onchain, and no one owns the answer.' },
    { when: 'Beyond', title: 'Become the default', text: 'Make Augur Lituus the place onchain apps go for the truth.' },
  ] },
];

/** Each year of the story shows one of its moments as a small picture with a figure (owner, 24 November 2026).
 * 2027's is a scene, not squares, because that year has no number to show yet: the test bench, whose two stations
 * are the step's two checks. It has no figure or line beside it (owner, 26 November 2026).
 * 2025, the fork pool: each square is 1% of the 200,000 REP target. The update of 1 October 2025 put the pool at
 * 38% funded; the post of 14 November 2025 says it raised enough to trigger the fork and was closed. */
export const pool = { start: 38, target: '200,000' } as const;

/** 2026, the Moon Fork's result: each square is 1% of the original REP supply. The share is the REP that migrated
 * from REPv2 to REPv2_Yes_1, as the new token's own `getTotalMigrated()` counter gives it: 6,398,081.41 REP, which
 * is 58.16% of the original 11,000,000 (read on Ethereum mainnet on 26 November 2026, and at block 25,677,103, the
 * fork record's evidence block; the two reads agree, because the window closed on 3 August 2026). It is not the
 * token's `totalSupply()`, which also counts REP minted on top of what migrated: 6,545,760.43 REP at that block
 * (59.5%) and 6,546,759.71 on 26 November 2026. */
export const fork = { share: 58, rep: '6.4 million', supply: '11 million' } as const;

/** Which Augur is which: four rows, each a statement that opens to a sentence or two paragraphs (the owner's pick, 26 November
 * 2026, "C · Rows that open" from three drawn options). The first is the owner's pick from lettered options (26
 * November 2026; "the project" was too generic, since Augur Lituus is a project too), and its two paragraphs are the
 * owner's outline polished at the owner's direction (26 November 2026: the umbrella; Augur Lituus; Dark Florist's
 * forking layer and the prediction market built on it, which the owner chose to name here; the Lituus Foundation as
 * steward; the work public), then a paragraph for builders at the owner's request (integrate Augur Lituus, or build
 * an oracle on the forking layer). The forking layer's repository holds the base layer and a prediction market built on it,
 * and a fork follows a dispute that escalates far enough; the second's line is the owner's words, and its two paragraphs
 * are the owner's own draft, polished (26 November 2026; launch "2027", where the FAQ says the second half of 2027). The third is the owner's
 * pick from lettered options (26 November 2026), in place of "is our breakthrough", since Dark Florist, not Augur,
 * builds it; its two paragraphs are the owner's pick from lettered options, polished (26 November 2026), and rest on the fork
 * layer's repository documentation (it records questions, universes, REP and forks, and never judges which answer
 * is true; a dishonest REP majority cannot stop others from moving REP to the honest child) and on a contributor's
 * note that oracle designs which can handle forking may share the same token. "Every Augur product is built on top of
 * it" is the owner's statement (26 November 2026; also 23 and 25 November: Augur Lituus and the prediction market run
 * on it). The
 * forking layer is still in R&D under a code name, so the page uses this descriptive label and never the code name.
 * "The forking layer" is the owner's name for it (19 December 2026), which matches the repository's name,
 * AugurForkingLayer; it renamed his pick from lettered options (26 November 2026) that had replaced "the base
 * layer". The repository's own text calls it "the forkable oracle base layer".
 * The fourth row is Dark Florist, which had a section of its own until this version. Its prediction market is
 * named once, in the Augur row, as Dark Florist's own and built on the forking layer (owner, 26 November 2026; it had
 * been kept off this section since 23 November). */
export const names = {
  title: 'Which Augur is which.',
  lines: [
    { name: 'Augur', text: 'is the ecosystem.', more: [
      'Think of Augur as the umbrella. Under it sit Augur Lituus, where anyone can ask and get an answer onchain with no middleman in charge, and Dark Florist’s products: the forking layer, and a user-facing prediction market built on top of it.',
      'Anyone can build on Augur with these. Integrate Augur Lituus into an app, or build an oracle of your own on the forking layer: it shares the same $REP token, and the forking layer handles any disagreement that grows large enough to end in a fork.',
      'The Lituus Foundation stewards all of it, funding the teams and coordinating their work. The design, the code and the progress are public.',
    ] },
    { name: 'Augur Lituus', text: 'is the decentralized truth machine.', more: [
      'Augur Lituus is the oracle being built with Augur’s core tenets in mind: decentralized, trustless, permissionless and censorship-resistant. Anyone can ask. Anyone can challenge. There is no middleman, and no one is in charge of the truth.',
      'Every answer is truth backed by $REP: anyone can answer by putting $REP behind it. Augur Lituus is in development now, with mainnet launch planned for 2027.',
    ] },
    { name: 'The forking layer', text: 'is the bedrock.', more: [
      'Building an oracle usually means building a token and a way to settle disputes from scratch. The forking layer takes care of both. Every Augur product is built on top of it, and any other oracle that can handle a fork can join them, sharing the same $REP token and falling back on its forks when an answer is disputed.',
      'It records the questions, holds the $REP and runs the forks, but never picks an answer itself. When a dispute ends in a fork, even a dishonest majority can’t stop the honest side from carrying on.',
    ] },
  ],
  cta: 'Explore products',
} as const;

/** The fourth row: the owner's pick from lettered options (26 November 2026), in place of "is the team building it.".
 * Its two paragraphs are the owner's own angle, polished (26 November 2026: "a second development stream focused on
 * the developing the forking layer + its own user facing platform"). "In the open": the forking layer's repository is public
 * on Dark Florist's GitHub. The row once ended with a link there; the owner had it removed (26 November 2026). */
export const florist = {
  name: 'Dark Florist',
  text: 'is the independent team.',
  more: [
    'Dark Florist is an independent team funded by the Lituus Foundation. It is Augur’s second development stream, running alongside the work on Augur Lituus.',
    'Its focus is the forking layer, and its own user-facing prediction market built on top of it. Both are built in the open.',
  ],
} as const;

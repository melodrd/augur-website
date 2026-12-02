import { rep } from './walkthrough';
import { pages } from './navigation';
import { forkLayer } from './products';

/** The Products page (rebuilt 26 November 2026, owner: a plain explainer, each part answering one question a
 * visitor has; "organized, clean, clear, extremely high on signal noise"; visuals, motion and interaction
 * welcome). The outline and its first copy are the owner's approved draft of that day; the page has been revised
 * at each of the owner's reviews since. On 27 November 2026 the owner asked for it to be redesigned as a story
 * ("the problem, why it is a problem then how we solve it and how it works. Storytelling but with technical
 * aspects as well"), without repeating the homepage or About, and with the copy to be polished afterwards.
 * The angle: the homepage follows a question when everyone is honest; this page follows one when someone tries to
 * buy the answer. One example question, the escrow's, runs through all of it.
 * The page holds two things and marks them apart. It opens with an overview that names both, each in one tile.
 * Then the problem (elsewhere a vote decides, and a vote can be bought). Then Augur Lituus, the oracle: an opening
 * whose query is one wide box; the same question under attack, which the reader plays, round by round, to a fork;
 * and what corrupting it would cost, led by the attacker's loss. Then the fork layer, the foundation, on a band of
 * its own. A closing section of the page's own ends it. Motion throughout (the motion package), including as the
 * page scrolls. The page leaves the tenets to About, and the four steps, the use cases and the roadmap to the
 * homepage.
 * Mechanism facts are the January 2026 whitepaper's proposed rules, as cited in walkthrough.ts, rep.ts and the FAQ
 * sources: anyone may ask for a fee in $REP, the first answer stakes the fee, a challenge stakes twice the stake
 * before it, the losing side forfeits (most of it to the side that was right), and a dispute that reaches the fork
 * threshold forks. The whitepaper fixes no length for the challenge window, so the page gives none. No other
 * oracle is named (owner, 15 November 2026), and no code name (owner, 23 and 27 November 2026). */
export const meta = {
  title: 'Augur Lituus and the fork layer | Augur products',
  description: 'Augur Lituus is the oracle for questions a price feed can’t answer. See how it settles a question, what a lie costs, and the fork layer underneath.',
};

/** The two things on the page (owner, 27 November 2026: tell Augur Lituus and the fork layer apart). The overview
 * names both and links to each; each one's part of the page then begins with a line of its own name and kind. */
export const parts = {
  lituus: { name: 'Augur Lituus', kind: 'The oracle', href: '#augur-lituus' },
  fork: { name: forkLayer.name, kind: 'The foundation', href: '#fork-layer' },
} as const;

/** The hero (owner, 27 November 2026: "One title, one subtext, one animation", alone on the first screen; then,
 * in the next review: "the hero should be abstract, something about aggregative truth. Use motion to create
 * something beautiful. Make Augur Lituus the focus on the copy as well. No need to mention the fork layer", which
 * is shown at the end of the page). So the hero is Augur Lituus's alone: the line that names it, a title about
 * many people's knowledge becoming one answer, and one sentence that says what an oracle is and how this one
 * differs. The picture is abstract: scattered pieces gather into one square. Draft copy; the headline "An oracle,
 * and the foundation it stands on." is retired with the two-product hero. */
export const overview = {
  title: ['Many voices.', 'One answer.'],
  text: 'Augur Lituus is an oracle: it tells apps what happened in the world. Anyone who knows can answer, anyone can challenge, and no one is in charge of the result.',
} as const;

/** The page's one example query. It is invented and labelled as an example. It was a bet on a football final
 * until the owner asked for another (27 November 2026: "soccer is gambling. i want uses cases that benefits
 * societs as whole idk like science stuff or drug discovery"), so it is a drug trial, and the money on it is put
 * on an outcome rather than bet on a game. The homepage's example is a physics result, so this is not that one.
 * Whoever asks is "an app" (owner: "generalize let's not have this focused on prediction markets"). It takes Yes,
 * No or Invalid (owner, 26 November 2026). The problem, "How it works" and the dispute all follow it. */
export const hero = {
  examples: [
    { askedBy: 'An app', question: 'Did the new antibiotic pass its final trial?', description: 'Yes if the published result shows the trial met its main goal.', cutoff: '6 Jun 2027', final: 'Yes', effect: 'The payout goes ahead.' },
  ],
} as const;

/** The problem, told before Augur Lituus answers it (owner, 27 November 2026: "more beginner friendly", "down to
 * earth" for traders and integrators, on the angle "who decides ... controls who gets paid" or "You bet on the
 * right outcome. Why didn't you get paid"). The next review asked for the visitor to feel the loss ("more human
 * and skin in the game"), for what happened to be said plainly ("The market got settled as No", "The wrong side
 * got paid. You on the right answer didn't") in place of "Whoever settles the market" beside a "No" square, and
 * for more weight on the two sentences that explain it. So the picture is the reader's own bet, told as three
 * plain events with their money going to nothing; and the two sentences stand under it, large, one for whoever
 * trades and one for whoever runs the market. The score and the $100 stakes are invented, as the example is. */
export const problem = {
  label: 'The problem',
  // The heading and the line under it are Augus's (1 December 2026). The line sets up the example the slip then
  // tells; it took the place of a line that such markets have been settled wrong more than once.
  title: 'What if a market pays the wrong side?',
  lead: 'You put $100 on Yes in a prediction market about an antibiotic trial. The trial meets its goal. Under the market’s own rules, Yes wins.',
  // The answer to the heading's question, and what it means for each reader (owner, 27 November 2026: "more
  // emphasis" on these two sentences; then, of the two tiles that held them: "improve the ux ui here pls this
  // sucks"). The two sentences are now the section's answer, set large; under them one short line for whoever
  // trades and one for whoever runs the market.
  // The label says where this holds (owner, 27 November 2026: "make it clear ... that this is if you do not run
  // on Augur Lituus! The current approach gives the impression that the person who runs the market that decides
  // the outcome if he uses augur lituus"). Each reader's picture is about the result (owner, of the second: "i
  // like the ... animation but polish it ... make it explcit we talking avbout the result"; of the first: "sucks
  // redesign keep the copy of both"): for whoever trades, what happened beside the result, and they differ; for
  // whoever runs the market, the result as a switch someone can flip.
  // The next review: the block "still doesn't make it clear that this happens if the integrator isn't using Augur
  // Lituus", so its label is now a band in the red of a loss over the whole block; and "'Set by you' isn't
  // necessarily correct, the integrator could be using a centralized tool that says it is decentralized", so the
  // switch says only that someone can flip it.
  // The band, the answer, the rule and the market's line are Augus's (1 December 2026): the band names where
  // resolution can go wrong, and the rule says who picks the winner.
  // The trader's picture moves too now (owner, 27 November 2026: "I'm not happy with the 'If you trade' animation
  // ... something simple but let's polish or create something nicer"). What happened stays Yes. The result turns
  // over from Yes to No, the sign between them from "is" to "is not", and what it means for the reader from "You
  // win" to "You lose". It turns at the moment the switch on the other card is flipped: cause on one card, effect
  // on the other. It turns once, the first time the cards are seen, and stays on No (owner, 29 November 2026:
  // "keep the 'If you trade' ... stuck on 'The result == No', make it the first animation then stuck it on 'No'").
  why: {
    label: 'Where resolution can go wrong',
    answer: 'Who has the final say?',
    rule: 'The market follows its oracle. If one operator controls the answer, that operator picks the winner.',
    readers: [
      { id: 'trade', who: 'If you trade', say: 'You can be right and still lose.', happened: 'What happened', result: 'The result', call: 'You lose', other: 'You win' },
      { id: 'run', who: 'If you run the market', say: 'Your users have to trust whoever resolves the market.', happened: '', result: 'The result', call: 'Someone can flip it', other: '' },
    ],
    marks: ['Yes', 'No'],
  },
  // The reader's own bet, told one event at a time (owner, 27 November 2026: "You put $100 on X happening", "The
  // other puts $100 on Y", "The game ends and X happens, but you still don't get paid", "The possible causes are:
  // whales colluding, someone corruping the answer", "The wrong side got paid! You didn't"; "Maybe show the PnL
  // or something instead of 0"). `causes` gives the possible causes in About's own terms (a company that can be
  // pressured, a committee that can be captured, a few whales who can collude). The score and the stakes are
  // invented, as the example is.
  // The bet as five events (owner, 27 November 2026: "'You bet $100 on Yes' is easier", "Remove the minus signal",
  // "More emphasis" for the possible causes; then: the figure "is too slow", and "the empty space that is saved to
  // show numbers, text later" bothers: "Can't we show them small then later expand?"). So every event is on the
  // slip from the start as one short line, and the one that is happening is opened large; the ones before it
  // close again to their short line. `short` is that line; `text` is what the open event says.
  // The heading's lead tells the bet up to "Yes wins" (owner, 1 December 2026: "setup the graph nicely"), so the
  // slip says that in the lead's own words and turns on "But" where the market resolves against it.
  figure: {
    label: 'Your stake',
    question: hero.examples[0].question,
    beats: [
      { id: 'you', label: 'You', short: '$100 on Yes', text: 'You put $100 on Yes.' },
      { id: 'them', label: 'Them', short: '$100 on No', text: 'The other side put $100 on No.' },
      { id: 'fact', label: 'What happened', short: 'The trial succeeded', text: 'The trial succeeded.' },
      { id: 'call', label: 'Resolution', short: 'Resolved No', text: 'But the market resolved No.' },
      { id: 'paid', label: 'Payout', short: 'You lost $100', text: 'The wrong side got paid.' },
    ],
    // What could be behind a wrong settlement (owner, 27 November 2026: "add more problems next to 'colluding
    // whales' 'operator pressured' and display them nicer"). Possibilities, in About's terms and the Foundation's
    // (21 July 2026: accounts deciding outcomes "tied to bets in the very market they were ruling on"; "ambiguous
    // wording"), not an account of any one case.
    causes: { items: ['Colluding whales', 'A captured committee', 'A pressured operator', 'Voters with a stake', 'A bribed insider', 'A vague rule'], close: 'It only takes one.' },
    stake: { sum: '$100', label: 'at stake' },
    // Why the reader should have been paid (owner, 27 November 2026: "explaining that the trial was a success and
    // why the user should get paid, like it matched description at right date"): the two things the question
    // asked for, each ticked, and what follows from them. The description and the date are the example's own.
    fact: { checks: ['It met its main goal', 'Published before the deadline'], rule: 'Under the market’s own rules, Yes wins.' },
    right: 'You were right.',
    // The payout, in the fewest words (owner: "like 'you lost $100. they won $100' focus on what matters"), under
    // its own sentence, which is the largest thing in it (owner: "more mephasis on 'the wrong side got paid'").
    // `turn` ends the story and turns it toward the rest of the page (owner: "more storytelling! Like 'This could
    // be avoided'"). It promises nothing: the page makes its case further down. The sentence is Augus's (1
    // December 2026), split at its comma so its second half takes the light the old turn's last line had.
    sums: [{ text: 'You lost', sum: '$100' }, { text: 'They won', sum: '$100' }],
    turn: ['To rig the payout,', 'you only have to rig the answer.'],
  },
} as const;

/** How it works, in short steps (owner, 27 November 2026: the section was "showing too much information,
 * elements, text, colors at the same screen and same time", "I want you to focus! Maybe split what you're trying
 * to say in a few short sections?"; "one the most important sections"). It had been one dense figure: four step
 * tiles, a board of three rows, a frame, a disclosure and three ledgers. Now Augur Lituus's claim and one sentence
 * stand alone, and each step is a short part of its own: a number, a word, one sentence and one small picture.
 * The next review asked for more: "The 'How it works.' should show one step at the time! Not everything at the
 * screen." So the steps share one stage, which shows a single step and moves on to the next by itself; the rail
 * of the whole process above it says where the step stands.
 * The steps tell the plain case, where the first answer is right and no one challenges it: ask, answer, the
 * chance to challenge, final. The wrong answer, the doubling and what a loser forfeits belong to the next
 * section, "What if someone lies?". Where the $REP goes is said at the last step: the stake comes back, and the
 * fee rewards whoever answered, the rest burned (whitepaper §4.4.2; no split is given, since the reward grows
 * with time). Stakes follow the whitepaper's own example (§4.5): a 15 REP fee, so a 15 REP first stake, and 30
 * REP for a challenge (§4.1). "No vote": the whitepaper post of 29 January 2026. Draft copy. */
export const how = {
  // The opening of Augur Lituus's part. Its picture has been redone three times at the owner's word (27 November
  // 2026): a question going down and an answer coming up; a market in two parts; then the reader's bet replayed in
  // Green, of which: "I definitely don't appreciate we havint two identical animations! Even if it is to show
  // that our application is great! Figure out a better way". So the bet is not played again. The picture asks the
  // one thing that differs, who settles it, and answers it: the four who could are struck out (the fourth, "A few
  // whales", is the owner's, 27 November 2026, and About's: "a few whales who can collude"), and an open protocol
  // is left. "No company, committee or vote" is the Foundation's own claim (29 January and 21 July 2026). The
  // claim, the lead and "An open protocol" are Augus's (1 December 2026); the claim answers the problem's "Who
  // has the final say?". "Same" is set in italics (owner, 1 December 2026); Sora has no italic, so the browser
  // slants it.
  claim: [{ stress: 'Same', text: ' question.' }, { text: 'No one has the final say.' }],
  idea: 'Your app asks Augur Lituus what happened. Anyone can report or challenge an answer. Every dispute follows the same public rules, and anyone can verify the result.',
  // The picture is three rows, each under its own name, so each answer sits beside its own question (owner, 27
  // November 2026: "'who settles is' super small lol it lookks like 'no one' is the answer to the question
  // asked"): the question, small; who settles it, the row the picture is about; and the result.
  // The next review (27 November 2026): the result "looks amateur and weird", and "The small 'On Augur Lituus'
  // isn't enough" to say whose answer it is. So Augur Lituus has a part of its own, the one Green part of the
  // picture, with its name set on it as the red band names where resolution can go wrong; and the result
  // is drawn, an answer in a Green square as the page draws answers elsewhere, beside one sentence.
  // Then (29 November 2026): the question's row and the result's "look weird and amateur", and a second try,
  // each with a square mark, did no better ("I still don't like ... something clear, clean, better"); nor did
  // a third with no boxes at all ("The floating text is pretty ugly, maybe try to use some elements?"). So each
  // is now one row of cells, as the four struck out under "Elsewhere" are: a tab with the row's name, then what
  // it holds; for the result, the answer in a Green cell and what it means beside it.
  figure: {
    rows: { question: 'The question', who: 'Who settles it?', result: 'The result' },
    question: hero.examples[0].question,
    elsewhere: 'Elsewhere',
    options: ['A company', 'A committee', 'A vote', 'A few whales'],
    here: 'With Augur Lituus',
    answer: 'An open protocol',
    how: ['Anyone can answer', 'Anyone can challenge'],
    result: hero.examples[0].final,
    paid: 'You were right, and you are paid.',
  },
  // The whole process, as one line (owner, 27 November 2026: "We should mention the whole process of the oracle!",
  // and of the dispute: "this is the escalation game, mention it!"). Every question goes ask, answer, challenge,
  // final. The challenge, the escalation game and the fork come between only when they are needed, and each says
  // when (owner, 27 November 2026: "make it clear that the challenge only happens if someone disagrees, the
  // escalation only if challenged, the fork is rare and only happens if the escalation gets to an end"). Each stage links to the
  // part of the page that shows it.
  process: {
    label: 'The whole process',
    stages: [
      { id: 'ask', name: 'Ask', when: '' },
      { id: 'answer', name: 'Answer', when: '' },
      { id: 'challenge', name: 'Challenge', when: 'Only if someone disagrees' },
      { id: 'escalation', name: 'Escalation game', when: 'Only if challenged again' },
      { id: 'fork', name: 'Fork', when: 'Only if no one ever backs down' },
      { id: 'final', name: 'Final', when: '' },
    ],
  },
  title: 'How it works.',
  lead: ['No company, committee or vote decides. Anyone can answer and anyone can challenge, with', ', Augur’s token, behind every answer.'],
  rep: { label: '$REP', href: pages.rep },
  example: { question: hero.examples[0].question, answer: hero.examples[0].final, other: 'No' },
  fee: rep.fee,
  // The six stages, each a step on the stage. The stage turns through all of them, in order, and goes on turning
  // when the reader picks one (owner, 27 November 2026: "should keep looping, even if the user clicks one
  // section"); picking one never moves the page (owner: "Do not move the page down").
  // One example runs through them (owner: use names, "Bob" and "Alice", and "Another answer" should be "No"):
  // Alice answers Yes, which is true; Bob challenges with No and twice as much; Alice backs Yes again with twice
  // that; no one challenges again, so Yes is final, and Alice, who backed what was true, is paid (owner:
  // "'Whoever answered' should be the one who backed the truthful outcome").
  // `text` is the rule; `more` says what is happening in the picture beside it (owner, 27 November 2026: "it would
  // be helpful if we had an explanation on what is happening in each step! like 'someone backs the outcome they
  // think it is the truthful one with $REP. They lose if wrong' instead of just animation. It should complement"
  // the rule). The fork says, in words and with a mark, that it is extremely rare and may never happen (owner:
  // "put some emphasis that the fork is extremely rare and it might not ever happen").
  steps: [
    { id: 'ask', title: 'Ask', text: 'An app asks a question and pays a fee.', more: 'An app asks whether the antibiotic passed its trial, and pays a fee of 15 $REP. The fee rewards whoever gives the answer that stands.' },
    { id: 'answer', title: 'Answer', text: 'Anyone can answer, by putting $REP behind it.', more: 'Alice backs Yes, the outcome she believes is true, with 15 $REP. If she is wrong, she loses it. If no one disagrees, Yes is final.' },
    { id: 'challenge', title: 'Challenge', text: 'If someone disagrees, they can challenge, with twice as much.', more: 'Bob disagrees. He backs No with 30 $REP, and now No is the answer that stands.' },
    { id: 'escalation', title: 'Escalation game', text: 'If the challenge is challenged in turn, each new one takes twice the stake before it.', more: 'Alice backs Yes again, with 60 $REP. Whoever is wrong at the end loses everything they put in.' },
    { id: 'fork', title: 'Fork', text: 'If no one ever backs down, $REP splits into a copy for each answer, and holders move to the one that is true.', more: 'The last resort, reached only when the escalation game runs to its very end. It is extremely rare, and may never happen.' },
    { id: 'final', title: 'Final', text: 'When no one challenges any more, the answer is final.', more: 'Bob does not challenge again, so Yes is final. The app gets its answer. Alice gets her stakes back, most of Bob’s, and a reward.' },
  ],
  rare: 'Extremely rare',
  // The pictures (owner, 27 November 2026: "Show the money going around, show the fee, the stuff the $REP
  // represent them. Avoid the use of too much text!"; then: "The squares should be either white, gray or green").
  // One scene for every step: the app on the left, Augur Lituus in the middle, Alice and Bob on the right, and
  // $REP as squares that travel between them. One square is 15 $REP: white for the fee, grey for a stake, Green
  // for what is won. In Augur Lituus the answers stand as a ladder, each rung twice the last, and an answer that
  // has been challenged fades (owner: "display a ladder ... or show the previous answers being faded"). At the
  // end the answer goes out to the app; Alice has her stakes back, most of Bob's (80% of a losing stake goes to
  // the side that was right, whitepaper §4.3.1) and a reward out of the fee; the rest of the fee is burned
  // (§4.4.2). In the fork, holders move to the copy that is true (owner: "show the fork rep migrating to truthful
  // universe"); one stays behind, as in the fork layer's own figure.
  // The scene's words. $REP is drawn as Green squares, one for 15 $REP, and the scene says so (owner, 27 November
  // 2026: "alice and bob are taking squares...out of nothing? show their squares and make it clear that it is
  // $REP i'd like green squares to represent rep"). Alice and Bob each hold some from the start; what they stake
  // leaves what they hold. The fee is a mark on Augur Lituus, not a row among the answers (owner: "The 'fee' ...
  // shouldn't occupy the space like it is an outcome option"), and the answer that stands now has a Green border
  // (owner: "a green border or highlight in the escalation game current answer").
  // $REP that is put in travels on a Paper plate with its amount, slowly, two seconds into its step, and what
  // has left a wallet stays there as an open square (owner, 29 November 2026: "It isn't very clear when Alice,
  // Bob or The app puts $REP in the question. We barely can see it moving"). StepScene.astro has the timing.
  scene: {
    app: 'The app',
    oracle: 'Augur Lituus',
    alice: 'Alice',
    bob: 'Bob',
    fee: 'Fee',
    burned: 'Fee: the rest is burned',
    stands: 'Stands',
    final: 'Final',
    lost: 'Lost',
    back: 'Stakes back',
    won: 'Most of Bob’s',
    reward: 'Reward',
    // The legend draws its square (owner, 27 November 2026: "the 'One green square' should be actually the drawing
    // of the square"); `keySaid` is what a screen reader hears in its place.
    key: '= 15 $REP',
    keySaid: 'One green square',
    feeSum: '15 $REP',
    holds: { alice: 8, bob: 4 },
    fork: { all: 'All $REP', copies: ['Yes', 'No', 'Invalid'], moved: 7, stayed: 1 },
  },
} as const;

/** What if someone lies: the question a newcomer asks next (owner, 27 November 2026: the first telling, "Now try to
 * buy this answer.", assumed the reader knew what is wrong with today's resolution and how this one works; and no
 * figure may depend on a click). So it comes after "How it works", asks the plain question, and plays by itself:
 * the same example, with someone backing No against the result. Each round someone else backs Yes with twice as
 * much (a challenge stakes twice the stake before it, §4.1), every bar is drawn to one scale, and after six rounds no one backs No again: Yes is final and what was behind No is lost, most of it to the Yes
 * side and the rest burned (§4.3.1). It plays again and again while it is in view (owner, 27 November 2026: "a
 * great example why all animations should be in a loop"). One sentence then points to the fork layer, for a dispute where no one backs down (§4.2).
 * House rule (homepage.ts): nothing may suggest that money buys the answer. Here the larger stake never wins
 * anything: the answer that stands is the one no one will challenge. Draft copy. */
export const dispute = {
  title: 'What if someone lies?',
  // The heading stands alone (owner, 29 November 2026: "Remove the tiny '4 The escalation game' since it doesn't
  // make sense since we do not have the other numbers! Keep only the 'What if someone lies?' and something about
  // incentives truth people have in the copy"). So the lead names the escalation game (owner, 27 November 2026:
  // "this is the escalation game, mention it!") and says why people tell the truth in it: whoever backed the
  // answer that stands takes most of what was staked against it (80% of a losing stake, whitepaper §4.3.1), and
  // a lie costs twice as much each round (§4.1).
  // When it ends (owner, 27 November 2026: it "doesn't really explain when it ends. It looks like the amount of
  // rounds the way it is!"). There is no set number of rounds: it ends when a round finds no one to pay for it.
  // So the lead says so; no round is counted "of" a total; rounds that have not come are drawn open, as the
  // stages that happen "only if" are; and after the last stake the figure asks for the next one, twice as much
  // again, and no one puts it in. Draft.
  lead: 'Then the escalation game begins. Anyone can challenge, with twice the $REP, and whoever backs the truth takes most of what was staked on the lie. So the truth pays, a lie costs double every round, and it ends when no one challenges again.',
  // The example, as a card of its own (owner, 29 November 2026: "Improve the 'Example' tiny section"): the
  // question, and under it the two answers the figure is about, each drawn as the page draws answers, the true
  // one in Green and the false one in the red of a loss, with what it is. These are the colours of the two
  // sides in the chart beside it. Draft.
  example: {
    label: 'Example',
    question: how.example.question,
    answers: [
      { side: 'truth', answer: how.example.answer, label: 'What happened', text: 'The trial met its main goal.' },
      { side: 'wrong', answer: how.example.other, label: 'The lie', text: 'Someone backs it anyway.' },
    ],
  },
  stakes: Array.from({ length: 6 }, (_, round) => rep.bond * 2 ** round),
  totals: { wrong: 'Behind No', truth: 'Behind Yes', lost: 'Lost', final: 'Final' },
  next: rep.bond * 2 ** 6,
  round: 'Round {n}',
  end: 'The end',
  none: 'No one',
  twice: '2×',
  notes: {
    wrong: 'Someone backs No, the wrong answer, with {stake} $REP.',
    truth: 'Someone else backs Yes. It takes twice as much: {stake} $REP.',
    again: 'To keep No standing takes twice as much again: {stake} $REP.',
    ask: 'Now No needs {stake} $REP. Will anyone put it in?',
    final: 'No one puts {stake} $REP behind No, so the game ends. Yes is final, and the {lost} $REP behind No is lost.',
  },
  fork: { before: 'And if no one ever backs down? Then it goes to', label: 'the fork layer', href: parts.fork.href, after: '.' },
} as const;

/** The cost to corrupt. 134% is the whitepaper's estimate of the cost of forcing a false outcome, as a share of
 * $REP's fully diluted valuation, under its most likely inputs (§3, §6.4, §7.0.1); the cost moves with $REP's
 * value (§4.4.4), which is what the slider shows (owner, 26 November 2026: interactive, between $10M and $1B). The
 * slider's values are the reader's own what-ifs on a logarithmic scale and say nothing about $REP's price. The
 * example sets the most an attacker could win at a tenth of $REP's value, as an illustration: an attack is
 * rational only when more than its cost depends on the outcome (§4.6). The attacker's loss is the figure that
 * matters, so it leads, in a soft red (owner, 27 November 2026: "a more soft tone of red", "make it clear the info
 * that matters"); what the attack costs and the most it could win are the two small figures it comes from. The
 * section does not mention or link the whitepaper (owner, 27 November 2026; a plain "Read the whitepaper" link
 * stood under the lead for two days and was removed at the owner's word on 29 November 2026), so the figure
 * stands here without the qualifier the FAQ's approved answer gives it ("under its stated assumptions"). The lead's second sentence
 * came from the comparison section when the redesign retired it: the Foundation's own summary of the estimate
 * (Augur blog, 21 July 2026: "buying up and destroying more than half the token supply"). */
export const cost = {
  // The title (owner, 27 November 2026: "What it costs to corrupt." "gives the impression that corruption is a
  // good thing"; more "How do we make the lie expensive"). Draft.
  title: 'A lie costs more than it can win.',
  lead: 'Forcing a false answer means buying more than half of all $REP, and losing it. That costs more than all the $REP in existence is worth.',
  share: 134,
  prize: 10,
  // The measure is named as the whitepaper names it, FDV, the fully diluted value (owner, 29 November 2026: "is
  // this the right wording? Shouldn't it be FDV? maybe explain what fdv is under a '?' button"). The page said
  // "market cap" from 27 November, on the owner's word; for $REP the two are the same sum, since all of it is in
  // circulation (public/api/supply/meta.json). What FDV means is said behind a "?" beside the label. Draft.
  slider: { label: 'If $REP’s FDV were', from: 10_000_000, to: 1_000_000_000, start: 100_000_000, steps: 40, ticks: ['$10M', '$100M', '$1B'] },
  fdv: { ask: 'What is FDV?', text: 'FDV is short for fully diluted value: what all the $REP in existence is worth at its current price.' },
  loss: 'The attacker loses',
  sums: [
    { kind: 'cost', label: 'Forcing a false answer costs' },
    { kind: 'prize', label: 'The most it could win back' },
  ],
  bar: { back: 'Won back', lost: 'Lost', all: 'FDV' },
  note: 'In this example, a tenth of that value is riding on the answers.',
} as const;

/** What $REP is for, said once and plainly, with the way on to its own page (owner, 27 November 2026: "emphasize
 * the role of REP somewhere and possible redirect users to the REP pages that talks in details. By role of REP I
 * mean users can earn by backing truth and REP protects the oracle. Simple!"; then, of the part proposed: "Yes,
 * built it"). It stands after the cost section, where the reader has just seen both things happen: in "How it
 * works" Alice is paid for backing the answer that stood, and in the cost section a lie has to buy $REP and lose
 * it. So this part only names the two jobs, each with one sentence and one small picture, and sends the reader
 * on. It also ends Augur Lituus's story on people rather than on an attacker, and leads into the fork layer,
 * whose heading is about $REP.
 * Facts, as rep.ts has them from the whitepaper: every answer has $REP staked behind it; whoever backs an answer
 * that is overturned loses the whole stake (§4.3.1); whoever backed the answer that stands gets the stake back
 * with a reward, most of the losing stakes or a share of the fee (§4.3.1, §4.4.3). The $REP page promises no
 * rate or yield and says holding never requires taking part (AGENTS.md: "Do not imply that holding REP requires
 * reporting or challenging"), so this part says "can", ties being paid to the answer standing, and says so in
 * its last line. Draft copy. */
export const token = {
  title: '$REP does two jobs.',
  lead: '$REP is Augur’s token. Every answer on Augur Lituus has $REP staked behind it.',
  // Each job's picture names its case and shows one number (owner, 29 November 2026: "new animations, please.
  // keep it simple. the current ones doesn't make sense at all"). The numbers are one event in the whitepaper's
  // own example (§4.5, §4.3.1; walkthrough.ts): a 15 $REP stake behind a lie is lost, and 80% of it, 12 $REP,
  // goes to the side that was right. The $REP page's two roles show the same two amounts. "A lie" and "The
  // truth" are draft.
  jobs: [
    { id: 'protect', title: 'It protects the oracle.', text: 'A lie has to be backed with $REP. When it falls, that $REP is lost.', name: 'A lie', sum: -rep.bond },
    { id: 'pay', title: 'It pays whoever backs the truth.', text: 'Anyone with $REP can back an answer. If it stands, they get it back with a reward.', name: 'The truth', sum: rep.share },
  ],
  unit: '$REP',
  action: { label: 'How $REP works', href: pages.rep },
  note: 'Holding $REP never requires you to take part.',
} as const;

/** The fork layer: the page's second thing, a first look and no more (owner, 27 November 2026: the page will also
 * explain it; tell it apart from Augur Lituus; "we obviously can't say much about it yet but let's give a tease",
 * what it is, what it does, why, how other oracles can use it; hint at how foundational it is; never by its code
 * name). The owner's own view of it: "a bring-your-own-oracle immutable truth primitive" that "allows multiple
 * oracle designs to share the same token as long as they can handle forking".
 * Sources: the site's catalogue entry (products.ts: "A forkable oracle ledger. It records questions, universes,
 * REP and forks, and never judges which answer is true." "Different oracle designs can share the same REP, as
 * long as they handle forking."), which still needs maintainer review, and the public repository's README (it
 * registers questions and their outcomes, tracks universes and REP, forks a universe around a question into one
 * child universe for each outcome, and REP is migrated into them). "Every $REP holder moves to the one they
 * believe" follows the FAQ's approved answer (an outcome is set "by where $REP holders migrate"). That Augur
 * Lituus stands on it is the heading the owner accepted on 26 November 2026. The page says "copy" where the
 * design says "universe". Nothing is said about its status, its builder or a date. */
export const fork = {
  // First section: what a fork is, for a reader who has never seen one (owner, 27 November 2026: "let's have at
  // least two sections" for the fork layer, "explains why it is a breaktru, great thing, helps the space, how it
  // could be used"). The three points: it never judges (catalogue entry); holders choose by where they move (the
  // FAQ's approved answer); and "even a dishonest majority can't stop the honest side from carrying on" (About, on
  // feat/new-about-page). In the picture most holders move to Yes and one stays with No (rep.ts: "most REP moves
  // to the YES universe and a little to NO"); a fork makes a copy for each answer, Invalid included.
  title: 'If no one backs down, $REP itself splits.',
  // A fork is rare, and the page says so first (owner, 27 November 2026: "make it clear that forks are extremely
  // rare and it won't happen frequently"). "The last resort": rep.ts and the whitepaper (§4.2). Why it is rare:
  // a dispute forks only when the next stake would pass the fork threshold, a share of all REP (§4.2.1). The
  // first live run of Augur's fork was the Moon Fork of 2026 (the homepage's roadmap; About).
  lead: 'That is a fork: the last resort, and built to be rare. The fork layer makes a copy of $REP for each answer, and every holder moves to the copy they believe.',
  tag: 'Stage 5 · The last resort',
  split: {
    all: 'All $REP',
    holders: 12,
    sides: [
      { side: 'truth', name: 'Yes', text: 'Everyone else moves here.', holders: 11 },
      { side: 'wrong', name: 'No', text: 'Left alone. Worth nothing.', holders: 1 },
      { side: 'other', name: 'Invalid', text: '', holders: 0 },
    ],
  },
  points: [
    { label: 'Rare by design', text: 'A dispute only forks once its stake has doubled all the way to a set share of all $REP. Augur v2’s fork ran live for the first time in 2026.' },
    { label: 'No one judges', text: 'The fork layer holds $REP and records questions. It never picks an answer.' },
    { label: 'Every holder chooses', text: 'Each moves their $REP to the copy they believe is true.' },
  ],
  // Second section: why it matters to anyone building an oracle. Its lead is About's own sentence ("Building an
  // oracle usually means building a token and a way to settle disputes from scratch. The fork layer takes care of
  // both."). "Bring your own oracle." is the heading the owner accepted on 27 November 2026.
  build: {
    title: 'Bring your own oracle.',
    lead: 'Building an oracle usually means building a token and a way to end disputes from scratch. The fork layer takes care of both.',
    points: [
      { label: 'You bring', text: 'Your own rules for asking, answering and challenging.' },
      { label: 'You get', text: '$REP, shared with every oracle on it, and the fork as the last resort.' },
      { label: 'Who can build', text: 'Any oracle design that can handle a fork.' },
    ],
    figure: { base: 'The fork layer', token: '$REP', oracles: ['Augur Lituus', 'Another oracle', 'Yours'], shared: 'One token, shared' },
  },
  soon: 'More on the fork layer soon.',
} as const;

/** The page's own closing, in place of the footer's contact call (owner, 27 November 2026: like the page's other
 * sections, "simple yet useful"). It says where Augur Lituus stands (About: "in development now, with mainnet
 * launch planned for 2027"), which the page said nowhere, and gives the three ways on. */
export const closing = {
  title: 'Talk to the Augur team.',
  text: 'Augur Lituus is in development, with mainnet planned for 2027. Building something that needs an answer? Tell us about it.',
  action: { label: 'Talk to us', href: pages.contact },
  links: [{ label: 'Read the FAQ', href: pages.faq }, { label: 'How $REP works', href: pages.rep }],
} as const;

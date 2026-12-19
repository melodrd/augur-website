import { rep } from './walkthrough';
import { pages } from './navigation';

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
 * and what corrupting it would cost, led by the attacker's loss. Then the forking layer, the foundation, on a band of
 * its own. A closing section of the page's own ends it. Motion throughout (the motion package), including as the
 * page scrolls. The page leaves the tenets to About, and the four steps, the use cases and the roadmap to the
 * homepage.
 * Augus's review of 3 December 2026 took out the dispute that played by itself, the cost to corrupt, "$REP does two
 * jobs." and "Bring your own oracle.", ended "How it works" on Final and then the fork, and led it into the fork
 * layer's section, which now asks what happens when most $REP backs the wrong answer.
 * Mechanism facts are the January 2026 whitepaper's proposed rules, as cited in walkthrough.ts, rep.ts and the FAQ
 * sources: anyone may ask for a fee in $REP, the first answer stakes the fee, a challenge stakes twice the stake
 * before it, the losing side forfeits (most of it to the side that was right), and a dispute that reaches the fork
 * threshold forks. The whitepaper fixes no length for the challenge window, so the page gives none. No other
 * oracle is named (owner, 15 November 2026), and no code name (owner, 23 and 27 November 2026). */
export const meta = {
  title: 'Augur Lituus and the forking layer | Augur products',
  description: 'Augur Lituus is the oracle for questions a price feed can’t answer. See how it settles a question, and the forking layer underneath.',
};

/** The hero (owner, 27 November 2026: "One title, one subtext, one animation", alone on the first screen; then,
 * in the next review: "the hero should be abstract, something about aggregative truth. Use motion to create
 * something beautiful. Make Augur Lituus the focus on the copy as well. No need to mention the forking layer", which
 * is shown at the end of the page). So the hero is Augur Lituus's alone: a title about
 * many people's knowledge becoming one answer, and one sentence that says what an oracle is and how this one
 * differs. The picture is abstract: scattered pieces gather into one square. Draft copy; the headline "An oracle,
 * and the foundation it stands on." is retired with the two-product hero. */
export const overview = {
  title: ['Many voices.', 'One answer.'],
  // Augus (3 December 2026): two sentences, and "Anyone can answer", which the protocol allows, for "Anyone who knows
  // can answer".
  text: 'Augur Lituus is an oracle. It tells apps what happened in the world. Anyone can answer, anyone can challenge, and no one is in charge of the result.',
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
  // The heading and the line under it are Augus's (1 December 2026). The line sets up the example the figure
  // beside it then tells; it took the place of a line that such markets have been settled wrong more than once.
  // Its last sentence is the owner's (6 December 2026: "Yes should win yet the No side wins the payout"), so the
  // line tells the whole example and the section reads without the figure; it ended "Yes wins.", which only the
  // figure turned round, nine seconds in.
  title: 'What if a market pays the wrong side?',
  lead: 'You put $100 on Yes in a prediction market about an antibiotic trial. The trial meets its goal. Under the market’s own rules, Yes should win, yet the No side wins the payout.',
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
  // Since 4 December 2026 each picture is two rows, a name and its value: for whoever trades, what happened and
  // the result; for whoever runs the market, the result and who can flip it. The names took the place of the
  // signs for "is" and "is not", which were true of any Yes and any No.
  // Later that day the two cards gave way to one row of three tiles (owner: the block "is occupying too much
  // space. Figure out how to represent this with less space and cleanly ... specifically the 'If you trade' and
  // 'If you run the market'. Less text, please."). One picture is left, the switch, under "Someone can flip it",
  // and each reader has a name and one sentence. Taken out: the trader's picture and its words ("What happened",
  // "The result", "You win", "You lose"), which the figure over the block already plays.
  // On 5 December 2026 the switch went too. Of five layouts of the block in its own words, the owner asked for
  // them to say a little at a time ("Not showing too much text at once! ... You don't have to show all at once.
  // Figure out the right elements"), turned down a round that staged them by hollowing them out ("they suck
  // bad"), and took the pictures, with each piece coming in on its own and staying ("A add in the website pls").
  // So each cause is a tile with its own picture, and the band is a label. The words are the same; the rule is
  // kept as its two sentences. Taken out: the switch's "Yes" and "No". The same day the owner found the block
  // "extremely tall" and asked for "the options (from Someone can flip it) in a loop and the rest static", so the
  // six tiles are one tile showing one cause at a time, and the question is the heading with the rule under it.
  // Then "it all looks floating text ... I'd like a bit more structure" and "Maybe a thin red band?": the question,
  // the rule and each reader stand in tiles beside the causes' tile, under a thin band with the label.
  // Later that day: "Can we have it saying 'Who has the final say' then 'The market follows its oracle.' then 'If
  // one operator controls the answer, that operator picks the winner.' ... i don't like the amount of text we
  // showin", and "review it and see if we got change anything else too". So the question stands as the tile's
  // heading and the rule's two sentences take turns under it, on the causes' clock; and the readers' tiles went,
  // since the phone over the block already shows the trader right and still losing, and the rule says what
  // whoever runs the market has to trust. Taken out: "If you trade", "You can be right and still lose.", "If you
  // run the market" and "Your users have to trust whoever resolves the market."
  why: {
    label: 'Where resolution can go wrong',
    answer: 'Who has the final say?',
    rule: ['The market follows its oracle.', 'If one operator controls the answer, that operator picks the winner.'],
    flip: 'Someone can flip it',
    // What could be behind a wrong resolution (owner, 27 November 2026: "add more problems next to 'colluding
    // whales' 'operator pressured' and display them nicer"). Possibilities, in About's terms and the Foundation's
    // (21 July 2026: accounts deciding outcomes "tied to bets in the very market they were ruling on"; "ambiguous
    // wording"), not an account of any one case. They were six tiles in the slip's Resolution event, then the hand
    // on the switch. Since 5 December 2026 each has a picture drawn in squares, named by `picture` (Problem.astro
    // draws them), and one tile shows them one at a time.
    causes: {
      items: [
        { name: 'A few large holders working together', picture: 'whales' },
        { name: 'A captured committee', picture: 'committee' },
        { name: 'A pressured operator', picture: 'operator' },
        { name: 'Voters with a stake', picture: 'voters' },
        { name: 'A bribed insider', picture: 'insider' },
        { name: 'A vague rule', picture: 'rule' },
      ],
      close: 'It only takes one.',
    },
  },
  // The reader's own bet (owner, 27 November 2026: "You put $100 on X happening", "The other puts $100 on Y", "The
  // game ends and X happens, but you still don't get paid", "The wrong side got paid! You didn't"; "Maybe show
  // the PnL or something instead of 0"). The trial's outcome and the stakes are invented, as the example is.
  // It was told as five events, one open at a time. Since 4 December 2026 it is one sheet with every row open
  // (owner, of the review that proposed it: "Do it. Make it polished, great, organized, clean."; Augus's mock of 3
  // December is this sheet without its motion). So each row has one wording, not a short one and a long one,
  // and "$100 at stake" is said by the pot in the payout's row. The possible causes of a wrong resolution moved
  // to the readers' cards under the band that is about them (`why.causes`).
  // The sheet lasted an afternoon (owner, 4 December 2026: it "is showing so much info at the same time that is
  // crazy. I want CLEAN!"). Then the slip was the question, the two bets and one sentence at a time. Taken out of
  // it: the two ticks ("It met its main goal", "Published before the deadline") and "Under the market’s own
  // rules, Yes wins.", which the section's lead says beside it; the pot; and "You lost $100." and "They won
  // $100.", which each bet now says as its result.
  // That evening the owner narrowed the work to this figure alone ("less text", "a more signal animation instead
  // of noise", "avoid having the user to wait too much to see the whole animation loop"). Of four sketches he
  // took a score of two rows ("You · Right · −$100", "Other trader · Wrong · +$100") and asked for it "but like
  // having some copy" and "showing the steps ... like the oracle reported no the trial succeed". Of four takes on
  // that he passed the one that says one sentence at a time over the score ("A lgtm"). So the figure is a tile
  // that says what happened, then the resolution, then the closing line, and two rows that fill as it speaks.
  // Taken out: the label "Example · A prediction market", the question and the two bets ("$100 on Yes", "$100
  // on No"), which the lead beside the figure says; "You were right.", which the row says in one word; and
  // "Payout: The wrong side got paid.", which the two amounts show. New: "Right" and "Wrong".
  // Later that night the owner asked for five new animations for this place ("clean not too much text signal not
  // noise"), loved all five, had the closing line made the focus of each ("somewhere that is the focus") and took
  // the phone: "Add the part where the bet was made successfuly that the trial would succeed the add the news of
  // trial suceeed then it settling wrong and he losing money", with a wallpaper; then "the phone doesn't need to be
  // REAL ... gotta match the website theme", and the time and date are the visitor's own. So the figure is the
  // reader's lock screen: three notifications in turn, then the closing line over it. Taken out with the score:
  // "You", "Right", "Wrong", "Other trader", "+$100", "What happened" and "Resolution". New: "Market", "News",
  // "Bet placed: $100 on Yes.", and the notifications' ages.
  // The owner's next look added the market's invitation as the first notification ("add like 'new market on trial
  // succeeding. bet on it' angle"); its words are his. New: "New market: Will the trial succeed? Bet on it." and
  // "3w ago".
  figure: {
    // The notifications, oldest first: the new market, the bet, the news, the resolution with the reader's loss.
    // It is the oracle that reports No (Augus, 3 December 2026), as the rule under the figure says ("The market
    // follows its oracle").
    // Each has its own moment, `before` minutes before the visitor's own time (owner: "do we just ignore the
    // time? like the time between the market popping up and he losing money ... the time of the notifications"):
    // the new market three weeks ago, the bet six minutes after it (the reader bets at once, where it was a week
    // later before), the news the day before, the resolution now. The lock screen shows the newest one's moment,
    // and every age is counted from it. `ago` is each one's age once all four are on the screen, which is what
    // the picture shows without the script.
    // Each one's bold top line, `title`, says what it is about, as a betting app's does (owner: "'bet placed: X on
    // Y' is weird bc it doesn't say the market"; of the option that names the market there: "lgtm"). It was the
    // app's name, "Market" or "News". So the market's question tops the bet and the result, the invitation is
    // topped "New market", and the news names the antibiotic trial, as the section's lead does. Taken out:
    // "Market" and "New market: " in the message.
    notes: [
      // "Bet on it." is kept whole (no-break spaces), so it breaks after the question and never inside itself.
      { id: 'open', title: 'New market', icon: 'market', text: 'Will the trial succeed? Bet\u00a0on\u00a0it.', before: 21 * 1440 + 49, ago: '3w ago' },
      { id: 'bet', title: 'Will the trial succeed?', icon: 'market', text: 'Bet placed: $100 on Yes.', before: 21 * 1440 + 43, ago: '3w ago' },
      { id: 'news', title: 'News', icon: 'news', text: 'The antibiotic trial succeeded.', before: 1440 + 251, ago: '1d ago' },
      // The loss is said as a sentence (owner, of "−$100" on a line of its own: "The random '-100' is pretty
      // weird can u put it better?"). "You lost $100." is the slip's own words of 4 December 2026.
      { id: 'call', title: 'Will the trial succeed?', icon: 'market', text: 'The oracle reported No.', loss: 'You lost $100.', before: 0, ago: 'now' },
    ],
    // `turn` ends the story and turns it toward the rest of the page (owner: "more storytelling! Like 'This could
    // be avoided'"). It promises nothing: the page makes its case further down. The sentence is Augus's (1
    // December 2026), split at its comma so its second half takes the light.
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
 * chance to challenge, final. Since Augus's review (3 December 2026) there is no section after it on the wrong
 * answer and the doubling, which the dispute and escalation steps show themselves. Where the $REP goes is said at the last step: the stake comes back, and the
 * fee rewards whoever answered, the rest burned (whitepaper §4.4.2; no split is given, since the reward grows
 * with time). Stakes follow the whitepaper's own example (§4.5): a 15 REP fee, so a 15 REP first stake, and 30
 * REP for a challenge (§4.1). "No vote": the whitepaper post of 29 January 2026. Draft copy. */
export const how = {
  // The opening of Augur Lituus's part. Its picture has been redone three times at the owner's word (27 November
  // 2026): a question going down and an answer coming up; a market in two parts; then the reader's bet replayed in
  // Green, of which: "I definitely don't appreciate we havint two identical animations! Even if it is to show
  // that our application is great! Figure out a better way". So the bet is not played again. The picture shows
  // the one thing that differs, who settles it. The claim and the lead are Augus's (1 December 2026); the claim
  // answers the problem's "Who has the final say?". It opened with a quieter first line, "Same question.", until the
  // owner cut it (5 December 2026: "i guess it works better just 'No one has the final say'").
  // On 7 December 2026 the owner asked for the claim to say whose it is: "shouldn't we mention that 'With Augur
  // Lituus' or something that makes it clear that we're talking about Augur Lituus?". Of five ways drawn in an
  // artifact he took B, a quieter first line that the claim finishes ("i like b"), and asked for the name not to be
  // said twice, as the picture beside it also opened "In Augur Lituus," ("it looks repeated"), and for motion. So
  // the name is said here only, and the heading is one sentence over two sizes: "With Augur Lituus," in the
  // picture's lead size, "no one has the final say." at full size, its period a Green square like the picture's.
  // Its motion answers the problem's question: the heading first reads "Who has the final say?", then "Who" rolls
  // to "no one" and the question mark to the Green square, and the name comes in above ("lgtm", the same day).
  claim: {
    said: 'With Augur Lituus, no one has the final say.',
    lead: { before: 'With ', name: 'Augur Lituus', after: ',' },
    // Its two lines. The heading starts as the problem's question ("Who", "?") and rolls to the claim.
    asked: 'Who',
    who: 'no one',
    first: 'has',
    second: 'the final say',
  },
  idea: 'Your app asks Augur Lituus what happened. Anyone can report or challenge an answer. Every dispute follows the same public rules, and anyone can verify the result.',
  // The picture has been through rows (27 to 29 November 2026: "'who settles is' super small lol it lookks like
  // 'no one' is the answer to the question asked"; the result "looks amateur and weird"; "The floating text is
  // pretty ugly, maybe try to use some elements?") and a seat, one square that four names took in turn (4 December
  // 2026: "A white square representing the 'company' 'commitee' etc? This sucks! I see too much text ... let's not
  // try to present too much text!"). Now it is a crowd, and its words are the question, one line at a time, and
  // the answer. What anyone can do is the earlier picture's; "Final answer" is Augus's name for the result (3
  // December 2026). Taken out with the seat: "Who resolves it?", "Elsewhere" and its four names ("A company", "A
  // committee", "A vote", "A few whales"), "With Augur Lituus", "An open protocol", and "You were right, and you are
  // paid.".
  // The crowd gave way on 5 December 2026. Of three rounds of four figures (the first "too clean and doesn't present
  // enough useful information", the second "Too much text in all of them"), the owner took the third round's A,
  // large words that roll one verb at a time over the question, and asked for it to say that Augur Lituus is open
  // to anyone and for the question's card to be polished. So the words open on "Augur Lituus is open." and go
  // through what anyone can do, each verb done in the card under it, to "No one can veto it." (no centralized
  // vetoes or backstops: whitepaper §2). Each line is who, then what, and the who rolls only when it changes.
  // Of the build: "lgtm add the period being a green squares in the 'veto it.' blabla more focus on 'Augur Lituus'
  // please idk maybe keep it static there?", then, of a still line over the rolling ones: "i meant like 'in Augur
  // Lituus [changing stuff] or 'With Augur Lituus' or idk figure out how to display this better". So the name is
  // part of the sentence that rolls, and stands still in it: "In Augur Lituus, anyone can ask.", the name in Paper.
  // "Augur Lituus is open." went with the still line; "anyone can" says it. Every period in these words is a
  // Green square.
  // The answer took four more rounds that day. In the tile's upper right, beside the verb, it was "this weird
  // square", and then, above the question, "a clear mistake. Eyes are going to the 'Yes' or 'No' first. The
  // Yes/No looks like a part of the Augur Lituus thing, not a reply of the question." So it sits after the question,
  // in the question's card, and of four kinds of answer ("figure out something that makes it clear that it is the
  // answer of that question") the owner took a form's field: named Answer, empty until someone answers, its name
  // turning to Final answer once no one can veto it.
  // Since 7 December 2026 the name is said once, in the claim beside the picture ("With Augur Lituus" and "In Augur
  // Lituus": "it looks repeated"), so the words start at the who: "Anyone can ask.", and they read as the rest of
  // the claim's sentence.
  figure: {
    question: hero.examples[0].question,
    lines: [
      { who: 'Anyone can', what: 'ask.' },
      { who: 'Anyone can', what: 'answer.' },
      { who: 'Anyone can', what: 'challenge.' },
      { who: 'Anyone can', what: 'check.' },
      { who: 'No one can', what: 'veto it.' },
    ],
    // What a screen reader hears in place of the rolling words.
    said: 'Anyone can ask, answer, challenge and check, and no one can veto it.',
    // The first answer in the picture is the wrong one, the No the oracle reported in the problem's figure, so that the challenge has
    // something to put right. It is an example of the design at work, not a promise about any market.
    answers: { wrong: 'No', final: hero.examples[0].final },
    // The field's name, before and once the answer is final.
    field: 'Answer',
    final: 'Final answer',
  },
  // The whole process, as one line (owner, 27 November 2026: "We should mention the whole process of the oracle!",
  // and of the dispute: "this is the escalation game, mention it!"). Every question goes ask, answer, challenge,
  // final. The challenge, the escalation game and the fork come between only when they are needed, and each says
  // when (owner, 27 November 2026: "make it clear that the challenge only happens if someone disagrees, the
  // escalation only if challenged, the fork is rare and only happens if the escalation gets to an end"). Each stage links to the
  // part of the page that shows it.
  // Since Augus's review (3 December 2026) the plain case ends first, at Final, and the fork comes after it, as the
  // answer to "But what if Bob kept going?", leading into the forking layer's section. The fork keeps its number, 5,
  // and Final its tick. Augus called the challenge a dispute (§2.1); it is a challenge again (suggestion C, 4 December
  // 2026), the word of the homepage, the $REP page, the FAQ and Augus's own $REP mock. The fork's tag names what
  // starts it (suggestion G, after Augus's "Fork threshold reached"): the escalation becomes a fork when the next
  // stake would pass the Fork Threshold (§4.1); since 6 December 2026 the rail says it in plain words, "Only if the
  // stakes grow huge" (owner's pick of the launch review: the term was never explained on the page).
  process: {
    label: 'The whole process',
    stages: [
      { id: 'ask', name: 'Ask', when: '' },
      { id: 'answer', name: 'Answer', when: '' },
      { id: 'challenge', name: 'Challenge', when: 'Only if someone disagrees' },
      { id: 'escalation', name: 'Escalation game', when: 'Only if challenged again' },
      { id: 'final', name: 'Final', when: '' },
      { id: 'fork', name: 'Fork', when: 'Only if the stakes grow huge' },
    ],
  },
  title: 'How it works.',
  // The lead is Augus's (3 December 2026). "Augur’s token" stays from the lead it replaced: with "$REP does two jobs."
  // gone, it is the one place left that says what $REP is, and the link to the $REP page stays on it.
  lead: ['Follow one question from the query fee to the final answer. Each green square represents 15', ', Augur’s token.'],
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
  // The six steps' words are Augus's (3 December 2026), checked against the whitepaper and corrected in four places:
  // only part of the fee rewards the reporter and the rest is burned (§4.4.2-4.4.4), so "Part of the fee"; a winner
  // gets 80% of a losing stake, 20% is destroyed, and the reporter's reward goes to the first to back the final
  // answer (§4.3.1), so Bob gets "most of" Alice's stake and "the" reward, not hers; "the answer that stands" for
  // "in the lead" (house rule, homepage.ts: nothing may suggest that money buys the answer); and the stakes already
  // in the game split into every branch, so that each branch can pay its own winner (§4.2.2), where Augus had them
  // moving to their own answer's branch. The other holders "are forced to choose": the whitepaper's own word (§2.2).
  // Then four suggestions of 4 December 2026: "challenge" again (C); "the question and its rules" for the
  // whitepaper's "a valid set of parameters" (E); and the Answer step's last sentence, from the card under Augus's
  // rising-reward picture (F): the stake behind an answer that stands comes back with the reward (§4.3.1, §4.4.3).
    { id: 'ask', title: 'Ask', text: 'Anyone can ask a question by paying a fee.', more: 'An app submits the question and its rules along with 15 $REP. Part of the fee rewards whoever gives the answer that stands.' },
    { id: 'answer', title: 'Answer', text: 'Anyone can stake $REP on an answer for a reward.', more: 'Alice stakes $REP equal to the full query fee on an answer. The reward starts at zero and rises toward that fee over time. If Yes stands, she gets her stake back and the reward offered when she reported.' },
    { id: 'challenge', title: 'Challenge', text: 'Anyone can challenge an answer by staking twice as much.', more: 'Bob backs No with 30 $REP. If no one challenges it in time, No will be the final answer and Bob gets most of Alice’s stake and the reward.' },
    { id: 'escalation', title: 'Escalation game', text: 'Each new round doubles the stake.', more: 'Alice stakes 60 $REP to make Yes the answer that stands again. Anyone who sees that Bob is wrong can back Yes and earn a share of his stake if Yes stands.' },
    { id: 'final', title: 'Final', text: 'The challenge window closes. Yes is final.', more: 'In this example Bob stops after Alice’s 60 $REP challenge. The app receives Yes and settles its bets. But what if Bob kept going?' },
    { id: 'fork', title: 'Fork', text: 'If nobody backs down, eventually $REP splits into one branch for each outcome.', more: 'Alice’s and Bob’s stakes go into every branch, and each branch pays whoever backed its answer. All other $REP holders are forced to choose where to migrate.' },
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
  // universe"); one stays behind, as in the forking layer's own figure.
  // The scene's words. $REP is drawn as Green squares, one for 15 $REP, and the scene says so (owner, 27 November
  // 2026: "alice and bob are taking squares...out of nothing? show their squares and make it clear that it is
  // $REP i'd like green squares to represent rep"). Alice and Bob each hold some from the start; what they stake
  // leaves what they hold. The fee is a mark on Augur Lituus, not a row among the answers (owner: "The 'fee' ...
  // shouldn't occupy the space like it is an outcome option"), and the answer that stands now has a Green border
  // (owner: "a green border or highlight in the escalation game current answer").
  // $REP that is put in travels on a Paper plate with its amount, slowly, two seconds into its step (owner, 29
  // November 2026: "It isn't very clear when Alice, Bob or The app puts $REP in the question. We barely can see it
  // moving"), and what has left a wallet or the question is gone from it, with no open square (owner, 5 December
  // 2026: "just remove the squares"). StepScene.astro has the timing.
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
    // The rising reward, in the Answer step (Augus, 3 December 2026: "we need new graphic section in the 'how it
    // works' to outline the clock auction"). The reporter's reward starts at 0 and rises in a straight line to the
    // whole fee "a configurable amount of time later"; whatever is not paid to the reporter is burned (§4.4.3-4.4.4).
    // In the whitepaper's example a reporter takes a sixth of the 15 $REP fee after 12 hours, 2.5 $REP, and 12.5 $REP
    // is burned (§4.5), so in this example the line reaches the whole fee at 72 hours; the paper fixes no time.
    // The names are Augus's card's.
    clock: { name: 'Rising reward', reward: 'Reporter reward', burn: 'Protocol burn', hours: ['0 h', '12 h', '72 h'], paid: rep.reward0, fee: rep.fee },
    holds: { alice: 8, bob: 4 },
    // The Fork step's split is the ordinary case: nearly every holder moves to the branch that is true. It is
    // drawn by the fork section's own component (4 December 2026), whose numbers are the other way round.
    fork: { all: 'All $REP', sides: [{ side: 'truth', name: 'Yes', holders: 7 }, { side: 'wrong', name: 'No', holders: 1 }, { side: 'other', name: 'Invalid', holders: 0 }] },
  },
} as const;

/** The forking layer: what happens when most $REP backs the wrong answer (Augus, 3 December 2026: "it's about Augur
 * not being a KBC oracle", one where the Schelling point is "what do i think the majority will do" rather than "what do
 * I think the truth is"; "we need people to migrate based on their interpretation of truth ... This allows us to
 * force a cost against an attacker while also keeping those that 'vote' into a minority from taking punishment").
 * It follows "How it works", whose last step asks "But what if Bob kept going?". The heading, lead, three points,
 * the first sentence of each branch and the closing line are Augus's. Checked against the whitepaper: shareholder
 * voting moves value from minority to majority voters, who align to "the most common prediction of others'
 * anticipated choices" (§5.1); in a fork every holder must migrate or lose their REP, and loses it in full only by
 * choosing a fork with no customers, with "no loss otherwise" (§4.2.2); "even if the attacker wins and becomes the
 * majority, economic value will still only reside in the honest universe" (§2.2), and payoffs in a false universe
 * are worthless "even if an attacker causes the false universe to win" (§4.3.2). Two of Augus's words are corrected:
 * the fork with the most REP migrated wins the forking game and the original oracle forwards to it (§4.2.4, §4.3.3),
 * so the lead says the oracle's Yes branch keeps running, not the oracle itself; and every holder moves their $REP
 * (§4.2.2), so "Your $REP moves to" the truthful branch, not "stays on" it. The picture is the attacker's case: more
 * holders move to No than to Yes, and No's branch is then emptied of its value. No oracle is named (owner, 15
 * November 2026). With "Bring your own oracle." gone, the page no longer says what the forking layer offers other
 * oracle builders.
 * Since 5 December 2026 (owner: "i don't like floating text", "remove the 25% rep and 75% rep text", "maybe add one
 * follow up like the truthful branch keeps fine working rewarding its users ... and the wrong one even if the
 * attacker migrates no one ..."): a branch says no share, since its squares are its share; what a branch says stands
 * inside its tile; and each branch has a second sentence, what follows there. Those two are new: the true branch
 * keeps working and its reporters keep earning (the lead's own facts), and nobody uses the false one, so the $REP
 * moved there is worth nothing (§2.2, §4.3.2 and the third point). The picture shows the two answers of the story
 * only, Yes and No; the Fork step above it shows a branch for every outcome.
 * The same day the owner had the picture's tag, "Stage 5 · The last resort", removed, the attacker's $REP told
 * apart from everyone else's (red and green squares) and the truthful branch drawn as the success. */
export const fork = {
  title: 'What if most $REP backs the wrong answer?',
  lead: 'The trial succeeded. Everyone knows Yes is the truth. Even if an attacker moves most of the $REP to No, the oracle’s Yes branch keeps running. Apps can still ask questions there, and reporters can still earn fees.',
  split: {
    all: 'All $REP',
    // The squares stand in two rows, so each count is even. The bar on a phone needs them in fours.
    rows: 2,
    sides: [
      // A quarter of the example's squares move to Yes and three quarters to No, as two and six did before the
      // squares were made small (5 December 2026). The lead says only "most of the $REP".
      { side: 'truth', name: 'Yes', holders: 8, says: ['Your $REP moves to the truthful branch.', 'It keeps working and keeps rewarding its reporters.'] },
      { side: 'wrong', name: 'No', holders: 24, says: ['The attacker moved more $REP here, giving up its claim on Yes.', 'No one is expected to use this branch, so that $REP becomes worthless.'] },
    ],
  },
  points: [
    { label: 'The flaw in rewarding the majority', text: 'Some oracles punish you for disagreeing with the crowd. You know Yes is true, yet saying No can pay if you expect No to win. In an Augur fork, you can back Yes and keep your $REP even if most holders choose No.' },
    { label: 'You can follow the evidence', text: 'Move your $REP to Yes and you can keep using the oracle there. Even if most $REP goes to No, you keep yours. There’s no protocol penalty for being in the minority.' },
    { label: 'A majority still needs a buyer', text: 'To force No, the attacker must move their $REP there for good. If everyone uses Yes and nobody will buy the No tokens, the attacker loses their full value, even with a majority.' },
  ],
  // The closing line, in the two parts the band under the points sets one over the other (owner, 5 December 2026: "i
  // hate floating text this should be inside a component ... like under the three boxes like a band"). The words
  // are unchanged. The second part is suggestion A (4 December 2026): with "Bring your own oracle." gone, it is the
  // one place that names the forking layer and says what it offers other oracles (its catalogue entry: "Different
  // oracle designs can share the same REP, as long as they handle forking").
  note: [
    'Two holders can reach the same answer just by checking the trial results. Neither needs to guess what the other will do.',
    'This is the forking layer: any oracle that can handle a fork can build on it and share $REP.',
  ],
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

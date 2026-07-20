import type { Theme } from "@/lib/types";

/**
 * Guides — short, practical essays applying Stoic teaching to one
 * difficulty, each with concrete advice and the sources it draws on.
 * Essay prose is original; every quotation lives in the linked passages
 * and aphorisms, never inline where it could drift from its source.
 */
export interface Guide {
  slug: string;
  title: string;
  tagline: string;
  themes: Theme[];
  essay: string[];
  advice: string[];
  passageIds: string[];
  aphorismIds: string[];
}

export const GUIDES: Guide[] = [
  {
    slug: "on-anger",
    title: "On anger",
    tagline: "The passion that feels most justified and costs the most",
    themes: ["anger"],
    essay: [
      "The Stoics studied anger more closely than any other passion because it is the one that recruits your sense of justice to its side. Anger never announces itself as a loss of control; it arrives as a verdict — someone did wrong, and the heat feels like proof. Seneca, who watched rage operate at the imperial court, called it a brief madness precisely because it suspends the faculty it claims to serve: judgment.",
      "Their central discovery is that anger has a supply chain, and it can be interrupted at two points. Upstream, expectation: Marcus began each morning by rehearsing the difficult people the day would contain, because an offense you anticipated arrives without ambush. Downstream, speed: anger demands immediate action because it cannot survive inspection. Every hour you place between the provocation and your response is an hour anger spends dying.",
      "None of this means becoming a doormat. The Stoics answered wrongs — Marcus ran an empire and its courts — but they answered them on schedule, at a chosen temperature, addressed to the act rather than the person. The test is simple: a response you would still endorse in three days is a decision; anything faster is usually a symptom.",
    ],
    advice: [
      "Rehearse the morning premeditation: name today's likely friction before it happens, and decide once how you will meet it.",
      "Institute a delay rule — ten minutes for speech, overnight for anything written in heat. The just response survives the wait; the unjust one is revealed by it.",
      "Run the accounting honestly: what did the offense cost, and what is the anger about to cost? The offense took a moment; the anger is asking for the afternoon.",
      "Respond to the act, not the person: one factual sentence about what happened and what you need.",
      "Remember most offenses are ignorance wearing armor — people act badly out of a mistaken view of what is good, which calls for correction or distance, not fury.",
      "When anger wins a round, log it as fuel added to a habit — and make the next rep a pause on purpose.",
    ],
    passageIds: ["seneca-anger-2-29", "marcus-2-1", "marcus-11-18", "marcus-6-6", "epictetus-disc-2-18"],
    aphorismIds: ["a-epictetus-20", "a-marcus-7-29", "a-marcus-10-4", "a-modern-pause"],
  },
  {
    slug: "on-anxiety",
    title: "On anxiety",
    tagline: "Suffering in advance, and how to stop paying twice",
    themes: ["adversity", "control"],
    essay: [
      "Seneca's diagnosis of anxiety has never been improved on: we suffer more often in imagination than in reality. The anxious mind bills you now for catastrophes that mostly never ship — and even when they do, they almost never match the rehearsed version. The dread and the event are two separate sufferings, and only one of them was mandatory.",
      "The Stoic response is not positive thinking; it is jurisdictional thinking. Epictetus opens his entire handbook with the sorting of what is yours — your judgments, intentions, and next actions — from what is not: outcomes, timing, other people's decisions. Anxiety is almost always attention parked in the second column. The cure is not to stop caring about outcomes but to move your working hours back into the column where work is possible.",
      "There is also a braver tool: rehearsal. Seneca practiced the feared condition — plain food, rough clothes — and asked it directly, 'Is this what I feared?' Fear inflates in the dark and shrinks under examination. A person who has calmly imagined, and occasionally sampled, the worst case is very hard to hold hostage with it.",
    ],
    advice: [
      "Split every worry into two columns — mine (acts, words, preparation) and not mine (verdicts, timing, others). Work only the first column.",
      "Do the one most useful preparatory step today, then deliberately set the matter down until new facts arrive.",
      "Ask what the facts alone say, minus the forecast. Anxiety is usually a story stapled to a fact.",
      "Interrogate the feared outcome specifically: what would actually happen next? Vague dooms are the strongest ones.",
      "Anchor in the hour: the only life at stake right now is the next sixty minutes, and they are almost always manageable.",
      "Try a small rehearsal of the fear — a cheap weekend, a hard conversation role-played — and let reality reprice it.",
    ],
    passageIds: ["seneca-letters-13", "epictetus-ench-1", "marcus-2-14", "seneca-letters-18", "seneca-letters-5"],
    aphorismIds: ["a-seneca-98-suffer", "a-marcus-8-36", "a-seneca-91-forward"],
  },
  {
    slug: "on-criticism",
    title: "On criticism & reputation",
    tagline: "Other people's opinions, and whose ledger they belong in",
    themes: ["reputation", "relationships"],
    essay: [
      "Epictetus filed reputation, without apology, in the column of things not in our power. This feels wrong — surely effort shapes reputation? — until you notice what he actually means: your conduct is yours; the verdict rendered on it happens inside other people's minds, a territory you have never once governed. The insult, he said, is not in the words but in your opinion that the words are insulting; the sting always requires your co-signature.",
      "Criticism still deserves processing, because some of it is free consulting. The Stoic sort is two-part: extract the sentence that might be true and act on it with gratitude — Marcus wrote that he would gladly be shown wrong, since the error was the only real injury — and let the remainder, the tone and the theater, pass through without residence.",
      "As for praise, the Stoics were suspicious of it for the same reason: it is the same court, ruling in your favor today, and a person who lives on its verdicts has moved their peace into rented rooms. The steadier ambition is the one Marcus set himself: stand straight, not held straight — by applause or by its absence.",
    ],
    advice: [
      "When criticized, find the one sentence that might be true. Act on that sentence; discard the packaging without ceremony.",
      "Delay the wound: their words are an event; 'I have been insulted' is your verdict, and verdicts can wait a day.",
      "Being shown wrong is a repair, not a defeat — thank the mechanic and re-examine the plan as truth's ally, not its owner.",
      "Do the right thing in plain view and accept being judged unfavorably for it; an act that needs dim lighting needs re-examination instead.",
      "Budget for looking unimpressive while you improve — growth has an awkward public phase.",
      "Track progress by quietness: less defending, less broadcasting, less need for the verdict to come in.",
    ],
    passageIds: ["epictetus-ench-1", "marcus-6-21", "epictetus-ench-10", "marcus-6-6"],
    aphorismIds: ["a-epictetus-20", "a-epictetus-35", "a-epictetus-48", "a-marcus-3-5", "a-epictetus-12-foolish", "a-epictetus-46-sheep"],
  },
  {
    slug: "on-work",
    title: "On work & ambition",
    tagline: "Doing the task in front of you, for the right port",
    themes: ["work", "leadership"],
    essay: [
      "The Stoics were not renunciants. Zeno ran a school, Seneca ran fortunes and ministries, Marcus ran the known world — the philosophy was built by busy people for busy people, and its working question is not whether to strive but what the striving is for. Seneca put it as navigation: when a man does not know what harbor he is making for, no wind is the right wind. Most exhausting careers are not overworked; they are under-aimed.",
      "Once the harbor is named, Stoic work ethics get strikingly concrete. Rise for the work a human being is for, as Marcus argued with his blankets. Do the present task as if it were your last — not frantically, but with the full attention the last version of anything receives. And expect the obstacle: the plan is the dancer's art, but work is the wrestler's, and the blockage is not an interruption of the assignment — it is the assignment, renamed.",
      "Ambition itself gets one correction: the Stoics detached effort from entitlement. You own the quality of the application, never the hiring decision; the campaign, never the vote. Working wholeheartedly while holding outcomes loosely is not resignation — it is the only arrangement in which your peace and your effort stop being enemies.",
    ],
    advice: [
      "Name the harbor: write one sentence about what this season of work is actually for, and judge each 'opportunity wind' against it.",
      "Start the avoided task badly on purpose — thirty rough minutes before email. Started is the only state that improves.",
      "Do today's piece as if it were the last version: single task, full attention, no rehearsal of the rest of the list.",
      "When blocked, write 'this obstacle is assigning me ___' (patience, ingenuity, candor) and practice that visibly.",
      "Detach the effort from the verdict: define done by what you control — the quality of the work — not by the applause it draws.",
      "Give the mind scheduled rest without guilt; it rises keener, and unrested judgment is a liability you bill to others.",
    ],
    passageIds: ["seneca-letters-71", "marcus-5-1", "marcus-10-16", "marcus-5-20", "marcus-7-61", "seneca-shortness-1"],
    aphorismIds: ["a-marcus-2-5", "a-seneca-1-postpone", "a-epictetus-3-23", "a-epictetus-grape", "a-seneca-tranq-17"],
  },
  {
    slug: "on-loss",
    title: "On loss & grief",
    tagline: "Honoring what was, without arguing with what is",
    themes: ["mortality", "gratitude"],
    essay: [
      "Stoicism's reputation for coldness comes mostly from misreading its teaching on loss. The Stoics did not forbid grief; they distinguished it from a second injury we add on top — the endless litigation against reality, the 'this should not have happened' that keeps the wound open for the argument's sake. The loss is the wave; the litigation is the second sentence, and only the second sentence is optional.",
      "Two of their thoughts carry real weight in dark weeks. First: what was good in what you lost is not erased. It happened — and having-happened is the one tense nothing can be taken from. Gratitude and grief turn out to be the same attention, pointed at the same person, in different lights. Second: you can only lose the present, and by the same token you only ever held the present. Everything loved was always on loan; the Stoics simply read the loan agreement out loud.",
      "And the practice is gentler than its reputation: keep the thread. Marcus told himself the soul is dyed by its thoughts, and grieving minds dye fast — so give the day one small structure that honors the lost rather than only circling the absence: the note, the walk, the obligation kept. Grief that is given something to do becomes love with somewhere to go.",
    ],
    advice: [
      "Let the grief be grief — feel it without grading it. The Stoic target is the added litigation, never the love.",
      "Say the settled fact once, plainly, and stop re-arguing it. Energy spent disputing the past is withdrawn from honoring it.",
      "Write down what having-happened preserves: three things about what you lost that are now beyond taking.",
      "Do one small thing daily that honors the loss — a note, a call, their favorite walk — instead of only circling the absence.",
      "Take inventory of what remains standing and give one item an hour today; the inventory is where grief gets footing, not a betrayal of it.",
      "Hold the standard you'd offer a grieving friend — and notice if you're imposing a harsher one on yourself.",
    ],
    passageIds: ["marcus-2-14", "epictetus-ench-43", "cleanthes-hymn", "marcus-4-49", "epictetus-ench-17"],
    aphorismIds: ["a-marcus-7-18", "a-marcus-4-17", "a-seneca-shortness-7"],
  },
  {
    slug: "on-discipline",
    title: "On discipline & habit",
    tagline: "Becoming, one unglamorous rep at a time",
    themes: ["discipline", "change"],
    essay: [
      "Epictetus stated the mechanism two thousand years before the habit literature measured it: every faculty is maintained and increased by the corresponding actions — walking by walking, running by running, and anger, equally, by anger. Nothing you do is only what it is; each act is also a vote for the kind of person who does it again. There are no one-offs in a nervous system.",
      "This is why the Stoics cared so little about intensity and so much about repetition. Musonius insisted that practice outweighs theory; Marcus reminded himself that the soul takes the color of its habitual thoughts the way cloth takes dye — through many dips, not one dramatic soak. The retreat, the resolution, the January program: all single soaks. The daily page, the installed pause, the same small drill on an ordinary Tuesday: that is dyeing.",
      "The kindest discovery in their method is that the drill can be tiny. Nothing great is produced suddenly, Epictetus said — not even a fig; there is flowering and ripening and no argument with agriculture. So shrink the practice until it is too small to skip, and then respect it as the masonry it is: none of the stones feel decisive, and all of them are.",
    ],
    advice: [
      "Treat every act as a rep: before small choices, ask 'what am I training?' rather than 'does this matter?'",
      "Shrink the daily practice until it is too small to skip — one passage, one pause, one honest sentence — then never skip it.",
      "Chain it to something fixed: the practice happens after the coffee, before the phone, at the red light.",
      "Count days, as Epictetus told his students to: streaks are the ancient world's technology for making the invisible visible.",
      "When you lapse, skip the tribunal — log the fuel added, and make the very next rep a deliberate one.",
      "Rehearse voluntary discomfort occasionally (plain meals, cold walk, no upgrades) so 'I'd rather not' loses its veto.",
    ],
    passageIds: ["epictetus-disc-2-18", "marcus-5-16", "musonius-lecture-6", "modern-citadel", "seneca-letters-18"],
    aphorismIds: ["a-modern-consistency", "a-epictetus-grape", "a-marcus-2-5", "a-musonius-practice", "a-epictetus-51"],
  },
  {
    slug: "on-relationships",
    title: "On relationships",
    tagline: "Difficult people, chosen people, and the space between",
    themes: ["relationships", "justice"],
    essay: [
      "For all its inward focus, Stoicism is a social philosophy: Marcus's phrase for the good life was conduct 'directed to social good,' and he reminded himself that what is not good for the swarm is not good for the bee. The inner citadel is not a place to hide from people; it is the fortification that makes it safe to keep loving them.",
      "With difficult people, the Stoics offer a double tool. Expectation first: begin the day knowing you will meet the obstructive and the ungrateful — not cynically, but the way a sailor expects weather — and their behavior loses its power to ambush. Then the handle-choice: 'he wronged me' and 'he is my brother' can both be true, and you choose which true description to carry the relationship by. One wins arguments; the other preserves the thing the argument is happening inside of.",
      "With chosen people, Seneca's rule still stands unimproved: deliberate long at the door, then trust with the whole heart past it — half-trust reliably manufactures the half-trustworthiness it fears. And in every conversation that matters, Zeno's arithmetic applies: two ears, one mouth, used in that proportion. Being fully heard is so rare that offering it is nearly a superpower.",
    ],
    advice: [
      "Rehearse the day's difficult person in the morning, and decide in one sentence how you intend to meet them.",
      "Grip conflicts by the bearable handle: name the relationship before the grievance — 'we're on the same side of this; here's what I need.'",
      "Meet Zeno's ratio in your most important conversation today: two parts listening, one part speaking, counted honestly.",
      "Vet friendships slowly; then trust completely and visibly. Treat people as loyal and watch most of them rise to it.",
      "Correct others kindly or not at all — and remember the failure to teach may be the teacher's.",
      "Let their wrong stay where it happened; replaying it at dinner moves it into your house.",
    ],
    passageIds: ["marcus-2-1", "epictetus-ench-43", "seneca-letters-3", "zeno-dl-7-23", "seneca-letters-7", "marcus-9-6"],
    aphorismIds: ["a-marcus-6-54", "a-marcus-6-53", "a-seneca-9-pays", "a-marcus-10-4", "a-marcus-7-29"],
  },
  {
    slug: "on-mortality",
    title: "On mortality",
    tagline: "The deadline that organizes everything",
    themes: ["mortality", "gratitude"],
    essay: [
      "Memento mori was never morbid to the Stoics; it was administrative. Death is the deadline that makes prioritization possible, and a person who has genuinely accepted it stops spending hours as if they were infinite. Seneca's audit is unsparing: life is not short; we make it short — decades leak out through postponement, rehearsal, and the strange habit of living as a draft to be cleaned up later.",
      "Marcus worked the arithmetic from the other end: you cannot lose the past (already spent) or the future (never owned) — the only life at stake is the present one, which cuts anxiety and procrastination with the same stroke. And his gentlest instruction doubles as his sternest: do not act as if you had ten thousand years. While you live, while it is in your power, be good — a sentence with no version of 'eventually' in it.",
      "The practical fruit is not gloom but flavor. Things taste different when you stop assuming infinite refills: ordinary dinners, routine drives, unremarkable Tuesdays. The Stoics used the thought of the last time not to darken the present but to un-blur it — 'do it as if it were the last' turns out to be a recipe for full attention, which is another name for being alive.",
    ],
    advice: [
      "Once a day, do one ordinary thing as if it were the last version of it — the commute, the dinner, the goodnight.",
      "Audit the leak: where does 'later' currently hold something that matters? Move one piece of it into this week.",
      "Interrupt worry with the tense-check: is this fear spending the only life I hold — the present one — on a life I don't own yet?",
      "Keep the evening gratitude line: one thing that happened today, and therefore can no longer be taken.",
      "Let mortality set your standards' schedule: the person you plan to become 'someday' can start with today's smallest choice.",
      "When things settle down is not a date. Treat this week as the material life is made of, because it is.",
    ],
    passageIds: ["marcus-2-14", "seneca-shortness-1", "seneca-letters-1", "marcus-5-1"],
    aphorismIds: ["a-marcus-2-5", "a-marcus-4-17", "a-seneca-1-postpone", "a-seneca-shortness-7"],
  },
  {
    slug: "on-wanting",
    title: "On wealth & wanting",
    tagline: "Enough, and the discipline of the second helping",
    themes: ["wealth", "discipline"],
    essay: [
      "The Stoics were not ascetics on principle — Seneca was rich, Marcus was richer — but they held wealth the way a banquet guest holds a passing dish: take a portion with decency, let it pass without clutching, and never confuse the size of the holdings with the size of the person. Epictetus's logic lesson makes the point permanent: 'I am richer, therefore I am better' does not follow, because you are neither your possessions nor your press.",
      "Their sharper insight is about wanting itself. Desire is trainable, and untrained desire has one setting: more. The feed, the catalog, the upgrade path — modern life is a banquet where every dish circulates at once, forever, and the Stoic response is unchanged: the discipline is not in the having but at the point of the second helping, the automatic upgrade, the reflexive 'and also.'",
      "Their strangest advice remains their most effective: practice being poorer than you are, occasionally and on purpose. A few days of plain fare, asking 'is this the condition I feared?', quietly renegotiates your relationship with everything you own — because the person who has verified that the floor is livable stops being governed by the fear of it, and starts being merely visited by the wish for more.",
    ],
    advice: [
      "Decide portions in advance — one serving, one episode, one purchase — and honor the decision in the moment, once, exactly.",
      "Catch the upgrade from 'has more' to 'is more' in your own comparisons, and refuse it each time.",
      "Run Seneca's rehearsal once a season: a deliberately cheap stretch, asking the feared condition what it actually is.",
      "Before any significant purchase, name what you expect it to fix. If the list is internal, the purchase is aimed at the wrong target.",
      "Set two windows for feeds and catalogs; outside them, the banquet is not being carried past you.",
      "Measure wealth the Stoic way at least once a week: count what you would not sell.",
    ],
    passageIds: ["epictetus-ench-15", "seneca-letters-18", "seneca-letters-5", "musonius-fragment-51"],
    aphorismIds: ["a-epictetus-44", "a-seneca-28-travel", "a-modern-feed", "a-seneca-23-joy"],
  },
  {
    slug: "on-beginning",
    title: "On beginning",
    tagline: "For the days when the engine will not turn over",
    themes: ["discipline", "work", "change"],
    essay: [
      "The Stoics had little patience for waiting on inspiration, mostly because they had noticed where motivation actually lives: downstream of action, not upstream. Marcus's blunt memo to himself — stop discussing what a good man is like; be one — is the whole doctrine. Enthusiasm is not the fuel for beginning; it is the exhaust of having begun.",
      "Their second observation is about scale. Nothing great is produced suddenly — not a grape, not a fig, not a changed life — so the refusal to start small is usually a refusal to start. The thirty rough minutes, begun badly on purpose, outrank the immaculate plan, because started is the only state from which anything ripens. Perfectionism is procrastination wearing its formal clothes.",
      "And when the flatness runs deeper — when the tasks have detached from anything you care about — the Stoics check the harbor before flogging the crew. Sometimes the engine will not turn over because it is out of fuel: rest, then. But sometimes no wind feels right because no port is named, and one honest sentence about what the work is for restores more motivation than a month of productivity systems.",
    ],
    advice: [
      "Say who first, then what: 'the kind of person I am does X before 9am' beats another to-do list.",
      "Choose the smallest real unit — one paragraph, one call, one set — and grant permission to stop after. Most starts continue.",
      "Begin badly on purpose. The rough version is the price of admission to the good one.",
      "If flat for days, run the two checks: fatigue (rest without guilt) or missing harbor (write what this serves and why you care).",
      "Use the morning question on the resistant hours: was I made for lying warm, or for the work only I can do?",
      "Rate the day by stones laid, not moods felt. Consistency is the only metric fully in your keeping.",
    ],
    passageIds: ["marcus-10-16", "marcus-5-1", "seneca-letters-71", "musonius-lecture-6", "seneca-shortness-1"],
    aphorismIds: ["a-epictetus-3-23", "a-epictetus-grape", "a-seneca-1-postpone", "a-epictetus-51", "a-modern-consistency"],
  },
  {
    slug: "on-control",
    title: "On control",
    tagline: "The first discipline, from which the others follow",
    themes: ["control"],
    essay: [
      "Everything in Stoicism descends from one sorting operation. Epictetus opens the Enchiridion with it: some things are in our power — judgment, intention, desire, response — and some are not: the body, property, reputation, outcomes, other people. Nearly all human misery, on his account, is a filing error: treating column two as if it were column one, and then being shocked when it will not obey.",
      "The sort is harder than it sounds because column two contains everything we most want to control, and column one contains everything we most neglect. You do not control the verdict, the diagnosis, the market, the other driver; you control the preparation, the honesty, the next sentence, the reply's temperature. Attention parked in the wrong column produces anxiety when it looks forward, anger when it looks around, and regret when it looks back — the three tenses of the same mistake.",
      "What makes this liberating rather than grim is the discovery of how much column one actually holds. Your judgments alone decide whether events wound you; it is in your power, Marcus insisted, to have no opinion at all about a thing — to erase the added verdict now, not later. A person who has genuinely moved home into the first column is, in the only sense that survives inspection, free.",
    ],
    advice: [
      "Start each day sorting the top three concerns: C (mine to control) or N (not). Spend your best hours on the C list only.",
      "When disturbed, hunt the verdict, not the event: what happened is a fact; 'this is unbearable' is an addition, and additions are optional.",
      "Argue with nothing that has already happened. Given-that is the only productive tense: 'given that this happened, the wisest move is ___.'",
      "Meet what you cannot change walking, not dragged — willingness is the one variable actually on offer.",
      "Practice declining to have an opinion once a day. Not every event requires your verdict.",
      "Measure any day by the three present-tense tests: saw clearly, acted for the common good, accepted the rest.",
    ],
    passageIds: ["epictetus-ench-1", "epictetus-ench-5", "marcus-8-47", "epictetus-ench-8", "cleanthes-hymn", "marcus-9-6", "marcus-4-49"],
    aphorismIds: ["a-marcus-6-52", "a-marcus-8-50", "a-seneca-98-suffer"],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

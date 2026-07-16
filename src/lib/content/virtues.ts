import type { Virtue, VirtueChallenge, WeeklyTheme, JournalPrompt } from "@/lib/types";

export interface VirtueContent {
  virtue: Virtue;
  definition: string;
  examples: string[];
  misunderstandings: string[];
  passageIds: string[];
  prompts: string[];
}

export const VIRTUE_CONTENT: Record<Virtue, VirtueContent> = {
  wisdom: {
    virtue: "wisdom",
    definition:
      "Wisdom (phronēsis) is practical judgment: seeing situations as they actually are — facts separated from interpretations, the controllable separated from the uncontrollable — and choosing well on that basis. It is not accumulated knowledge; it is accuracy in the moment.",
    examples: [
      "Pausing before reacting to a message to ask what actually happened versus what you concluded.",
      "Making a decision from observed reality (how long things actually take) instead of wishful estimates.",
      "Recognizing when a problem is yours to solve, someone else's to own, or nobody's to control.",
      "Changing your mind in public when the evidence changes, without theater.",
    ],
    misunderstandings: [
      "Wisdom is not the same as intelligence — clever people rationalize brilliantly.",
      "It is not endless deliberation; wisdom includes knowing when analysis is complete.",
      "It is not detachment from feeling — it is refusing to let feeling do the seeing.",
    ],
    passageIds: [
      "epictetus-ench-1",
      "epictetus-ench-5",
      "marcus-8-47",
      "chrysippus-dl-7-87",
      "seneca-letters-71",
    ],
    prompts: [
      "Where did an interpretation masquerade as a fact today?",
      "What decision am I delaying that I already have enough information to make?",
      "What did I learn this week that I am not yet acting on?",
    ],
  },
  courage: {
    virtue: "courage",
    definition:
      "Courage (andreia) is doing the right thing at a cost — enduring what should be endured, attempting what should be attempted, and speaking what should be spoken, with the fear present rather than absent. In Stoic hands it covers persistence, honesty, and beginnings as much as battlefields.",
    examples: [
      "Raising the unpopular but necessary point in the meeting, once, clearly.",
      "Starting the project you have been perfecting plans for.",
      "Having the difficult conversation this week instead of managing around the person.",
      "Continuing a right course after public criticism of it.",
    ],
    misunderstandings: [
      "Courage is not fearlessness — without fear it would not be courage.",
      "It is not recklessness; risk without judgment is a different vice.",
      "It is not loudness. Most courage is administered quietly, in ordinary rooms.",
    ],
    passageIds: [
      "epictetus-disc-1-24",
      "marcus-5-20",
      "seneca-letters-13",
      "marcus-10-16",
      "cleanthes-hymn",
    ],
    prompts: [
      "What am I avoiding that I know is mine to do?",
      "Where did fear edit my words today?",
      "What would I attempt this month if steadiness, not comfort, were the goal?",
    ],
  },
  justice: {
    virtue: "justice",
    definition:
      "Justice (dikaiosynē) is giving each person what they are owed — honesty, fairness, credit, care, and the benefit of effort. For the Stoics it was the virtue that pointed outward: Marcus called the fruit of this life 'a good disposition and acts for the common interest.' A private serenity that serves no one falls short of it.",
    examples: [
      "Giving credit precisely, especially when it costs you some.",
      "Delivering honest feedback with care instead of comfortable vagueness.",
      "Keeping a commitment to someone with less power than you, at the same standard as one to someone with more.",
      "Correcting an error that no one would have caught.",
    ],
    misunderstandings: [
      "Justice is not punishment or settling scores — revenge is its counterfeit.",
      "It is not treating everyone identically; it is giving each what is actually owed.",
      "It is not only for institutions. Its daily arena is email, meetings, and dinner tables.",
    ],
    passageIds: [
      "marcus-12-17",
      "marcus-6-6",
      "epictetus-ench-43",
      "marcus-2-1",
      "epictetus-ench-17",
    ],
    prompts: [
      "Who is owed something by me right now — an apology, credit, an answer, attention?",
      "Where did I choose comfort over honesty this week?",
      "Whose work or patience did I benefit from today without acknowledging it?",
    ],
  },
  temperance: {
    virtue: "temperance",
    definition:
      "Temperance (sōphrosynē) is right measure: wanting the right things in the right amounts, and the self-command to stop, wait, or abstain when the moment calls for it. It governs appetite, speech, spending, screens, and anger — everywhere 'more' presents itself as the answer.",
    examples: [
      "Ending the day's work at the time you promised yourself.",
      "Not sending the clever reply; not making the third point when one sufficed.",
      "One helping, one episode, one drink — chosen in advance, honored in the moment.",
      "Checking news and feeds at set times instead of continuously.",
    ],
    misunderstandings: [
      "Temperance is not deprivation or joylessness — it is what makes enjoyment repeatable.",
      "It is not suppression of desire but the reshaping of it toward right size.",
      "It is not weakness or passivity; restraint under provocation is strength under load.",
    ],
    passageIds: [
      "epictetus-ench-33",
      "seneca-anger-2-29",
      "musonius-fragment-51",
      "seneca-letters-2",
      "modern-attention",
    ],
    prompts: [
      "Where does 'more' keep presenting itself as the answer in my life?",
      "What did I consume today out of habit rather than choice?",
      "What boundary, honored for thirty days, would most change my life?",
    ],
  },
};

/** 16 small real-world virtue challenges — four per virtue. */
export const VIRTUE_CHALLENGES: VirtueChallenge[] = [
  {
    id: "c-wis-1",
    virtue: "wisdom",
    title: "Fact / verdict split",
    description:
      "Once today, when irritated, write two columns: what happened (facts a camera would record) and what I concluded. Act only on the first column.",
  },
  {
    id: "c-wis-2",
    virtue: "wisdom",
    title: "The two-column morning",
    description:
      "Before opening any app, list today's three biggest concerns and mark each: mine to control, or not. Spend your first hour only on the 'mine' column.",
  },
  {
    id: "c-wis-3",
    virtue: "wisdom",
    title: "Steelman someone",
    description:
      "Take one opinion you disagree with and state its strongest version in writing — so fairly that its holder would sign it.",
  },
  {
    id: "c-wis-4",
    virtue: "wisdom",
    title: "Decide one deferred thing",
    description:
      "Pick a decision you have researched past the point of usefulness. Decide it today with the information you already have.",
  },
  {
    id: "c-cou-1",
    virtue: "courage",
    title: "The avoided conversation",
    description:
      "Have the conversation you have been managing around — today or scheduled today. Prepare one honest opening sentence; deliver it.",
  },
  {
    id: "c-cou-2",
    virtue: "courage",
    title: "Begin badly",
    description:
      "Take the project you have been perfecting plans for and do the first thirty minutes of it, deliberately accepting a rough start.",
  },
  {
    id: "c-cou-3",
    virtue: "courage",
    title: "One unpopular truth",
    description:
      "In one meeting or thread today, say the necessary thing you would normally leave unsaid. Once, plainly, without apology or heat.",
  },
  {
    id: "c-cou-4",
    virtue: "courage",
    title: "Voluntary discomfort",
    description:
      "Choose a small discomfort on purpose — cold shower, plain lunch, walk in bad weather — and note that you were fine, as evidence for harder days.",
  },
  {
    id: "c-jus-1",
    virtue: "justice",
    title: "Pay a debt of credit",
    description:
      "Publicly credit someone whose work or patience you have benefited from without saying so. Be specific about what they did.",
  },
  {
    id: "c-jus-2",
    virtue: "justice",
    title: "The honest correction",
    description:
      "Correct one error today that nobody would have caught — a number, an overstatement, a claim you can no longer stand behind.",
  },
  {
    id: "c-jus-3",
    virtue: "justice",
    title: "Equal standard",
    description:
      "Find one commitment made to someone with less leverage than you — a junior colleague, a child, a vendor — and honor it at the standard you would give your most important client.",
  },
  {
    id: "c-jus-4",
    virtue: "justice",
    title: "Listen at ratio",
    description:
      "In your most important conversation today, hold Zeno's ratio: two parts listening to one part speaking. Count honestly.",
  },
  {
    id: "c-tem-1",
    virtue: "temperance",
    title: "The unsent reply",
    description:
      "Draft the sharp reply you want to send — then delete it and write the one-sentence version the situation actually needs, tomorrow if possible.",
  },
  {
    id: "c-tem-2",
    virtue: "temperance",
    title: "Set checking times",
    description:
      "Choose two times today to check news and feeds. Outside those windows, the phone stays a tool, not a slot machine.",
  },
  {
    id: "c-tem-3",
    virtue: "temperance",
    title: "Stop at the promise",
    description:
      "Decide your stopping point in advance — for work, eating, or screens — and stop there today, once, exactly.",
  },
  {
    id: "c-tem-4",
    virtue: "temperance",
    title: "The single serving",
    description:
      "Pick one appetite today — food, purchase, episode — and take exactly one deliberate serving of it, enjoyed fully, without the automatic second.",
  },
];

/** 12 weekly themes. */
export const WEEKLY_THEMES: WeeklyTheme[] = [
  {
    id: "w01",
    title: "The Two Columns",
    virtue: "wisdom",
    summary:
      "A week of sorting: every worry, task, and hope filed under 'mine' or 'not mine' before any energy is spent on it.",
    practice:
      "Each morning, write your top three concerns and mark each one C (controllable) or N (not). Spend your best hours on the C list only.",
    passageId: "epictetus-ench-1",
  },
  {
    id: "w02",
    title: "The Morning Rehearsal",
    virtue: "temperance",
    summary:
      "A week of Marcus's premeditation: expecting friction before it arrives, so nothing ambushes you.",
    practice:
      "Each morning, name the day's most likely difficult person or moment and decide, in one sentence, how you intend to meet it.",
    passageId: "marcus-2-1",
  },
  {
    id: "w03",
    title: "The Verdict Hunt",
    virtue: "wisdom",
    summary:
      "A week of separating events from opinions about events — finding the added judgment inside every disturbance.",
    practice:
      "Whenever disturbed, write the camera version (what happened) next to your version (what you concluded). Notice the gap.",
    passageId: "epictetus-ench-5",
  },
  {
    id: "w04",
    title: "The Delay",
    virtue: "temperance",
    summary:
      "A week of Seneca's remedy: no response delivered at the temperature it was drafted.",
    practice:
      "Institute a personal delay rule — ten minutes for messages, overnight for anything written in heat. Observe what the delay reveals.",
    passageId: "seneca-anger-2-29",
  },
  {
    id: "w05",
    title: "The Time Audit",
    virtue: "wisdom",
    summary:
      "A week of treating hours like money: watching where they actually go, disputing the fraudulent charges.",
    practice:
      "Each evening, write where the day's hours went in three lines. Mark the leak you most want to stop tomorrow.",
    passageId: "seneca-letters-1",
  },
  {
    id: "w06",
    title: "Two Ears, One Mouth",
    virtue: "justice",
    summary:
      "A week of Zeno's ratio — listening twice as much as speaking, especially where it is hardest.",
    practice:
      "In every substantive conversation, ask one genuine question before offering any view. Track your ratio honestly at day's end.",
    passageId: "zeno-dl-7-23",
  },
  {
    id: "w07",
    title: "The Other Handle",
    virtue: "justice",
    summary:
      "A week of Epictetus's handles: for every grievance, deliberately finding the second true description that can be carried.",
    practice:
      "Each time resentment appears, write both handles — the unbearable one and the bearable one — and act from the second.",
    passageId: "epictetus-ench-43",
  },
  {
    id: "w08",
    title: "Begin Badly",
    virtue: "courage",
    summary:
      "A week against perfectionism's stall: starting things at rough quality on purpose, because started is the only state that improves.",
    practice:
      "Each day, spend the first thirty minutes on the avoided thing — before email, before tidying, before readiness arrives.",
    passageId: "marcus-10-16",
  },
  {
    id: "w09",
    title: "The Obstacle's Assignment",
    virtue: "courage",
    summary:
      "A week of reading blockages as assignments: every obstacle names the virtue it wants practiced.",
    practice:
      "When blocked, write: 'This obstacle is assigning me ___' (patience, ingenuity, honesty, restraint). Practice that, visibly.",
    passageId: "marcus-5-20",
  },
  {
    id: "w10",
    title: "The Evening Tribunal",
    virtue: "justice",
    summary:
      "A week of Seneca's nightly review: the day called before a friendly court — what was done well, what poorly, what differently tomorrow.",
    practice:
      "Every evening without exception, answer three questions in writing: What did I do well? Where did I act beneath my values? What will I repair tomorrow?",
    passageId: "seneca-letters-1",
  },
  {
    id: "w11",
    title: "The Guarded Door",
    virtue: "temperance",
    summary:
      "A week of attention sovereignty: choosing your inputs the way Seneca chose his company.",
    practice:
      "Choose your first input each morning before sleep the night prior — a page, a passage, a plan. No feed before it. Note the difference by Friday.",
    passageId: "modern-attention",
  },
  {
    id: "w12",
    title: "Masonry",
    virtue: "courage",
    summary:
      "A week of building the citadel on ordinary days — small stones, laid daily, judged only by whether they were laid.",
    practice:
      "Define your minimum daily stone (one reflection, one honest act, one drill) and lay it every day this week, especially the days it feels pointless.",
    passageId: "modern-citadel",
  },
];

/** 40 journal prompts. */
export const JOURNAL_PROMPTS: JournalPrompt[] = [
  { id: "p01", text: "What did I resist today that was never mine to control?", theme: "control" },
  { id: "p02", text: "Where did an interpretation masquerade as a fact today?", virtue: "wisdom" },
  { id: "p03", text: "What would today have looked like if I had truly expected difficulty this morning?" },
  { id: "p04", text: "What am I suffering in advance right now, and what do the facts alone say?", theme: "adversity" },
  { id: "p05", text: "Which thought did I rehearse most today? Is it dye I want in the cloth?", virtue: "temperance" },
  { id: "p06", text: "Who tested me today, and what did my response reveal about my training?" },
  { id: "p07", text: "What is the bearable handle on the thing I keep gripping by its blade?", theme: "adversity" },
  { id: "p08", text: "Where did my hours actually go today? Which charge do I dispute?", theme: "discipline" },
  { id: "p09", text: "What did I say today that the day would have been better without?", virtue: "temperance" },
  { id: "p10", text: "What did I leave unsaid today that justice required me to say?", virtue: "justice" },
  { id: "p11", text: "What small courage did I perform today that nobody noticed?", virtue: "courage" },
  { id: "p12", text: "What inevitability am I being dragged by that I could choose to walk?", theme: "change" },
  { id: "p13", text: "If someone audited my last week of choices, what harbor would they say I am sailing for?", theme: "work" },
  { id: "p14", text: "What obstacle is currently assigning me a virtue to practice? Am I attending class?", theme: "adversity" },
  { id: "p15", text: "Who is owed something by me right now — credit, an apology, an answer, attention?", virtue: "justice" },
  { id: "p16", text: "What am I postponing until 'things settle down'? What piece of it fits inside tomorrow?", theme: "mortality" },
  { id: "p17", text: "What did I consume today out of habit rather than choice?", virtue: "temperance" },
  { id: "p18", text: "What fear edited my words today? What did the edit cost?", virtue: "courage" },
  { id: "p19", text: "What is one thing I did today that my future self will thank me for?" },
  { id: "p20", text: "Where did I choose comfort over honesty this week?", virtue: "justice" },
  { id: "p21", text: "What would I attempt this month if steadiness, not comfort, were the goal?", virtue: "courage" },
  { id: "p22", text: "What did I learn recently that I am not yet acting on?", virtue: "wisdom" },
  { id: "p23", text: "What is the smallest stone I can lay in the wall tomorrow morning?", theme: "discipline" },
  { id: "p24", text: "Whose good qualities did I fail to notice today because I was defending against their bad ones?", theme: "relationships" },
  { id: "p25", text: "What anger did I carry today, and what did it cost compared to the original offense?", theme: "anger" },
  { id: "p26", text: "What role am I playing that I did not choose — and how is my performance?", theme: "change" },
  { id: "p27", text: "What is one belief I hold mostly because examining it would be inconvenient?", virtue: "wisdom" },
  { id: "p28", text: "Where does 'more' keep presenting itself as the answer in my life?", virtue: "temperance", theme: "wealth" },
  { id: "p29", text: "What would the person I am trying to become have done differently today?" },
  { id: "p30", text: "What am I grateful for today that I would have paid dearly for ten years ago?", theme: "gratitude" },
  { id: "p31", text: "Which of today's frustrations will matter in a year? Which will not survive the week?", theme: "mortality" },
  { id: "p32", text: "Who did I listen to today at Zeno's ratio — and who deserved it and didn't get it?", theme: "relationships" },
  { id: "p33", text: "What promise to myself did I keep today? Which one did I quietly break?", theme: "discipline" },
  { id: "p34", text: "If today were the pattern for my remaining days, what would the sum of that life be?", theme: "mortality" },
  { id: "p35", text: "What criticism have I received recently that contains one true sentence? What is the sentence?", virtue: "wisdom" },
  { id: "p36", text: "What is my current 'rough sparring partner,' and is it making me stronger or just tired? What would change that?", theme: "adversity" },
  { id: "p37", text: "What did I do today for someone who can do nothing for me?", virtue: "justice" },
  { id: "p38", text: "What is the first thing I gave my attention to this morning? Who chose it?", theme: "discipline" },
  { id: "p39", text: "What loss am I still arguing with instead of honoring?", theme: "mortality" },
  { id: "p40", text: "What was good today that happened — and therefore cannot be taken away?", theme: "gratitude" },
];

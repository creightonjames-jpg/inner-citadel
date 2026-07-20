import type { DailyReflection } from "@/lib/types";

/**
 * 30 daily reflections. Each pairs a library passage with a principle,
 * a guided question, and a short "Remember" line for the home screen.
 * The day's reflection is chosen deterministically from the date.
 */
export const DAILY_REFLECTIONS: DailyReflection[] = [
  {
    id: "d01",
    passageId: "epictetus-ench-1",
    principle: "Sort every concern into two columns before you act.",
    question:
      "List what is worrying you this morning. Which items are your own acts, and which belong to fortune?",
    remember: "The first discipline is knowing what is yours.",
  },
  {
    id: "d02",
    passageId: "marcus-2-1",
    principle: "Expect difficult people; remove their power to surprise you.",
    remember: "You planned for this.",
    question:
      "Who is most likely to test you today, and how do you intend to meet them?",
  },
  {
    id: "d03",
    passageId: "seneca-letters-13",
    principle: "Do not suffer imagined troubles in advance.",
    question:
      "What future event are you currently rehearsing? What do the facts, alone, actually say?",
    remember: "Imagination overcharges. Wait for reality's bill.",
  },
  {
    id: "d04",
    passageId: "marcus-5-16",
    principle: "Your repeated thoughts become your character.",
    question:
      "What thought have you rehearsed most this week? Is it dye you want?",
    remember: "The soul is dyed by its thoughts.",
  },
  {
    id: "d05",
    passageId: "epictetus-ench-5",
    principle: "Hunt the opinion, not the event.",
    question:
      "Take one current frustration. What happened, in plain facts — and what have you concluded about it?",
    remember: "Events are neutral; verdicts are optional.",
  },
  {
    id: "d06",
    passageId: "seneca-anger-2-29",
    principle: "Anger cannot survive a deliberate pause.",
    question:
      "Where are you being rushed to respond? What would waiting one day cost — and reveal?",
    remember: "The greatest remedy for anger is delay.",
  },
  {
    id: "d07",
    passageId: "marcus-4-3",
    principle: "Carry your retreat with you.",
    question:
      "Where do you believe your peace is stored? What would it take to store it in yourself?",
    remember: "Nowhere quieter than your own soul.",
  },
  {
    id: "d08",
    passageId: "musonius-lecture-6",
    principle: "Virtue is a practice, not a reading list.",
    question:
      "Which virtue have you been studying in theory? What is one drill you could run today?",
    remember: "Today is the rehearsal space.",
  },
  {
    id: "d09",
    passageId: "epictetus-ench-43",
    principle: "Every situation has a handle that can bear its weight.",
    question:
      "Name something you are gripping by its unbearable handle. What is the other, equally true handle?",
    remember: "Both handles are real. Choose the carryable one.",
  },
  {
    id: "d10",
    passageId: "seneca-letters-1",
    principle: "Time is the only possession that is truly yours.",
    question:
      "Where did yesterday's hours actually go? Which charges would you dispute?",
    remember: "Hold every hour in your grasp.",
  },
  {
    id: "d11",
    passageId: "marcus-6-6",
    principle: "Refuse to become what you resent.",
    question:
      "Where are you tempted to answer a wrong in kind? What does the unchanged version of you do instead?",
    remember: "The best revenge is not to be like that.",
  },
  {
    id: "d12",
    passageId: "epictetus-disc-1-24",
    principle: "Difficulty is the examination, not the interruption.",
    question:
      "What is your current 'rough sparring partner'? What is it revealing about your training?",
    remember: "It is difficulties that show what we are.",
  },
  {
    id: "d13",
    passageId: "marcus-12-17",
    principle: "Two questions filter every act: is it right? is it true?",
    question:
      "Scan today's plans. Is there anything that fails either test?",
    remember: "If it is not right, do not do it.",
  },
  {
    id: "d14",
    passageId: "zeno-dl-7-23",
    principle: "Listen twice as much as you speak.",
    question:
      "In today's most important conversation, what would it look like to truly meet Zeno's ratio?",
    remember: "Two ears, one mouth.",
  },
  {
    id: "d15",
    passageId: "marcus-5-20",
    principle: "The obstacle changes the assignment, not the goal.",
    question:
      "What is blocking your plan right now — and what virtue is it inviting you to practice instead?",
    remember: "What impedes action can advance it.",
  },
  {
    id: "d16",
    passageId: "seneca-letters-71",
    principle: "Name the harbor before judging the wind.",
    question:
      "What harbor are you making for? Does today's busyness actually sail toward it?",
    remember: "No wind is right for a ship without a port.",
  },
  {
    id: "d17",
    passageId: "epictetus-ench-8",
    principle: "Stop arguing with what has already happened.",
    question:
      "What settled fact are you still litigating? What would accepting it free you to do today?",
    remember: "Wish things to be as they are; then act.",
  },
  {
    id: "d18",
    passageId: "marcus-7-59",
    principle: "Dig inward before reaching outward.",
    question:
      "When you need steadiness today, what will you reach for first?",
    remember: "The fountain is within, if you will dig.",
  },
  {
    id: "d19",
    passageId: "seneca-letters-7",
    principle: "Character is contagious — curate your company.",
    question:
      "What company — people or feeds — shaped you most this week? In which direction?",
    remember: "After this company, am I better or coarser?",
  },
  {
    id: "d20",
    passageId: "epictetus-ench-17",
    principle: "You did not choose the role; you choose the performance.",
    question:
      "Which unchosen role will you occupy today — and what would playing it excellently look like?",
    remember: "Act well the part that is given.",
  },
  {
    id: "d21",
    passageId: "marcus-2-14",
    principle: "The only life at stake is the present one.",
    question:
      "How much of today's worry concerns a life you do not yet possess?",
    remember: "You can only lose the present.",
  },
  {
    id: "d22",
    passageId: "musonius-fragment-51",
    principle: "Price each choice by what endures, not what passes.",
    question:
      "In a decision you face, what will remain of each option after the toil or pleasure fades?",
    remember: "The toil passes; the good endures.",
  },
  {
    id: "d23",
    passageId: "epictetus-ench-33",
    principle: "Spend words like money.",
    question:
      "What kind of comment will you not make today — and what will you say instead, if anything?",
    remember: "Mostly silence; otherwise, few words.",
  },
  {
    id: "d24",
    passageId: "marcus-8-47",
    principle: "The judgment can be revised now, not later.",
    question:
      "What painful verdict are you carrying that you could re-examine this morning?",
    remember: "It is in your power to wipe out the judgment now.",
  },
  {
    id: "d25",
    passageId: "cleanthes-hymn",
    principle: "Walk willingly where you would otherwise be dragged.",
    question:
      "What inevitability are you resisting? What does walking it well — rather than being dragged — look like?",
    remember: "The road is walked either way.",
  },
  {
    id: "d26",
    passageId: "seneca-shortness-1",
    principle: "Life is long enough, if it is invested.",
    question:
      "What are you postponing until 'things settle down'? What piece of it fits inside today?",
    remember: "Things do not settle down. Begin.",
  },
  {
    id: "d27",
    passageId: "epictetus-ench-10",
    principle: "Every difficulty arrives matched to one of your powers.",
    question:
      "What is today's hardest thing — and which capacity has it come to train?",
    remember: "Ask what power you have for turning it to use.",
  },
  {
    id: "d28",
    passageId: "marcus-10-16",
    principle: "Stop describing the good person; be one.",
    question:
      "What have you been planning or discussing that you could simply begin today?",
    remember: "No more talk about what a good person is like.",
  },
  {
    id: "d29",
    passageId: "modern-attention",
    principle: "Guard the doorway to your judgments.",
    question:
      "Who chose the first ten things you looked at today? What would choosing for yourself look like tomorrow morning?",
    remember: "Attention is the frontier of the citadel.",
  },
  {
    id: "d30",
    passageId: "modern-citadel",
    principle: "Build the wall before the siege.",
    question:
      "If a real test arrived this afternoon, how much wall have you built? What stone will you lay this morning?",
    remember: "Every ordinary morning is masonry.",
  },
  {
    id: "d31",
    passageId: "marcus-4-7",
    principle: "Remove the verdict and the harm goes with it.",
    question:
      "What complaint of 'I have been harmed' are you carrying — and what remains of it once the opinion is set aside?",
    remember: "Take away the complaint, and the harm is taken away.",
  },
  {
    id: "d32",
    passageId: "marcus-7-61",
    principle: "Train for the wrestler's art, not the dancer's.",
    question:
      "What surprise is most likely to test your balance today — and what does standing firm look like?",
    remember: "Stand ready for the sudden and unexpected.",
  },
  {
    id: "d33",
    passageId: "marcus-9-6",
    principle: "Three present-tense things are enough.",
    question:
      "Clear judgment, useful action, acceptance — which of the three needs your attention most today?",
    remember: "That is enough.",
  },
  {
    id: "d34",
    passageId: "marcus-11-18",
    principle: "Anger costs more than the offense.",
    question:
      "Where is anger currently billing you more than the original wrong did?",
    remember: "Run the accounting before the reply.",
  },
  {
    id: "d35",
    passageId: "seneca-letters-5",
    principle: "Hope and fear are the same suspense.",
    question:
      "What outcome holds your calm hostage today — and what part of it do you actually steer?",
    remember: "Live here, not in the verdict.",
  },
  {
    id: "d36",
    passageId: "seneca-letters-2",
    principle: "Depth requires staying.",
    question:
      "What one idea, person, or task deserves your whole attention today, instead of a hurried visit?",
    remember: "Everywhere means nowhere.",
  },
  {
    id: "d37",
    passageId: "chrysippus-dl-7-87",
    principle: "Go with the grain of how things actually work.",
    question:
      "Where are you planning around how things ought to behave instead of how you've observed them to behave?",
    remember: "Live according to experience, not wishes.",
  },
  {
    id: "d38",
    passageId: "marcus-5-1",
    principle: "Rise for the work only a human being can do.",
    question:
      "What is the work only you can do today — the thing you would rise for without being asked?",
    remember: "You were not made for the blankets.",
  },
  {
    id: "d39",
    passageId: "marcus-4-49",
    principle: "Be the promontory, not the wave's argument.",
    question:
      "What wave is breaking on you right now — and what second sentence have you been adding after it?",
    remember: "The rock stands, and the water calms around it.",
  },
  {
    id: "d40",
    passageId: "marcus-6-21",
    principle: "Being corrected is a repair, not a defeat.",
    question:
      "Where might you be wrong right now — and who could show you, if you let them?",
    remember: "Truth never injured anyone.",
  },
  {
    id: "d41",
    passageId: "epictetus-ench-15",
    principle: "Behave as at a banquet: take, release, wait.",
    question:
      "Which dish are you leaning toward across the table — and what would waiting with decency look like?",
    remember: "Do not detain what passes on.",
  },
  {
    id: "d42",
    passageId: "epictetus-disc-2-18",
    principle: "Every act is a vote for who does it again.",
    question:
      "Which habit will today's actions feed — and is it one you want stronger?",
    remember: "There are no one-offs.",
  },
  {
    id: "d43",
    passageId: "seneca-letters-3",
    principle: "Deliberate at the door; trust wholly past it.",
    question:
      "Who is stuck in your doorway — vetted enough to be admitted, but not yet trusted with your whole confidence?",
    remember: "Regard him as loyal, and you make him loyal.",
  },
  {
    id: "d44",
    passageId: "seneca-letters-18",
    principle: "Rehearse the feared condition and let reality reprice it.",
    question:
      "Which fear could you sample deliberately this month — and what do you suspect the experiment would show?",
    remember: "Is this the condition that I feared?",
  },
  {
    id: "d45",
    passageId: "seneca-providence-5",
    principle: "Misfortune is the assay, not the accusation.",
    question:
      "What is your current fire — and what is it revealing that the easy months could not?",
    remember: "Fire tries gold.",
  },
];

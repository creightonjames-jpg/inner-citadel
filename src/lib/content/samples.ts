import type { WeeklyReview } from "@/lib/types";

/**
 * Sample insight cards shown in the Insights area before the user has
 * enough of their own data. Always clearly labeled as examples.
 */
export interface SampleInsight {
  id: string;
  title: string;
  body: string;
}

export const SAMPLE_INSIGHTS: SampleInsight[] = [
  {
    id: "si-01",
    title: "Most practiced virtue",
    body: "Temperance appears in 14 of your last 21 reflections — usually around evening screen time. Your restraint drills are concentrated after 8pm.",
  },
  {
    id: "si-02",
    title: "Virtue you reach for least",
    body: "Courage was selected only twice this month, both times before difficult conversations — and both commitments were kept.",
  },
  {
    id: "si-03",
    title: "Mood trend",
    body: "Evenings marked 'steady' have doubled since you began the morning practice. 'Strained' entries cluster on days the morning reflection was skipped.",
  },
  {
    id: "si-04",
    title: "Most common challenge",
    body: "Frustration is your most frequent reset trigger (8 of 13 resets), and it is almost always work-related, almost always mid-afternoon.",
  },
  {
    id: "si-05",
    title: "A recurring concern",
    body: "The word 'deadline' has appeared in 9 journal entries this month — always paired with sleep. Your reflections keep connecting the two before you do.",
  },
  {
    id: "si-06",
    title: "Commitment completion",
    body: "You have kept 71% of morning commitments. The kept ones are concrete ('call Dana at 2pm'); the missed ones are abstract ('be more patient').",
  },
  {
    id: "si-07",
    title: "Consistency",
    body: "You have reflected 18 of the last 21 days. Your longest run is 11 days, and weekends are your most fragile point.",
  },
  {
    id: "si-08",
    title: "A pattern worth examining",
    body: "Anger resets almost always mention the same meeting. The trigger may be structural, not personal — a scheduling problem wearing a person's face.",
  },
  {
    id: "si-09",
    title: "What your gratitude points to",
    body: "Of your last 20 gratitude notes, 16 name people and 0 name possessions. Your own entries argue that relationships are your real wealth.",
  },
  {
    id: "si-10",
    title: "Growth evidence",
    body: "In week one, your evening reviews described what others did. This week, 80% describe what you chose. The camera has turned around.",
  },
];

/**
 * 4 complete example weekly reviews — used in onboarding previews and
 * as the empty-state sample in the Weekly Review screen.
 * All clearly labeled as fictional samples.
 */
export const SAMPLE_WEEKLY_REVIEWS: WeeklyReview[] = [
  {
    id: "sample-w1",
    weekOf: "sample",
    keyMoments:
      "Held steady through Tuesday's budget confrontation without raising your voice. Skipped Thursday's reflection during travel — and noticed the difference by Friday afternoon.",
    recurringChallenges:
      "Frustration with the same colleague appeared three times, each time about interruptions in meetings, never about the work itself.",
    progress:
      "Three of four difficult moments this week got a pause before a response. A month ago that number was zero.",
    virtuesPracticed: ["temperance", "justice"],
    commitmentsKept: 5,
    commitmentsTotal: 7,
    pattern:
      "Your hardest hours are consistently 3–5pm. Every reset this week happened in that window. This may be a fatigue problem wearing a philosophy costume.",
    principle: "The greatest remedy for anger is delay.",
    suggestedVirtue: "temperance",
    letter:
      "This week you were tested in the same place three times, and you passed twice. That ratio is the practice working — not the absence of tests, which was never on offer. Next week, guard the afternoon: your judgment is a different instrument at 4pm than at 9am, and knowing that is wisdom, not weakness.",
    editedByUser: false,
    createdAt: "sample",
  },
  {
    id: "sample-w2",
    weekOf: "sample",
    keyMoments:
      "Began the project you had been planning for six weeks — badly, on purpose, Monday at 7am. Sent the apology you had been drafting in your head since last month.",
    recurringChallenges:
      "Anxiety about the review cycle surfaced in five of seven evening entries, always as tomorrow's problem, never as today's.",
    progress:
      "The word 'they' is giving way to the word 'I' in your evening reviews. You are describing your choices now, not other people's behavior.",
    virtuesPracticed: ["courage", "wisdom"],
    commitmentsKept: 6,
    commitmentsTotal: 7,
    pattern:
      "You keep concrete commitments and drop abstract ones. 'Call Sam at noon' happens; 'be more present' evaporates. The pattern suggests how to write next week's commitments.",
    principle: "No more talk about what a good person is like. Be one.",
    suggestedVirtue: "courage",
    letter:
      "Six weeks of planning ended this Monday with thirty rough minutes of beginning — and the rough minutes accomplished what the polished plans could not. Note the lesson in your own data: you do not need better plans, you need earlier starts. The apology, too, cost less than the drafting of it. Most feared things do.",
    editedByUser: false,
    createdAt: "sample",
  },
  {
    id: "sample-w3",
    weekOf: "sample",
    keyMoments:
      "A hard loss midweek — and you still showed up to Thursday's obligations, which took more than anyone watching understood. Gratitude entries continued every night, shorter but unbroken.",
    recurringChallenges:
      "Grief arrived in waves at unstructured moments — the commute, the kitchen — never during work hours, which suggests the busyness is holding something at bay.",
    progress:
      "You wrote 'it happened, and having-happened cannot be taken' in Wednesday's entry, unprompted. The practice is becoming your own voice.",
    virtuesPracticed: ["courage"],
    commitmentsKept: 3,
    commitmentsTotal: 5,
    pattern:
      "Your entries this week are gentlest with others and hardest on yourself. The compassion is flowing in only one direction — worth examining whether the standard you hold is one you would impose on a friend in your position.",
    principle: "What was good in what you lost is not erased. It happened.",
    suggestedVirtue: "courage",
    letter:
      "This was not a week for progress and it did not need to be. You kept the thread — shorter entries, but every night — and the thread is what matters in weeks like this. Reflection is for improvement, not punishment, and this week it was for neither: it was for company. Let it be that.",
    editedByUser: false,
    createdAt: "sample",
  },
  {
    id: "sample-w4",
    weekOf: "sample",
    keyMoments:
      "Completed every morning and evening reflection for the first full week. Used the reset twice — once before responding to Saturday's email, which you then did not send at all.",
    recurringChallenges:
      "Impatience with slow processes at work appeared four times. Each entry blames the process; none yet asks what the waiting could be used for.",
    progress:
      "First full week, and the streak is real — but more telling is Saturday: an unsent email is the most concrete evidence yet that the pause is installed.",
    virtuesPracticed: ["temperance", "wisdom", "justice"],
    commitmentsKept: 7,
    commitmentsTotal: 7,
    pattern:
      "Perfect completion this week — watch that the practice serves the life rather than the record. A missed day treated as a catastrophe would prove the streak has become the master.",
    principle: "Everything has two handles. Carry it by the bearable one.",
    suggestedVirtue: "wisdom",
    letter:
      "Seven for seven, and one unsent email that says more than the seven. This week the practice moved from the app into your hands. Next week will offer a day when reflecting feels pointless — that day is the actual examination, and it is worth deciding now, in advance, what you will do with it.",
    editedByUser: false,
    createdAt: "sample",
  },
];

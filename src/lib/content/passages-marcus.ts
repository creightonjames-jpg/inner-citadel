import type { Passage } from "@/lib/types";

const LONG = "Translated by George Long (1862), lightly modernized";

/**
 * Marcus Aurelius — Meditations.
 * All passages follow George Long's public-domain translation,
 * with archaic pronouns modernized. Paraphrases are labeled.
 */
export const MARCUS_PASSAGES: Passage[] = [
  {
    id: "marcus-2-1",
    philosopher: "marcus",
    text: "Begin the morning by saying to yourself: I shall meet with the busybody, the ungrateful, arrogant, deceitful, envious, unsocial. All these things happen to them by reason of their ignorance of what is good and evil.",
    source: "Meditations, Book 2, §1",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "Marcus is not being cynical — he is rehearsing. By expecting difficult people before the day begins, he removes their power to surprise him. The insult that you saw coming lands differently from the one that ambushes you. And the second half matters just as much: people behave badly out of ignorance, not because they woke up intending to wound you specifically.",
    historicalContext:
      "Marcus wrote the Meditations as private notes to himself, likely during military campaigns on the Danube frontier. This passage opens Book 2, written 'among the Quadi' — he was an emperor at war, preparing each morning to govern people who would test him.",
    modernExample:
      "Before a meeting you expect to be contentious, take thirty seconds to name what might happen: someone will interrupt, someone will take credit, someone will resist the plan. When it happens, you nod inwardly instead of flaring. You planned for this.",
    reflectionQuestion:
      "Who is most likely to test your patience today — and can you decide now how you want to meet them?",
    themes: ["relationships", "anger", "discipline"],
    virtues: ["justice", "temperance"],
  },
  {
    id: "marcus-4-7",
    philosopher: "marcus",
    text: "Take away your opinion, and there is taken away the complaint, 'I have been harmed.' Take away the complaint, 'I have been harmed,' and the harm is taken away.",
    source: "Meditations, Book 4, §7",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "This is the core Stoic move: between an event and your suffering sits a judgment — 'this is bad for me' — and that judgment is yours to keep or discard. Marcus is not denying that events happen. He is pointing out that 'harm' is a verdict, and you are the judge.",
    historicalContext:
      "The idea descends directly from Epictetus, whose Discourses Marcus studied closely. Book 4 was likely written in Carnuntum, a legionary fortress on the Danube, amid plague and war — circumstances that gave the exercise real weight.",
    modernExample:
      "A colleague's curt email reads as disrespect. Strip the verdict away and what remains is: a short email, written quickly, by a busy person. The sting was in your reading, not in the pixels.",
    reflectionQuestion:
      "What verdict have you passed recently that added suffering the facts alone did not contain?",
    themes: ["control", "adversity"],
    virtues: ["wisdom"],
  },
  {
    id: "marcus-5-16",
    philosopher: "marcus",
    text: "Such as are your habitual thoughts, such also will be the character of your mind; for the soul is dyed by the thoughts.",
    source: "Meditations, Book 5, §16",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "Thoughts are not weightless. Repeated often enough, they become the color of the mind itself — the way a cloth takes on dye through repeated dipping. Marcus is telling himself to choose carefully what he rehearses, because rehearsal becomes character.",
    historicalContext:
      "Dyeing was a slow, deliberate craft in the ancient world — expensive purple dye required many immersions. Marcus's readers would have felt the metaphor's weight: character, like color, is built through repetition, not single moments.",
    modernExample:
      "If your last thought before sleep is a replay of grievances, you are dyeing the soul grievance-colored. Ending the day by naming one thing done well is not naïve positivity — it is choosing the dye.",
    reflectionQuestion:
      "What thought have you been dipping your mind into most often this week?",
    themes: ["discipline", "control"],
    virtues: ["wisdom", "temperance"],
  },
  {
    id: "marcus-6-6",
    philosopher: "marcus",
    text: "The best way of avenging yourself is not to become like the wrongdoer.",
    source: "Meditations, Book 6, §6",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "Revenge promises satisfaction and delivers resemblance. The person who wrongs you sets a trap: respond in kind, and you become what you resent. Marcus reframes victory — the win is refusing the transformation.",
    historicalContext:
      "As emperor, Marcus had absolute power to punish. He was noted by ancient historians for clemency, including toward the family of Avidius Cassius, a general who declared himself emperor in a revolt against Marcus in AD 175.",
    modernExample:
      "Someone talks over you and takes credit in a meeting. The reflex is to diminish them back. The stronger move is to stay exactly who you were before they did it — generous, precise, unbothered — which is also, inconveniently for them, the more commanding presence in the room.",
    reflectionQuestion:
      "Where are you being invited to become what you resent?",
    themes: ["anger", "relationships", "justice"],
    virtues: ["justice", "temperance"],
  },
  {
    id: "marcus-7-59",
    philosopher: "marcus",
    text: "Look within. Within is the fountain of good, and it will ever bubble up, if you will ever dig.",
    source: "Meditations, Book 7, §59",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "The good you are looking for — steadiness, clarity, contentment — is not delivered by circumstances. It is a spring under your own ground, and it requires digging: attention, practice, honest review. The fountain is reliable; the digging is the variable.",
    historicalContext:
      "Springs and wells carried real significance in the Roman world — a reliable water source meant a settlement could survive independent of fortune. Marcus turns the image inward: self-sufficiency of the soul.",
    modernExample:
      "On a hard day the instinct is to reach outward — scroll, snack, vent. The Stoic instinct is to reach inward first: five quiet minutes asking 'what do I actually control here?' often produces more relief than an hour of distraction.",
    reflectionQuestion:
      "When you need steadiness, do you reach outward or dig inward first?",
    themes: ["control", "discipline"],
    virtues: ["wisdom"],
  },
  {
    id: "marcus-10-16",
    philosopher: "marcus",
    text: "No longer talk at all about the kind of man that a good man ought to be, but be such.",
    source: "Meditations, Book 10, §16",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "Marcus catches himself theorizing and cuts it short. Philosophy that stays conversational is a hobby; philosophy that changes the next hour of behavior is a practice. The rebuke is gentle but total: stop describing the destination and walk.",
    historicalContext:
      "Stoics were sensitive to the charge of hypocrisy — teachers who lectured on virtue while living otherwise. Epictetus made the same point with a metaphor: sheep don't vomit up grass to show the shepherd how much they ate; they digest it into wool and milk.",
    modernExample:
      "It is easier to read a second book about deep work than to close the tabs and do one hour of it. The reading feels like progress. Only the hour is.",
    reflectionQuestion:
      "What have you been describing or planning that you could simply begin today?",
    themes: ["discipline", "work"],
    virtues: ["courage", "wisdom"],
  },
  {
    id: "marcus-4-3",
    philosopher: "marcus",
    text: "Men seek retreats for themselves — houses in the country, seashores, mountains. But this is altogether a mark of the most common sort of men, for it is in your power whenever you choose to retire into yourself. For nowhere does a man retire with more quiet or more freedom from trouble than into his own soul.",
    source: "Meditations, Book 4, §3",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "This is the source of the 'inner citadel' idea: a fortified place you carry with you. Marcus is not against vacations — he is against the belief that peace lives somewhere else. If your calm depends on a location, it belongs to the location, not to you.",
    historicalContext:
      "Wealthy Romans famously escaped to villas in Campania. Marcus, who could have had any retreat in the empire, spent his last years in army camps — and wrote that the truest retreat required no travel at all. The philosopher Pierre Hadot later took 'the inner citadel' as the title of his study of the Meditations.",
    modernExample:
      "Waiting on a delayed flight, you can be a hostage of the departures board, or you can spend twenty minutes in the most portable retreat there is. Same gate, different country.",
    reflectionQuestion:
      "Where do you believe your peace is stored — and could you move it somewhere you always are?",
    themes: ["control", "discipline", "change"],
    virtues: ["wisdom", "temperance"],
  },
  {
    id: "marcus-8-47",
    philosopher: "marcus",
    text: "If you are pained by any external thing, it is not this thing that disturbs you, but your own judgment about it. And it is in your power to wipe out this judgment now.",
    source: "Meditations, Book 8, §47",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "The word 'now' carries the passage. Not after therapy, not once the situation resolves — the judgment can be examined and revised in this moment, because it is happening in the only place you fully govern.",
    historicalContext:
      "Book 8 continues the practical drills of the later Meditations. Marcus repeats this exercise in different words dozens of times — evidence that he treated it as a skill requiring endless rehearsal, not an insight to have once.",
    modernExample:
      "Stuck in traffic and fuming: the traffic is external; 'this is ruining my evening' is the judgment. Erase it, and you are simply a person sitting in a car with twenty unexpected minutes.",
    reflectionQuestion:
      "What judgment could you wipe out right now — not later, now?",
    themes: ["control", "adversity", "anger"],
    virtues: ["wisdom"],
  },
  {
    id: "marcus-12-17",
    philosopher: "marcus",
    text: "If it is not right, do not do it; if it is not true, do not say it.",
    source: "Meditations, Book 12, §17",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "Twelve words that remove most moral complexity. Not 'weigh the stakeholders,' not 'consider the optics' — a two-question filter applied before action and speech. Its power is its speed: you almost always already know the answer.",
    historicalContext:
      "This appears in the final book of the Meditations, written near the end of Marcus's life. The late books compress decades of practice into short imperatives — the notes of a man who no longer needs the long argument.",
    modernExample:
      "Asked to 'soften' a report so the numbers look better: if the softened version is not true, do not say it. The filter has already ruled; everything after that is negotiating with yourself.",
    reflectionQuestion:
      "Is there anything on today's calendar that fails one of these two tests?",
    themes: ["justice", "work", "leadership"],
    virtues: ["justice", "courage"],
  },
  {
    id: "marcus-7-61",
    philosopher: "marcus",
    text: "The art of life is more like the wrestler's art than the dancer's, in respect of this: that it should stand ready and firm to meet onsets which are sudden and unexpected.",
    source: "Meditations, Book 7, §61",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "A dancer performs a routine she has chosen; a wrestler answers moves he did not choose. Marcus says life is the second kind of art. Training for it means practicing balance under surprise, not perfecting a choreography that assumes cooperation.",
    historicalContext:
      "Wrestling was central to Greek education — the palaestra was as basic as the classroom. Stoics loved athletic metaphors because they cast philosophy as training (askēsis), something done daily with resistance, not merely believed.",
    modernExample:
      "You can plan the presentation, but not the projector failing, the key stakeholder leaving early, or the question you didn't prepare for. The skill worth training is the recovery, not just the routine.",
    reflectionQuestion:
      "What sudden 'onset' knocked you off balance recently — and what would standing firm have looked like?",
    themes: ["adversity", "change", "discipline"],
    virtues: ["courage"],
  },
  {
    id: "marcus-2-14",
    philosopher: "marcus",
    text: "Though you were going to live three thousand years, and as many times ten thousand years, still remember that no man loses any other life than this which he now lives, nor lives any other than this which he now loses.",
    source: "Meditations, Book 2, §14",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "You cannot lose the past — it is already spent. You cannot lose the future — it is not yours yet. All anyone ever possesses, or ever forfeits, is the present moment. This is meant to be steadying: the thing you must protect is small, and it is here.",
    historicalContext:
      "Memento mori — the practice of remembering death — was not morbid to the Stoics but clarifying. Seneca, Epictetus, and Marcus all used mortality as a lens for pruning trivia from the day.",
    modernExample:
      "Anxiety about a distant outcome — the diagnosis, the reorg, next year — borrows a life you do not yet own. The only life actually at stake right now is the next hour, which is usually manageable.",
    reflectionQuestion:
      "How much of today's worry concerns a life you do not yet possess?",
    themes: ["mortality", "control"],
    virtues: ["wisdom"],
  },
  {
    id: "marcus-5-20",
    philosopher: "marcus",
    text: "The mind converts and changes every hindrance to its activity into an aid; and so that which is a hindrance is made a furtherance to an act, and that which is an obstacle on the road helps us on this road.",
    source: "Meditations, Book 5, §20",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "Often quoted today as 'the obstacle is the way.' The claim is precise: obstacles block a particular plan, but they cannot block the project of acting well — because every obstacle is fresh material for patience, ingenuity, or courage. The mind repurposes what stops it.",
    historicalContext:
      "Marcus's reign was a catalogue of obstacles: the Antonine plague, floods of the Tiber, constant frontier wars, a usurping general. The passage reads less like theory than like his job description.",
    modernExample:
      "The funding falls through. The plan is blocked; the practice is not — the situation now demands resourcefulness and calm under pressure, which is exactly the work. The obstacle changed the assignment, not the goal.",
    reflectionQuestion:
      "What is currently blocking your plan — and what virtue is it inviting you to practice instead?",
    themes: ["adversity", "change", "work"],
    virtues: ["courage", "wisdom"],
  },
  {
    id: "marcus-9-6",
    philosopher: "marcus",
    text: "Your present opinion founded on understanding, and your present conduct directed to social good, and your present disposition of contentment with everything which happens — that is enough.",
    source: "Meditations, Book 9, §6",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "Three things, all in the present tense: think clearly, act for others, accept what happens. Marcus calls this 'enough' — a complete life, available every single day, requiring no particular luck. It is one of the most compact summaries of the whole philosophy.",
    historicalContext:
      "The triad maps onto the three Stoic disciplines that Epictetus taught: the discipline of assent (judgment), of action (justice), and of desire (acceptance) — a structure Pierre Hadot showed runs throughout the Meditations.",
    modernExample:
      "A good day does not require the deal closing or the inbox reaching zero. Judged by Marcus's three tests — saw clearly, helped somebody, accepted the parts that went sideways — many ordinary days turn out to have been good ones.",
    reflectionQuestion:
      "By these three measures — clear judgment, useful action, acceptance — how was your yesterday?",
    themes: ["control", "gratitude", "work"],
    virtues: ["wisdom", "justice", "temperance"],
  },
  {
    id: "marcus-11-18",
    philosopher: "marcus",
    text: "Consider how much more pain is brought on us by the anger and vexation caused by such acts than by the acts themselves.",
    source: "Meditations, Book 11, §18",
    rendering: "Original paraphrase, following George Long (1862)",
    paraphrase: true,
    interpretation:
      "Book 11, section 18 is Marcus's longest treatment of anger — ten distinct arguments against it. This is the most practical: run the accounting honestly, and the rage usually costs more than the offense. The offense took a moment; the anger takes the whole afternoon.",
    historicalContext:
      "Stoics treated anger as the most dangerous passion because it feels justified while it burns. Seneca devoted an entire treatise, De Ira, to dismantling it, calling anger 'brief insanity.'",
    modernExample:
      "The driver who cut you off cost you two seconds. Replaying it at dinner costs you the dinner. The math is rarely close.",
    reflectionQuestion:
      "What has your anger cost you this week, compared to what the original offenses cost?",
    themes: ["anger", "relationships"],
    virtues: ["temperance", "justice"],
  },
];

import type { Passage } from "@/lib/types";

const LONG = "Translated by George Long (1862), lightly modernized";
const LONG_E = "Translated by George Long (1877), lightly modernized";
const GUMMERE = "Translated by Richard M. Gummere (1917–25), lightly modernized";
const STEWART = "Translated by Aubrey Stewart (1900), lightly modernized";

/** Passages added in the v2 content expansion. */
export const NEW_PASSAGES: Passage[] = [
  {
    id: "marcus-5-1",
    philosopher: "marcus",
    text: "In the morning, when you rise unwillingly, let this thought be present: I am rising to the work of a human being. Why then am I dissatisfied, if I am going to do the things for which I exist, and for which I was brought into the world? Or was I made to lie under the blankets and keep myself warm?",
    source: "Meditations, Book 5, §1",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "The emperor of Rome argued with his blankets like everyone else. His counter-move was not discipline for its own sake but a question of identity: there is work only a human being can do — judging clearly, acting justly — and the bed offers none of it. He even answers the obvious objection: yes, rest is necessary; but nature sets a measure to it, and you have usually met the measure.",
    historicalContext:
      "Book 5 opens with this passage, and its honesty is the point: the Meditations are not a sage's pronouncements but a man's arguments with himself, written to be re-read on the mornings the argument needed making again.",
    modernExample:
      "The snooze button is a small philosophical event. The question that beats it is not 'am I still tired?' — the answer is always yes — but 'what am I for?' Nobody was made for the third snooze.",
    reflectionQuestion:
      "What is the work only you can do today — the thing you would rise for without being asked?",
    themes: ["discipline", "work"],
    virtues: ["courage", "temperance"],
  },
  {
    id: "marcus-4-49",
    philosopher: "marcus",
    text: "Be like the promontory against which the waves continually break: it stands firm, and tames the fury of the water around it. 'Unhappy am I because this has happened to me?' Not so — but happy am I, though this has happened to me, because I continue free from pain, neither crushed by the present nor fearing the future.",
    source: "Meditations, Book 4, §49",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "The rock does not stop the sea; it stops the sea from mattering. Marcus then performs the exact judgment-swap the image teaches: the event stays, the sentence about the event is rewritten. 'This happened to me' is fact. 'Therefore I am unhappy' is an addition — and the addition is the only part in your keeping.",
    historicalContext:
      "Marcus goes on to add a test he used often: whatever has happened, ask whether it prevents you from being just, generous, honest, and self-controlled. If not, it has not actually touched the part of you that matters.",
    modernExample:
      "The reorg is announced, the diagnosis lands, the deal dies. The wave is real. The practice is the second sentence — most people write 'and so this season is ruined' without noticing they were the author.",
    reflectionQuestion:
      "What wave is currently breaking on you — and what second sentence have you been writing after it?",
    themes: ["adversity", "control", "change"],
    virtues: ["courage", "wisdom"],
  },
  {
    id: "marcus-6-21",
    philosopher: "marcus",
    text: "If any man is able to convince me and show me that I do not think or act right, I will gladly change; for I seek the truth, by which no man was ever injured. But he is injured who abides in his error and ignorance.",
    source: "Meditations, Book 6, §21",
    rendering: LONG,
    paraphrase: false,
    interpretation:
      "Being corrected feels like losing; Marcus re-scores the game. If the criticism is right, you have been handed a free repair to your thinking — the only real injury was the error you were living in. This flips the economics of every disagreement: the person who proves you wrong has done you a favor no flatterer ever will.",
    historicalContext:
      "Marcus credits his adoptive father Antoninus, and his teacher Rusticus, with modeling exactly this — a ruler who let himself be corrected was rare enough that Marcus lists it among the things he owed the gods.",
    modernExample:
      "In the meeting where your plan gets picked apart, there are two available identities: the owner of the plan, or the seeker of the right answer. Only one of them can win when the criticism is correct.",
    reflectionQuestion:
      "When were you last shown to be wrong — and did you respond as the plan's owner or as truth's ally?",
    themes: ["relationships", "leadership", "reputation"],
    virtues: ["wisdom", "justice"],
  },
  {
    id: "epictetus-ench-15",
    philosopher: "epictetus",
    text: "Remember that you must behave in life as at a banquet. Something is carried round and comes to you? Stretch out your hand and take a portion with decency. It passes on? Do not detain it. It has not yet come? Do not project your desire toward it, but wait till it is opposite you.",
    source: "Enchiridion, §15",
    rendering: LONG_E,
    paraphrase: false,
    interpretation:
      "Three manners for three situations: receive what arrives without grabbing, release what leaves without clutching, and wait for what has not come without leaning. Epictetus applies it to children, spouses, offices, wealth — everything at the table is being carried round, and none of it is yours to detain. The whole discipline of desire, staged as etiquette.",
    historicalContext:
      "Roman banquets were highly ordered affairs where dishes circulated among reclining guests — grabbing across the table marked you instantly. Epictetus turns table manners into metaphysics: fortune is the host, and composure is the only conduct worthy of a guest.",
    modernExample:
      "The promotion cycle is the dish being carried round. Leaning — refreshing the announcement page, campaigning, sulking — changes nothing about the dish and everything about the guest. Take it with decency when it stops at you; let it pass with the same face.",
    reflectionQuestion:
      "What dish are you currently leaning toward across the table — and what would waiting with decency look like?",
    themes: ["control", "wealth", "discipline"],
    virtues: ["temperance"],
  },
  {
    id: "epictetus-disc-2-18",
    philosopher: "epictetus",
    text: "Every habit and faculty is maintained and increased by the corresponding actions: the habit of walking by walking, the habit of running by running. If you would be a reader, read; if a writer, write. When you have been angry, know that not only has this evil befallen you, but that you have also increased the habit — you have added fuel to the fire.",
    source: "Discourses, Book 2, ch. 18",
    rendering: LONG_E,
    paraphrase: false,
    interpretation:
      "Nothing you do is only what it is; every act is also a vote for the kind of person who does it again. This cuts both ways and compounds both ways: each pause strengthens the pauser, each outburst trains the eruptor. Epictetus removes the comforting idea of the one-off — there are no one-offs in a nervous system.",
    historicalContext:
      "This is the classical statement of what modern psychology rediscovered as habit formation. Epictetus's remedy follows in the same chapter: count the days — 'if you have gone thirty days without anger, sacrifice to the gods' — the ancient world's streak tracker.",
    modernExample:
      "Checking the phone at the red light is not one check; it is a rep. So is not checking. The question in any small moment is never 'does this matter?' but 'what am I training?'",
    reflectionQuestion:
      "Which habit did you add fuel to yesterday — and which one will today's actions feed?",
    themes: ["discipline", "anger", "change"],
    virtues: ["temperance", "courage"],
  },
  {
    id: "seneca-letters-3",
    philosopher: "seneca",
    text: "Ponder for a long time whether you shall admit a given person to your friendship; but when you have decided to admit him, welcome him with all your heart and soul. Speak as boldly with him as with yourself. Regard him as loyal, and you will make him loyal.",
    source: "Letters to Lucilius, Letter 3, §2",
    rendering: GUMMERE,
    paraphrase: false,
    interpretation:
      "Seneca diagnoses two opposite errors: trusting everyone, which spends intimacy like small change, and trusting no one, which starves it. His sequence is the cure — slow at the door, total past it. The last line adds a mechanism: trust is not only a verdict about a person but an instruction to them. People tend to become what they are treated as.",
    historicalContext:
      "The letter was prompted by Lucilius calling someone 'friend' in the casual sense while asking Seneca not to share things with him — the ancient equivalent of a 500-connection network with no one to call at 2am.",
    modernExample:
      "Half-trusting a colleague — delegating the task but shadowing every step — reliably produces the half-trustworthy behavior it fears. Vet slowly; then hand over the whole thing, visibly.",
    reflectionQuestion:
      "Who in your life is stuck in the doorway — vetted enough to be admitted, but not yet welcomed with your whole confidence?",
    themes: ["relationships", "leadership"],
    virtues: ["justice", "wisdom"],
  },
  {
    id: "seneca-letters-18",
    philosopher: "seneca",
    text: "Set aside a certain number of days during which you shall be content with the scantiest and cheapest fare, with coarse and rough dress, saying to yourself the while: 'Is this the condition that I feared?'",
    source: "Letters to Lucilius, Letter 18, §5–6",
    rendering: GUMMERE,
    paraphrase: false,
    interpretation:
      "Fear of loss rules people who have never audited the loss. Seneca's exercise is empirical: run the feared condition as a brief experiment — plain food, plain clothes, no comforts — and let the body discover what the imagination inflated. The finding is almost always the same: the condition is an inconvenience, not a catastrophe. And a person who has verified this is very hard to threaten.",
    historicalContext:
      "Seneca — one of Rome's richest men — wrote this during Saturnalia, the December festival of feasting, arguing that the best time to practice scarcity is when indulgence is easiest. Even he admitted the irony; the practice, he insisted, was precisely for people with much to lose.",
    modernExample:
      "A weekend lived deliberately cheap — plain meals, no purchases, no upgrades — quietly renegotiates your relationship with the salary, the title, and every 'what if I lost it.' Voluntary discomfort is insurance priced in days.",
    reflectionQuestion:
      "Which feared condition could you rehearse for a day this month — and what do you suspect the experiment would actually show?",
    themes: ["wealth", "adversity", "discipline"],
    virtues: ["courage", "temperance"],
  },
  {
    id: "seneca-providence-5",
    philosopher: "seneca",
    text: "Fire tries gold; misfortune tries brave men.",
    source: "On Providence, ch. 5",
    rendering: STEWART,
    paraphrase: false,
    interpretation:
      "The essay asks why bad things happen to good people, and this is the center of Seneca's answer: hardship is not evidence against a good life but the assay of one. Gold is not harmed by the fire that proves it. The claim is not that suffering is pleasant — it is that untested virtue is unverified, and the test is the only certificate there is.",
    historicalContext:
      "De Providentia was addressed to the same Lucilius as the letters. Its examples are Romans who met ruin well — Rutilius in exile, Regulus tortured, Cato at Utica — a gallery arguing that the worst days of good people are their credentials.",
    modernExample:
      "Anyone can look patient, honest, and steady in a good quarter. The layoff, the illness, the public failure — that is the fire, and what walks out of it is simply the truth about what the calm years had built.",
    reflectionQuestion:
      "What is your current fire — and what is it revealing that the easy months could not?",
    themes: ["adversity", "courage"],
    virtues: ["courage"],
  },
];

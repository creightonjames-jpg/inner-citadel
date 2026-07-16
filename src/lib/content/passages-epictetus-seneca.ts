import type { Passage } from "@/lib/types";

const LONG_E = "Translated by George Long (1877), lightly modernized";
const CARTER = "Translated by Elizabeth Carter (1758), lightly modernized";
const GUMMERE = "Translated by Richard M. Gummere (1917–25), lightly modernized";
const STEWART = "Translated by Aubrey Stewart (1900), lightly modernized";

export const EPICTETUS_PASSAGES: Passage[] = [
  {
    id: "epictetus-ench-1",
    philosopher: "epictetus",
    text: "Of things, some are in our power, and others are not. In our power are opinion, movement toward a thing, desire, aversion — in a word, whatever are our own acts. Not in our power are the body, property, reputation, offices — in a word, whatever are not our own acts.",
    source: "Enchiridion, §1",
    rendering: LONG_E,
    paraphrase: false,
    interpretation:
      "The first sentence of the Stoic handbook, and the foundation of everything else. The inventory is stark: your judgments, intentions, and responses are yours; nearly everything else — including your body and your reputation — is not. Misery, Epictetus argues, is mostly a filing error: treating the second category as if it were the first.",
    historicalContext:
      "The Enchiridion ('handbook' — literally 'ready at hand') was compiled by Epictetus's student Arrian around AD 125. Epictetus was born enslaved in Hierapolis and lamed, tradition says, by a cruel master — a man with unusual authority to speak about what cannot be controlled.",
    modernExample:
      "You control the quality of the application, not the hiring decision. You control the honesty of the conversation, not how it is received. Sorting each worry into its correct column, before acting, is the entire first discipline.",
    reflectionQuestion:
      "Of everything weighing on you today, which items are truly your own acts?",
    themes: ["control"],
    virtues: ["wisdom"],
  },
  {
    id: "epictetus-ench-5",
    philosopher: "epictetus",
    text: "Men are disturbed not by the things which happen, but by the opinions about the things.",
    source: "Enchiridion, §5",
    rendering: LONG_E,
    paraphrase: false,
    interpretation:
      "The most quoted line in Stoicism, and the seed of modern cognitive therapy. Events arrive neutral; opinion assigns them their charge. Epictetus's own example is death — 'terrible' only because we judge it so, since it appeared no different to Socrates. The practical upshot: when disturbed, hunt for the opinion, not the event.",
    historicalContext:
      "Albert Ellis and Aaron Beck, founders of cognitive behavioral therapy, both credited this passage directly. Ellis kept a paraphrase of it at the center of Rational Emotive Behavior Therapy from the 1950s onward.",
    modernExample:
      "'The meeting was a disaster' is an opinion. 'Two stakeholders raised objections' is what happened. The disaster lives in the first sentence, and only the first sentence is optional.",
    reflectionQuestion:
      "Name something disturbing you today — then separate what happened from what you have concluded about it.",
    themes: ["control", "adversity"],
    virtues: ["wisdom"],
  },
  {
    id: "epictetus-ench-8",
    philosopher: "epictetus",
    text: "Seek not that the things which happen should happen as you wish; but wish the things which happen to be as they are, and you will have a tranquil flow of life.",
    source: "Enchiridion, §8",
    rendering: LONG_E,
    paraphrase: false,
    interpretation:
      "Not resignation — realignment. You still act, plan, and strive; what changes is the demand that outcomes obey you. The Stoics called the goal euroia biou, a 'good flow of life,' and the obstruction is almost always the same: arguing with what has already happened.",
    historicalContext:
      "The Stoics used the image of a dog tied to a moving cart: it can trot alongside willingly or be dragged. The cart moves either way. The choice is not about the direction of events but about the manner of accompanying them.",
    modernExample:
      "The flight is cancelled. One traveler spends the layover litigating reality; another rebooks, finds dinner, and calls home. Same facts, different flow.",
    reflectionQuestion:
      "What already-settled fact are you still arguing with?",
    themes: ["control", "change", "adversity"],
    virtues: ["wisdom", "temperance"],
  },
  {
    id: "epictetus-ench-43",
    philosopher: "epictetus",
    text: "Everything has two handles: the one by which it may be borne, the other by which it may not. If your brother acts unjustly, do not lay hold of the act by that handle, but rather by this — that he is your brother, that he was brought up with you; and thus you will lay hold of the thing by that handle by which it can be borne.",
    source: "Enchiridion, §43",
    rendering: LONG_E,
    paraphrase: false,
    interpretation:
      "Every situation offers multiple true descriptions, and you choose which one to grip. 'He wronged me' and 'he is my brother' can both be accurate; only one of them lets you carry the situation without being cut. Choosing the bearable handle is not denial — both handles are real.",
    historicalContext:
      "Epictetus taught in Nicopolis, a Greek city where his lectures drew students from across the empire, including future officials. His examples stay domestic — brothers, dinner parties, small insults — because he believed philosophy is proven at that scale.",
    modernExample:
      "'My teenager was disrespectful' has a second handle: 'my teenager is fifteen, and fifteen-year-olds test limits with the people they feel safest with.' Both true. One carryable.",
    reflectionQuestion:
      "What difficult situation are you gripping by its unbearable handle — and what is the other handle?",
    themes: ["relationships", "adversity", "anger"],
    virtues: ["justice", "wisdom"],
  },
  {
    id: "epictetus-ench-10",
    philosopher: "epictetus",
    text: "On every occasion of anything befalling you, remember to turn to yourself and inquire what power you have for turning it to use.",
    source: "Enchiridion, §10",
    rendering: LONG_E,
    paraphrase: false,
    interpretation:
      "Epictetus goes on to give examples: if you see an attractive person, you will find self-restraint; if pain, endurance; if insult, patience. Every difficulty arrives pre-matched to a capacity. The exercise is to ask, at the moment of impact, which one this situation has come to train.",
    historicalContext:
      "This is the Stoic doctrine of 'appropriate use of impressions' in miniature. Epictetus compared difficulties to the training partners a wrestler is assigned — you do not pick them, but they are precisely what make you strong.",
    modernExample:
      "A harsh review of your work arrives. Turn inward and take inventory: patience, yes; discrimination — the ability to sort the two useful points from the noise — also yes. The review came matched to those powers.",
    reflectionQuestion:
      "What is today's hardest thing, and which of your capacities has it arrived to exercise?",
    themes: ["adversity", "discipline"],
    virtues: ["courage", "temperance"],
  },
  {
    id: "epictetus-ench-33",
    philosopher: "epictetus",
    text: "Be for the most part silent, or speak merely what is necessary, and in few words.",
    source: "Enchiridion, §33",
    rendering: CARTER,
    paraphrase: false,
    interpretation:
      "Section 33 is Epictetus's rulebook for daily conduct, and it begins with the mouth. Most regret is spoken. Silence is not timidity here — it is the deliberate conservation of judgment, refusing to spend words on gossip, complaint, and opinions nobody asked for.",
    historicalContext:
      "Elizabeth Carter, who made this translation in 1758, was one of the most learned women of her century — she taught herself nine languages, and her Epictetus remained the standard English version for over a hundred years.",
    modernExample:
      "In most meetings there is a comment that would merely display cleverness and a comment that would move the decision. The practice is noticing the difference before speaking, not after.",
    reflectionQuestion:
      "What did you say recently that the day would have been better without?",
    themes: ["discipline", "relationships", "reputation"],
    virtues: ["temperance"],
  },
  {
    id: "epictetus-disc-1-24",
    philosopher: "epictetus",
    text: "It is difficulties which show what men are. Therefore when a difficulty falls upon you, remember that God, like a trainer of wrestlers, has matched you with a rough young man.",
    source: "Discourses, Book 1, ch. 24",
    rendering: LONG_E,
    paraphrase: false,
    interpretation:
      "Difficulty is a revelation, not an interruption — it shows what your practice has actually produced. And the pairing is deliberate: hard situations are sparring partners scaled to your ability. Epictetus adds, 'that you may become an Olympic conqueror; but it is not accomplished without sweat.'",
    historicalContext:
      "Epictetus lectured extemporaneously; the Discourses are his student Arrian's transcriptions, preserving the live, combative style of the classroom — challenges thrown at students, imagined objectors shouted down.",
    modernExample:
      "Anyone can be patient in an easy quarter. The difficult client, the missed target, the reorg — that is the actual examination, and it is the only one whose grade you keep.",
    reflectionQuestion:
      "What is your current 'rough young man' — and what is it revealing about your training so far?",
    themes: ["adversity", "courage", "work"],
    virtues: ["courage"],
  },
  {
    id: "epictetus-ench-17",
    philosopher: "epictetus",
    text: "Remember that you are an actor in a play of such a kind as the author may choose: if short, of a short one; if long, of a long one. For this is your duty, to act well the part that is given to you; but to select the part belongs to another.",
    source: "Enchiridion, §17",
    rendering: LONG_E,
    paraphrase: false,
    interpretation:
      "You did not choose your era, your body, your family, or most of your circumstances — the casting was done without consulting you. What remains entirely yours is the quality of the performance. This division rescues enormous energy: none spent auditioning for other lives, all spent playing this one well.",
    historicalContext:
      "Theater was the mass medium of the ancient world, and actors were assigned roles by lot or by the playwright. The Stoics returned often to this image; the 'role ethics' of the philosopher Panaetius built an entire moral framework from it.",
    modernExample:
      "Caring for an aging parent is a part almost nobody auditions for. The role cannot be reassigned; the performance — patient or resentful, present or checked-out — is the only script you write.",
    reflectionQuestion:
      "Which of your current roles did you not choose — and what would playing it excellently look like this week?",
    themes: ["change", "relationships", "work"],
    virtues: ["justice", "courage"],
  },
];

export const SENECA_PASSAGES: Passage[] = [
  {
    id: "seneca-letters-13",
    philosopher: "seneca",
    text: "There are more things likely to frighten us than there are to crush us; we suffer more often in imagination than in reality.",
    source: "Letters to Lucilius, Letter 13, §4",
    rendering: GUMMERE,
    paraphrase: false,
    interpretation:
      "Seneca is auditing fear. Most of what we dread arrives never, or arrives smaller than advertised — yet the imagined version is suffered in full, sometimes nightly, in advance. His advice later in the letter: do not be miserable before it is necessary, since the crisis you rehearse may never require the performance.",
    historicalContext:
      "Seneca wrote the 124 letters to his friend Lucilius, a Roman official in Sicily, during his final years after retiring from Nero's court — a retirement he knew might end with a death sentence. It eventually did, in AD 65.",
    modernExample:
      "The awaited test result, the performance review, the 'we need to talk' message: tally how many hours of suffering each one billed you in advance, versus what the actual event cost. Imagination almost always overcharges.",
    reflectionQuestion:
      "What are you currently suffering in advance — and what would it mean to wait for reality before paying?",
    themes: ["adversity", "control"],
    virtues: ["courage", "wisdom"],
  },
  {
    id: "seneca-letters-7",
    philosopher: "seneca",
    text: "Associate with those who will make a better man of you. Welcome those whom you yourself can improve. The process is mutual; for men learn while they teach.",
    source: "Letters to Lucilius, Letter 7, §8",
    rendering: GUMMERE,
    paraphrase: false,
    interpretation:
      "Letter 7 is about crowds — Seneca had just come from the games, and felt himself coarsened by the mob's appetite for blood. His remedy is curation: character is contagious in both directions, so choose your company as deliberately as your diet, and note that teaching is not a one-way transaction.",
    historicalContext:
      "The 'games' Seneca describes were midday executions staged as entertainment. His revulsion at them is one of the earliest surviving critiques of spectacle violence — and his conclusion is not political reform but personal exposure management.",
    modernExample:
      "Your feeds are your associates now. An hour of outrage-bait is an hour spent in poor company. The Stoic move is not a digital detox slogan; it is Seneca's older question — after this company, am I better or coarser?",
    reflectionQuestion:
      "Who — or what — did you associate with most this week, and in which direction is it shaping you?",
    themes: ["relationships", "discipline"],
    virtues: ["wisdom", "temperance"],
  },
  {
    id: "seneca-letters-71",
    philosopher: "seneca",
    text: "When a man does not know what harbour he is making for, no wind is the right wind.",
    source: "Letters to Lucilius, Letter 71, §3",
    rendering: GUMMERE,
    paraphrase: false,
    interpretation:
      "Lucilius keeps writing to ask about individual decisions, and Seneca finally names the real problem: you cannot evaluate winds — opportunities, offers, advice — without first fixing the destination. For the Stoics the harbor was settled: a character you are not ashamed of. Every choice can then be measured against it.",
    historicalContext:
      "Sailing metaphors saturate Seneca's letters; Mediterranean shipping was the visible infrastructure of Roman life, and its dependence on favorable winds made it a natural image for fortune and purpose.",
    modernExample:
      "The job offer is 'a great opportunity' — for what? Toward some harbors it is a strong tailwind; toward others it is a well-paid detour. The offer cannot be judged until the harbor is named.",
    reflectionQuestion:
      "If someone watched your last month of choices, what harbor would they guess you are making for?",
    themes: ["work", "discipline", "wealth"],
    virtues: ["wisdom"],
  },
  {
    id: "seneca-letters-5",
    philosopher: "seneca",
    text: "Cease to hope, and you will cease to fear. Both belong to a soul that is in suspense, to a soul in a state of anxiety through looking into the future.",
    source: "Letters to Lucilius, Letter 5, §7–8 (Seneca, quoting Hecato)",
    rendering: GUMMERE,
    paraphrase: false,
    interpretation:
      "The pairing sounds bleak until you see the mechanism: hope and fear are the same posture — leaning out of the present, staking your peace on an outcome you do not control. Seneca is not against goals. He is against living in suspense, where every unresolved future holds your calm hostage.",
    historicalContext:
      "Seneca credits the line to Hecato of Rhodes, a Stoic of the previous century whose works are now lost — one of many places where the surviving Stoics preserve fragments of their predecessors.",
    modernExample:
      "Refreshing the tracking page, the poll, the inbox: hoping and fearing are physically identical behaviors. The alternative is not indifference but placing your attention on the part you steer.",
    reflectionQuestion:
      "Where are you currently living in suspense — and what part of that situation is actually yours to steer today?",
    themes: ["control", "adversity", "wealth"],
    virtues: ["temperance", "wisdom"],
  },
  {
    id: "seneca-letters-1",
    philosopher: "seneca",
    text: "Nothing, Lucilius, is ours, except time. Hold every hour in your grasp; lay hold of today's task, and you will not need to depend so much upon tomorrow's.",
    source: "Letters to Lucilius, Letter 1, §2–3",
    rendering: GUMMERE,
    paraphrase: false,
    interpretation:
      "The very first letter of the collection is about time, and its accounting is uncomfortable: we guard money jealously and hand out hours to anyone who asks. Seneca's ledger has three columns — time snatched away, stolen, and simply leaking out — and the leak, he says, is the shameful one.",
    historicalContext:
      "Seneca was among the wealthiest men in Rome, which sharpens rather than undercuts the point: he had everything replaceable in abundance and wrote his opening letter about the one asset that is not.",
    modernExample:
      "A bank statement gets reviewed monthly; the time statement never does. Where did Tuesday go? The Stoic practice of evening review is, among other things, an audit of the only non-renewable account.",
    reflectionQuestion:
      "If today's hours appeared on a statement tonight, which charges would you dispute?",
    themes: ["mortality", "discipline", "work"],
    virtues: ["temperance", "wisdom"],
  },
  {
    id: "seneca-shortness-1",
    philosopher: "seneca",
    text: "It is not that we have a short space of time, but that we waste much of it. Life is long enough for the highest achievements, if it were all well invested.",
    source: "On the Shortness of Life, ch. 1",
    rendering: "After Aubrey Stewart (1900); lightly modernized",
    paraphrase: false,
    interpretation:
      "The complaint 'life is short' gets returned to sender. Length is not the problem; leakage is. Seneca's essay catalogues the ways people spend decades rehearsing to live — waiting for retirement, for the project to end, for things to settle — while the actual living stays perpetually scheduled for later.",
    historicalContext:
      "Written around AD 49, addressed to Paulinus, the official in charge of Rome's grain supply — a man buried in administration. Seneca's advice to him was, eventually, to claim some of his own life back from his inbox. Little has changed.",
    modernExample:
      "'When things calm down' is the modern rendering of the disease Seneca diagnosed. Things do not calm down. The week you are inside right now is the material life is made of.",
    reflectionQuestion:
      "What are you postponing until 'things settle down' — and what small piece of it could happen this week?",
    themes: ["mortality", "work", "discipline"],
    virtues: ["wisdom", "courage"],
  },
  {
    id: "seneca-anger-2-29",
    philosopher: "seneca",
    text: "The greatest remedy for anger is delay.",
    source: "On Anger, Book 2, ch. 29",
    rendering: STEWART,
    paraphrase: false,
    interpretation:
      "Anger's power depends on speed — it demands action while the blood is up, because it cannot survive inspection. Seneca's remedy asks for no willpower at the peak, only a pause. Beg this of anger, he says: that it wait. If the cause is just, the response will still be available tomorrow; if not, delay is the only thing that will reveal it.",
    historicalContext:
      "De Ira, written for Seneca's brother Novatus, is the ancient world's most complete anatomy of rage — three books analyzing its physiology, its excuses, and its cures, drawing on courtroom and palace life Seneca knew firsthand.",
    modernExample:
      "The draft reply written in heat and sent in the morning is a different document — usually shorter, occasionally unsent. The overnight version is the accurate one; the midnight version was dictated by the anger, not by you.",
    reflectionQuestion:
      "What response are you currently being rushed into — and what would a deliberate delay cost, honestly?",
    themes: ["anger", "discipline", "relationships"],
    virtues: ["temperance"],
  },
  {
    id: "seneca-letters-2",
    philosopher: "seneca",
    text: "Everywhere means nowhere. When a person spends all his time in foreign travel, he ends by having many acquaintances, but no friends. And the same thing must hold true of men who seek intimate acquaintance with no single author, but visit them all in a hasty and hurried manner.",
    source: "Letters to Lucilius, Letter 2, §2",
    rendering: GUMMERE,
    paraphrase: false,
    interpretation:
      "Seneca's advice on reading is advice on everything: depth requires staying. He tells Lucilius to linger with a few master works and each day 'digest' one idea thoroughly rather than sampling everything. Restless variety, in books or in life, produces acquaintance without nourishment.",
    historicalContext:
      "Books in Seneca's Rome were papyrus rolls, expensive and hand-copied; a private library was serious wealth. His warning against skimming many authors was written for people with perhaps a few dozen books — it lands rather harder on people with infinite tabs.",
    modernExample:
      "Forty browser tabs, six half-finished books, three abandoned courses. The Stoic alternative is almost embarrassingly simple: one idea, held all day, actually applied once.",
    reflectionQuestion:
      "What one idea encountered this week deserves a second, slower visit?",
    themes: ["discipline", "work", "change"],
    virtues: ["temperance", "wisdom"],
  },
];

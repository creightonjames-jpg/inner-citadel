import type { Passage } from "@/lib/types";

/**
 * Early Stoa, Musonius Rufus, and modern applications.
 * Musonius survives mainly through Cora Lutz's 1947 translation, which is
 * not public domain — so his entries here are clearly-labeled original
 * paraphrases of the underlying Greek lectures, never presented as quotation.
 */
export const OTHER_PASSAGES: Passage[] = [
  {
    id: "musonius-lecture-6",
    philosopher: "musonius",
    text: "Virtue is not theoretical knowledge alone — it is practical, like medicine or music. The doctor and the musician must not only master the principles of their art but train themselves to act according to them. So too the person who wants to be good must not only learn the lessons; they must practice them, with sweat, in daily life.",
    source: "Lectures, VI ('On Training'), as preserved by Stobaeus",
    rendering: "Original paraphrase of the Greek; not a direct quotation",
    paraphrase: true,
    interpretation:
      "Musonius dismantles the idea that reading philosophy is doing philosophy. His comparison is deliberate: nobody calls you a musician for owning theory books. Stoicism, on this view, is a performance art — the practice sessions are your ordinary days, and there is no other rehearsal space.",
    historicalContext:
      "Musonius Rufus was called 'the Roman Socrates.' He was exiled twice by emperors — once to the waterless island of Gyaros — and taught through it. Epictetus was his student, and Musonius's insistence on practice over theory saturates everything Epictetus later taught.",
    modernExample:
      "A year of reading about patience is outweighed by one Tuesday of actually being patient with a difficult customer. The app you are using right now is only useful if it changes what happens after you close it.",
    reflectionQuestion:
      "Where in your life are you studying the theory of a virtue instead of running its drills?",
    themes: ["discipline", "work"],
    virtues: ["wisdom", "courage"],
  },
  {
    id: "musonius-fragment-51",
    philosopher: "musonius",
    text: "If you accomplish something good with toil, the toil passes quickly, but the good endures. If you do something shameful for pleasure, the pleasure passes quickly, but the shame endures.",
    source: "Fragment 51, as quoted by Aulus Gellius, Attic Nights 16.1",
    rendering: "Original paraphrase of the Greek; not a direct quotation",
    paraphrase: true,
    interpretation:
      "A durability test for decisions. Both effort and pleasure are temporary; what differs is the residue each leaves behind. Musonius asks you to price the decision by its permanent component, not its passing one — a complete decision framework in two sentences.",
    historicalContext:
      "Aulus Gellius, a Roman writer of the second century, recorded that this saying was repeated to him in his youth and that he treasured it his whole life — one of the few fragments of Musonius preserved with a story of its actual effect on a listener.",
    modernExample:
      "The hard workout and the skipped one both stop mattering physically within days — but only one of them compounds. The same accounting applies to the awkward honest conversation versus the comfortable evasion.",
    reflectionQuestion:
      "In a choice you face now, what will remain of each option after the effort or pleasure has faded?",
    themes: ["discipline", "adversity"],
    virtues: ["temperance", "courage"],
  },
  {
    id: "zeno-dl-7-23",
    philosopher: "zeno",
    text: "The reason why we have two ears and only one mouth is that we may listen the more and talk the less.",
    source: "Reported in Diogenes Laertius, Lives of Eminent Philosophers, 7.23",
    rendering: "Translated by R. D. Hicks (1925)",
    paraphrase: false,
    interpretation:
      "Zeno's arithmetic of attention. The founder of the school reportedly said this to a young man who was talking too much. Beneath the wit is a Stoic priority: judgment is fed by intake — observation, listening — and starved by broadcast. You cannot assess an impression you talked over.",
    historicalContext:
      "Zeno arrived in Athens around 312 BC after — by one ancient account — being shipwrecked, and later called the shipwreck his good fortune, since it led him to philosophy. He taught at the Stoa Poikile, the 'painted porch,' which gave Stoicism its name.",
    modernExample:
      "In a tense conversation, count your conversational 'ears and mouth' honestly: minutes spent understanding their position versus minutes spent producing your own. Zeno's ratio is rarely met, and almost always helps.",
    reflectionQuestion:
      "In your most important relationship right now, is your listening-to-speaking ratio anywhere near two to one?",
    themes: ["relationships", "discipline", "leadership"],
    virtues: ["temperance", "wisdom"],
  },
  {
    id: "cleanthes-hymn",
    philosopher: "cleanthes",
    text: "Lead me, O Zeus, and thou, O Destiny, the way that I am bid by you to go: to follow I am ready. If I choose not, I make myself a wretch — and still must follow.",
    source: "Cleanthes, quoted by Epictetus in Enchiridion, §53",
    rendering: "Translated by George Long (1877), lightly modernized",
    paraphrase: false,
    interpretation:
      "Four lines the Stoics used as a daily prayer. The logic is in the last line: the path will be walked either way — willingness is the only variable actually on offer. Cooperating with necessity is not defeat; it is the difference between walking and being dragged.",
    historicalContext:
      "Cleanthes was a boxer who came to Athens and paid for his philosophy studies by hauling water at night. He led the Stoa for over thirty years after Zeno's death. Epictetus told his students to keep these lines 'ready at hand' — they close the Enchiridion.",
    modernExample:
      "The restructuring is happening whether you rage or not. The Stoic question is never 'do I approve?' but 'given this, how do I walk it well?' Same road; entirely different traveler.",
    reflectionQuestion:
      "What inevitable thing are you currently being dragged by, that you could choose instead to walk?",
    themes: ["change", "adversity", "control"],
    virtues: ["courage", "wisdom"],
  },
  {
    id: "chrysippus-dl-7-87",
    philosopher: "chrysippus",
    text: "Living virtuously is equal to living in accordance with experience of the actual course of nature; for our individual natures are parts of the nature of the whole universe.",
    source: "Chrysippus, On Ends, Book 1, as reported in Diogenes Laertius 7.87–88",
    rendering: "Translated by R. D. Hicks (1925), lightly condensed",
    paraphrase: false,
    interpretation:
      "Chrysippus grounds ethics in realism: to live well is to live in accord with how things actually work — human nature included. Fighting reality's grain, pretending people or facts are other than they are, is on this view the definition of vice. Study how things go; then go with the grain of the good.",
    historicalContext:
      "Chrysippus wrote over 700 works and was said to have saved the Stoa: 'If Chrysippus had not existed, neither would the Stoa.' Almost everything he wrote is lost; his system survives through quotations in later authors like Diogenes Laertius.",
    modernExample:
      "Planning a project around how long tasks should take, or how people should behave, is living against the experience of nature. Build from observed reality — actual velocities, actual habits — and virtue and effectiveness turn out to share a foundation.",
    reflectionQuestion:
      "Where are you currently planning around how things ought to work instead of how you have observed them to work?",
    themes: ["control", "work", "change"],
    virtues: ["wisdom"],
  },
  {
    id: "modern-attention",
    philosopher: "modern",
    text: "The Stoics guarded their judgments; we must also guard the doorway to them. Attention is the modern frontier of the citadel — whoever directs your attention directs your impressions, and whoever directs your impressions is halfway to directing you.",
    source: "Modern application — on attention",
    rendering: "Original — written for The Inner Citadel",
    paraphrase: false,
    interpretation:
      "Epictetus taught the examination of impressions one at a time, as they arrived. He never faced an industry engineered to deliver ten thousand impressions a day, each optimized to bypass examination. The classical discipline still works, but it now begins earlier: at the choice of what you allow in front of your eyes at all.",
    historicalContext:
      "This extends Enchiridion §1 and Seneca's Letter 7 (on crowds) to the attention economy. The Stoics' 'guard the ruling faculty' becomes, in practice, curation of feeds, notifications, and inputs — exposure management as a moral practice.",
    modernExample:
      "Checking the phone before getting out of bed hands the first judgment of the day to an algorithm. The Stoic alternative is unglamorous: your own first impression — a page, a sentence, an intention — before anyone else's.",
    reflectionQuestion:
      "Who chose the first ten things you looked at today — you, or someone with something to sell?",
    themes: ["discipline", "control", "change"],
    virtues: ["temperance", "wisdom"],
  },
  {
    id: "modern-citadel",
    philosopher: "modern",
    text: "The inner citadel is not a place you retreat to when life goes wrong. It is a fortification you build every ordinary morning, stone by stone, so that it is already standing on the day the siege arrives.",
    source: "Modern application — on the inner citadel",
    rendering: "Original — written for The Inner Citadel",
    paraphrase: false,
    interpretation:
      "The image comes from Marcus Aurelius (Meditations 4.3 and 8.48), who wrote that a mind free of passions is 'a citadel' — the strongest place a person can hold. The modern addition is only about timing: fortifications are useless if construction begins when the enemy is visible. Daily practice is the masonry.",
    historicalContext:
      "The phrase 'inner citadel' was fixed in modern usage by the French scholar Pierre Hadot, whose 1992 study of Marcus Aurelius took it as its title. Hadot argued that ancient philosophy was a set of 'spiritual exercises' — practices, not doctrines — which is the premise of this entire app.",
    modernExample:
      "The person who is calm in the emergency was not lucky; they had rehearsed being calm in a hundred non-emergencies. Every morning reflection is a stone. None of them feel decisive. All of them are.",
    reflectionQuestion:
      "If a siege arrived this afternoon — bad news, a crisis, a loss — how much wall have you actually built?",
    themes: ["discipline", "adversity", "control"],
    virtues: ["courage", "wisdom", "temperance"],
  },
];

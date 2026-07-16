import type { ResetExercise } from "@/lib/types";

/**
 * 20 in-the-moment reset exercises — two per challenge.
 * Each guides the same five-step arc: pause → facts → control → virtue → action.
 */
export const RESET_EXERCISES: ResetExercise[] = [
  // ---- Anger ----
  {
    id: "r-anger-1",
    challenge: "anger",
    title: "The delay",
    reframe:
      "Anger needs speed to survive. It is demanding that you act while the blood is up, because it cannot withstand inspection. You do not need to win this moment — you only need to slow it down.",
    controlHint:
      "You control your next sentence and your next hour. You do not control what they did — that is already in the past.",
    virtue: "temperance",
    action:
      "Decide the earliest time you will respond — not now. Write the response then, as the person you want to be.",
    passageId: "seneca-anger-2-29",
  },
  {
    id: "r-anger-2",
    challenge: "anger",
    title: "The accounting",
    reframe:
      "Run the honest math: what did the offense actually cost you, and what is the anger about to cost you? The offense took a moment. The anger is asking for your whole afternoon.",
    controlHint:
      "The size of your response is fully yours. The other person's ignorance or bad day is not.",
    virtue: "justice",
    action:
      "Respond to the act, not the person — one factual sentence about what happened and what you need, nothing about who they are.",
    passageId: "marcus-11-18",
  },
  // ---- Anxiety ----
  {
    id: "r-anxiety-1",
    challenge: "anxiety",
    title: "The advance bill",
    reframe:
      "You are being billed now for suffering that may never be delivered. Most of what we dread arrives never, or smaller than advertised. Refuse to pay in advance.",
    controlHint:
      "You control preparation — one concrete step today. You do not control the outcome, the timing, or other people's decisions.",
    virtue: "courage",
    action:
      "Name the single most useful preparatory step and do it within the hour. Then deliberately set the matter down until new facts arrive.",
    passageId: "seneca-letters-13",
  },
  {
    id: "r-anxiety-2",
    challenge: "anxiety",
    title: "The only life at stake",
    reframe:
      "The anxiety concerns a life you do not yet possess. The only life actually at stake right now is the next hour — and the next hour is almost always manageable.",
    controlHint:
      "You control this hour: your attention, your breathing, the next small task. The future belongs to fortune until it becomes the present.",
    virtue: "wisdom",
    action:
      "Choose one small, ordinary task and do it with full attention — the dishes, a walk, one email. Anchor in the hour you actually own.",
    passageId: "marcus-2-14",
  },
  // ---- Frustration ----
  {
    id: "r-frustration-1",
    challenge: "frustration",
    title: "The changed assignment",
    reframe:
      "The obstacle has blocked your plan, not your practice. The situation now demands patience or ingenuity — which means the assignment has changed, not the goal.",
    controlHint:
      "You control your next attempt and your standard of conduct while blocked. You do not control the obstacle's existence.",
    virtue: "courage",
    action:
      "Write down what the obstacle now makes possible or necessary — then take the first step of the revised plan.",
    passageId: "marcus-5-20",
  },
  {
    id: "r-frustration-2",
    challenge: "frustration",
    title: "The wrestler's stance",
    reframe:
      "You prepared a dance and life sent a wrestling match. That is not a failure of preparation — it is the normal shape of things. The skill being tested now is recovery, not choreography.",
    controlHint:
      "You control your balance and your next move. You do not control the surprise itself — it has already happened.",
    virtue: "temperance",
    action:
      "Lower the standard from 'perfect' to 'steady': identify the minimum good outcome still available and move toward it.",
    passageId: "marcus-7-61",
  },
  // ---- Criticism ----
  {
    id: "r-criticism-1",
    challenge: "criticism",
    title: "The two-part sort",
    reframe:
      "Somewhere in the criticism there may be something useful; around it there is noise. Your task is not to feel better — it is to sort. Take the useful part like a free consultant's report; let the noise pass through.",
    controlHint:
      "You control what you extract and how you respond. You do not control their opinion of you — that was never in your keeping.",
    virtue: "wisdom",
    action:
      "Write down the one sentence of the criticism that might be true. Act on that sentence; discard the rest without ceremony.",
    passageId: "epictetus-ench-10",
  },
  {
    id: "r-criticism-2",
    challenge: "criticism",
    title: "The unchanged self",
    reframe:
      "The criticism is an invitation to become defensive, smaller, or bitter. The strongest response is to remain exactly who you were before it arrived — the same standards, the same generosity, the same work.",
    controlHint:
      "You control your character this afternoon. You do not control your reputation this afternoon — reputation lives in other people's minds.",
    virtue: "courage",
    action:
      "Return to the work. Do the next piece of it to your own standard, as the answer.",
    passageId: "marcus-6-6",
  },
  // ---- Disappointment ----
  {
    id: "r-disappointment-1",
    challenge: "disappointment",
    title: "The settled fact",
    reframe:
      "The outcome is now a settled fact — as fixed as the weather that already happened. Arguing with it changes nothing except your capacity to respond to it.",
    controlHint:
      "You control what happens next: the lesson taken, the adjustment made, the grace shown. You do not control the outcome — it is already in the past.",
    virtue: "wisdom",
    action:
      "Write one sentence: 'Given that this happened, the wisest next move is ___.' Then take it.",
    passageId: "epictetus-ench-8",
  },
  {
    id: "r-disappointment-2",
    challenge: "disappointment",
    title: "The other handle",
    reframe:
      "'I lost what I wanted' is one true description. There is usually another, equally true: what remains, what was learned, what this makes room for. You choose which handle to carry it by.",
    controlHint:
      "You control the description you dwell in. You do not control the event being described.",
    virtue: "temperance",
    action:
      "Name the other handle out loud or in writing — one true sentence about what remains or what opens. Carry it by that.",
    passageId: "epictetus-ench-43",
  },
  // ---- Temptation ----
  {
    id: "r-temptation-1",
    challenge: "temptation",
    title: "The durability test",
    reframe:
      "Price this choice by what endures, not what passes. The pleasure will be gone within the hour; whatever residue it leaves — pride or shame — is the part you actually keep.",
    controlHint:
      "You control the next ten minutes, which is all the temptation actually needs from you. You do not need to control forever — just now.",
    virtue: "temperance",
    action:
      "Delay by ten minutes and change your location or posture. Most urges do not survive being made to wait in a different room.",
    passageId: "musonius-fragment-51",
  },
  {
    id: "r-temptation-2",
    challenge: "temptation",
    title: "The matched power",
    reframe:
      "Epictetus taught that every temptation arrives matched to a power: this one has come to train your self-command. It is not an ambush; it is a training partner, scaled to your ability.",
    controlHint:
      "You control your response to the impression. You do not control that the impression appeared — impressions are not chosen.",
    virtue: "temperance",
    action:
      "Name the capacity being trained ('this is a self-restraint rep'), complete the rep, and note it tonight as a win.",
    passageId: "epictetus-ench-10",
  },
  // ---- Conflict ----
  {
    id: "r-conflict-1",
    challenge: "conflict",
    title: "Two ears first",
    reframe:
      "The conflict is being fed by two people producing and neither receiving. You cannot control their half. Zeno's ratio — listen twice as much as you speak — is the fastest de-escalation ever designed.",
    controlHint:
      "You control your questions, your tone, and your honesty. You do not control their reaction, their history, or their mood.",
    virtue: "justice",
    action:
      "Ask one genuine question about their position and listen to the whole answer without composing your reply.",
    passageId: "zeno-dl-7-23",
  },
  {
    id: "r-conflict-2",
    challenge: "conflict",
    title: "The brother handle",
    reframe:
      "'They wronged me' and 'this is a person I have a life with' are both true. Gripping the first handle wins arguments; gripping the second preserves the relationship the argument is happening inside of.",
    controlHint:
      "You control which description you act from. You do not control which one they act from — model, don't demand.",
    virtue: "justice",
    action:
      "Say one sentence that names the relationship before the grievance: 'We're on the same side of this; here's what I need.'",
    passageId: "epictetus-ench-43",
  },
  // ---- Uncertainty ----
  {
    id: "r-uncertainty-1",
    challenge: "uncertainty",
    title: "The suspense audit",
    reframe:
      "Hope and fear are the same posture — leaning out of the present, staking your calm on an outcome you do not steer. The suspense is optional; the waiting is not.",
    controlHint:
      "You control what you do while waiting. You do not control the verdict, the timeline, or the odds.",
    virtue: "temperance",
    action:
      "Set a specific time to next check for news, and until then place your full attention on one task you steer completely.",
    passageId: "seneca-letters-5",
  },
  {
    id: "r-uncertainty-2",
    challenge: "uncertainty",
    title: "Walk, don't be dragged",
    reframe:
      "Whatever is coming will arrive whether you brace or not. Cleanthes' prayer is blunt: the road gets walked either way — willingness is the only variable actually on offer.",
    controlHint:
      "You control your readiness and your conduct along the way. You do not control the destination's timing or shape.",
    virtue: "courage",
    action:
      "Prepare for the most likely version once, concretely — then return to today's work as someone who has prepared.",
    passageId: "cleanthes-hymn",
  },
  // ---- Loss ----
  {
    id: "r-loss-1",
    challenge: "loss",
    title: "The present possession",
    reframe:
      "Grief is love with nowhere to go, and it is not a judgment error to feel it. The Stoic addition is gentler than its reputation: what was good in what you lost is not erased — it happened, and having-happened cannot be taken.",
    controlHint:
      "You control how you honor what was lost and how you care for yourself today. You do not control the loss, and you are not asked to approve of it.",
    virtue: "courage",
    action:
      "Do one small thing that honors what was lost — a note, a call, a walk in their honor — instead of only circling the absence.",
    passageId: "marcus-2-14",
  },
  {
    id: "r-loss-2",
    challenge: "loss",
    title: "What remains",
    reframe:
      "The loss is real and its handle is heavy. Without denying it, take inventory of what remains standing: people, capacities, obligations that still want you present. The inventory is not a betrayal of grief — it is where grief gets its footing.",
    controlHint:
      "You control your attention's balance between the absence and what remains. You do not control the fact of the loss.",
    virtue: "wisdom",
    action:
      "Write down three things still standing that deserve your presence this week — and give one of them an hour today.",
    passageId: "epictetus-ench-43",
  },
  // ---- Lack of motivation ----
  {
    id: "r-motivation-1",
    challenge: "motivation",
    title: "Stop describing; begin",
    reframe:
      "Motivation is a feeling; beginning is an act. Marcus's rebuke to himself applies: no more talk about what a productive person is like. The smallest real start outweighs the best plan.",
    controlHint:
      "You control the next ten minutes of effort. You do not control whether enthusiasm shows up — it usually arrives after you start, not before.",
    virtue: "courage",
    action:
      "Choose the smallest unit of the task — one paragraph, one call, one set — and do only that. Permission to stop after.",
    passageId: "marcus-10-16",
  },
  {
    id: "r-motivation-2",
    challenge: "motivation",
    title: "The harbor check",
    reframe:
      "Flatness sometimes means fatigue — rest, then. But sometimes it means the wind has no harbor: the tasks have detached from anything you care about. Reconnect the task to the port and the wind returns.",
    controlHint:
      "You control the meaning you assign the task and the next small action. You do not control the initial feeling of flatness.",
    virtue: "wisdom",
    action:
      "Complete this sentence honestly: 'This task serves ___, which I actually care about because ___.' Then work ten minutes inside that frame.",
    passageId: "seneca-letters-71",
  },
];

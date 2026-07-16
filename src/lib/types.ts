/* ------------------------------------------------------------------ */
/*  The Inner Citadel — shared types                                   */
/* ------------------------------------------------------------------ */

export type Virtue = "wisdom" | "courage" | "justice" | "temperance";

export const VIRTUES: Virtue[] = ["wisdom", "courage", "justice", "temperance"];

export type Mood =
  | "steady"
  | "grateful"
  | "hopeful"
  | "tired"
  | "strained"
  | "heavy";

export const MOODS: { id: Mood; label: string }[] = [
  { id: "steady", label: "Steady" },
  { id: "grateful", label: "Grateful" },
  { id: "hopeful", label: "Hopeful" },
  { id: "tired", label: "Tired" },
  { id: "strained", label: "Strained" },
  { id: "heavy", label: "Heavy" },
];

export type Challenge =
  | "anger"
  | "anxiety"
  | "frustration"
  | "criticism"
  | "disappointment"
  | "temptation"
  | "conflict"
  | "uncertainty"
  | "loss"
  | "motivation";

export type Philosopher =
  | "marcus"
  | "seneca"
  | "epictetus"
  | "musonius"
  | "zeno"
  | "cleanthes"
  | "chrysippus"
  | "modern";

export type Theme =
  | "control"
  | "adversity"
  | "anger"
  | "mortality"
  | "leadership"
  | "relationships"
  | "discipline"
  | "change"
  | "work"
  | "reputation"
  | "wealth"
  | "gratitude"
  | "courage"
  | "justice";

export const THEMES: Theme[] = [
  "control",
  "adversity",
  "anger",
  "mortality",
  "leadership",
  "relationships",
  "discipline",
  "change",
  "work",
  "reputation",
  "wealth",
  "gratitude",
  "courage",
  "justice",
];

/** A verified or clearly-paraphrased classical passage. */
export interface Passage {
  id: string;
  philosopher: Philosopher;
  text: string;
  /** e.g. "Meditations, Book 5, §16" */
  source: string;
  /** e.g. "Translated by George Long (1862), lightly modernized" */
  rendering: string;
  /** true when the text is an original paraphrase rather than a translation */
  paraphrase: boolean;
  interpretation: string;
  historicalContext: string;
  modernExample: string;
  reflectionQuestion: string;
  themes: Theme[];
  virtues: Virtue[];
}

/** One day's guided morning material. */
export interface DailyReflection {
  id: string;
  passageId: string;
  principle: string; // "Today's Principle"
  question: string; // guided reflection question
  remember: string; // short line for the home screen
}

/** In-the-moment reset exercise. */
export interface ResetExercise {
  id: string;
  challenge: Challenge;
  title: string;
  /** Short reframing paragraph shown during the reset */
  reframe: string;
  /** what-is-in-your-control hint */
  controlHint: string;
  virtue: Virtue;
  /** suggested honorable next action */
  action: string;
  passageId?: string;
}

export interface WeeklyTheme {
  id: string;
  title: string;
  virtue: Virtue;
  summary: string;
  practice: string;
  passageId: string;
}

export interface VirtueChallenge {
  id: string;
  virtue: Virtue;
  title: string;
  description: string;
}

export interface JournalPrompt {
  id: string;
  text: string;
  virtue?: Virtue;
  theme?: Theme;
}

/* ------------------------------------------------------------------ */
/*  User data                                                          */
/* ------------------------------------------------------------------ */

export interface MorningEntry {
  date: string; // YYYY-MM-DD
  reflectionId: string;
  intention: string;
  inControl: string;
  outOfControl: string;
  virtue: Virtue;
  commitment: string;
  completedAt: string; // ISO
}

export interface EveningEntry {
  date: string;
  didWell: string;
  beneathValues: string;
  resisted: string;
  virtuePracticed: Virtue | null;
  lesson: string;
  tomorrow: string;
  notes: string;
  mood: Mood | null;
  gratitude: string;
  keptCommitment: boolean | null;
  completedAt: string;
}

export interface ResetEntry {
  id: string;
  date: string;
  challenge: Challenge;
  facts: string;
  inControl: string;
  virtue: Virtue;
  action: string;
  completedAt: string;
}

export interface JournalNote {
  id: string;
  date: string;
  title: string;
  body: string;
  tags: string[];
  virtue: Virtue | null;
  mood: Mood | null;
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
  /** where the note came from */
  kind: "free" | "morning" | "evening" | "reset" | "weekly";
}

export interface WeeklyReview {
  id: string;
  weekOf: string; // Monday YYYY-MM-DD
  keyMoments: string;
  recurringChallenges: string;
  progress: string;
  virtuesPracticed: Virtue[];
  commitmentsKept: number;
  commitmentsTotal: number;
  pattern: string;
  principle: string;
  suggestedVirtue: Virtue;
  letter: string;
  editedByUser: boolean;
  createdAt: string;
}

export type ReflectionDepth = "concise" | "balanced" | "deep";

export interface Settings {
  theme: "auto" | "dark" | "light";
  font: "default" | "lexend";
  textSize: "sm" | "md" | "lg" | "xl";
  reducedMotion: boolean;
  haptics: boolean;
  sound: boolean;
  depth: ReflectionDepth;
  remindersEnabled: boolean;
  morningTime: string; // "07:00"
  eveningTime: string; // "21:00"
  middayReset: boolean;
  weeklyReview: boolean;
  companionEnabled: boolean;
  name: string;
}

export interface Profile {
  onboarded: boolean;
  startedAt: string | null;
  whyStoicism: string[];
  helpWith: Challenge[];
  focusVirtue: Virtue;
  weeklyVirtue: Virtue;
  weeklyVirtueSetAt: string | null;
}

export const DEFAULT_SETTINGS: Settings = {
  theme: "auto",
  font: "default",
  textSize: "md",
  reducedMotion: false,
  haptics: true,
  sound: false,
  depth: "balanced",
  remindersEnabled: false,
  morningTime: "07:00",
  eveningTime: "21:00",
  middayReset: false,
  weeklyReview: true,
  companionEnabled: true,
  name: "",
};

export const DEFAULT_PROFILE: Profile = {
  onboarded: false,
  startedAt: null,
  whyStoicism: [],
  helpWith: [],
  focusVirtue: "wisdom",
  weeklyVirtue: "wisdom",
  weeklyVirtueSetAt: null,
};

export const VIRTUE_META: Record<
  Virtue,
  { label: string; latin: string; greek: string; short: string }
> = {
  wisdom: {
    label: "Wisdom",
    latin: "Prudentia",
    greek: "Phronēsis",
    short: "Seeing things as they are, and acting on what you see.",
  },
  courage: {
    label: "Courage",
    latin: "Fortitudo",
    greek: "Andreia",
    short: "Doing the right thing even when it costs you.",
  },
  justice: {
    label: "Justice",
    latin: "Iustitia",
    greek: "Dikaiosynē",
    short: "Giving people what they are owed — honesty, fairness, care.",
  },
  temperance: {
    label: "Temperance",
    latin: "Temperantia",
    greek: "Sōphrosynē",
    short: "Wanting the right things, in the right amounts.",
  },
};

export const CHALLENGE_META: Record<Challenge, { label: string }> = {
  anger: { label: "Anger" },
  anxiety: { label: "Anxiety" },
  frustration: { label: "Frustration" },
  criticism: { label: "Criticism" },
  disappointment: { label: "Disappointment" },
  temptation: { label: "Temptation" },
  conflict: { label: "Conflict" },
  uncertainty: { label: "Uncertainty" },
  loss: { label: "Loss" },
  motivation: { label: "Lack of motivation" },
};

export const PHILOSOPHER_META: Record<
  Philosopher,
  { name: string; dates: string; role: string }
> = {
  marcus: {
    name: "Marcus Aurelius",
    dates: "AD 121–180",
    role: "Roman emperor; wrote the Meditations to himself",
  },
  seneca: {
    name: "Seneca",
    dates: "c. 4 BC – AD 65",
    role: "Statesman and playwright; letters and essays",
  },
  epictetus: {
    name: "Epictetus",
    dates: "c. AD 50–135",
    role: "Born enslaved; taught the Discourses and Enchiridion",
  },
  musonius: {
    name: "Musonius Rufus",
    dates: "c. AD 30–100",
    role: "Roman teacher; Epictetus's teacher",
  },
  zeno: {
    name: "Zeno of Citium",
    dates: "c. 334–262 BC",
    role: "Founder of the Stoic school in Athens",
  },
  cleanthes: {
    name: "Cleanthes",
    dates: "c. 330–230 BC",
    role: "Second head of the Stoa; former boxer",
  },
  chrysippus: {
    name: "Chrysippus",
    dates: "c. 279–206 BC",
    role: "Third head of the Stoa; systematized Stoic logic",
  },
  modern: {
    name: "Modern practice",
    dates: "today",
    role: "Applications of Stoic principles to contemporary life",
  },
};

export const THEME_META: Record<Theme, string> = {
  control: "Control",
  adversity: "Adversity",
  anger: "Anger",
  mortality: "Mortality",
  leadership: "Leadership",
  relationships: "Relationships",
  discipline: "Discipline",
  change: "Change",
  work: "Work",
  reputation: "Reputation",
  wealth: "Wealth",
  gratitude: "Gratitude",
  courage: "Courage",
  justice: "Justice",
};

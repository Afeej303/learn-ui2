export type AppView =
  | 'student-home'
  | 'math-test'
  | 'history-test'
  | 'language-test'
  | 'biology-test'
  | 'score-celebration'
  | 'study-plan'
  | 'teacher-gaps'
  | 'teacher-analytics';

export type SubjectKey = 'Mathematics' | 'History' | 'Spanish' | 'Biology';

export interface SubjectCardData {
  key: SubjectKey;
  badgeLabel: string;
  badgeIcon: string;
  badgeBgClass: string;
  badgeTextClass: string;
  statusText: string;
  statusColorClass: string;
  title: string;
  description: string;
  mastery: number;
  buttonLabel: string;
  joinCode: string;
  targetView: AppView;
  isPrimaryAction?: boolean;
}

export type MathQuestionType = 'mcq' | 'apply' | 'analyze' | 'evaluate';

export interface McqOption {
  letter: string;
  text: string;
  why: string;
}

export interface SequenceStep {
  id: string;
  text: string;
}

export interface MathQuestion {
  id: string;
  type: MathQuestionType;
  number: number;
  total: number;
  bloomLabel: string;
  typeLabel: string;
  concept: string;
  stem: string;
  equation: string;
  hint: string;
  // MCQ
  options?: McqOption[];
  correctIndex?: number;
  // Apply
  promptLabel?: string;
  inputPrefix?: string;
  inputPlaceholder?: string;
  correctAnswer?: string;
  // Analyze
  sequencePool?: SequenceStep[];
  correctOrder?: string[];
  // Evaluate
  evalLines?: string[];
  correctLine?: number;
  // Generic feedback
  successWhy?: string;
  errorWhy?: string;
}

export interface HistorySourceQuestion {
  id: string;
  mode: 'source' | 'timeline';
  number: number;
  total: number;
  sourceMeta: string;
  sourceOrg: string;
  sourceTitle: string;
  quotes?: string[];
  correctQuoteIdx?: number;
  timelineEvents?: { id: string; year: string; label: string }[];
  correctTimelineOrder?: string[];
  bloomLabel: string;
  questionStem: string;
  successFeedback: string;
  errorFeedback: string;
}

export interface VocabHint {
  word: string;
  meaning: string;
}

export interface LanguageQuestion {
  id: string;
  number: number;
  total: number;
  audioSpeed: string;
  promptSentence: string;
  spokenText: string;
  bloomLabel: string;
  instruction: string;
  beforeBlank: string;
  afterBlank: string;
  wordBank: string[];
  correctWord: string;
  vocabHints: VocabHint[];
  successFeedback: string;
  errorFeedback: string;
}

export interface BiologyQuestion {
  id: string;
  mode: 'pathway' | 'lab-data';
  number: number;
  total: number;
  concept: string;
  bloomLabel: string;
  stem: string;
  diagramTitle: string;
  stages: { id: string; label: string; location: string; netAtp: string }[];
  promptQuestion: string;
  options: { id: string; label: string; detail: string; why: string }[];
  correctOptionId: string;
  labData?: { condition: string; oxygenRate: string; lactate: string }[];
}

export interface TestCompletionResult {
  subject: SubjectKey;
  unitSubtitle: string;
  unitTitle: string;
  scorePct: number;
  correctCount: number;
  totalCount: number;
  xpEarned: number;
  xpBreakdown: string;
  bestStreak: number;
  badgeTitle: string;
  durationText: string;
  summaryText: string;
  targetStudySubject: SubjectKey;
  modeLabel?: string;
}

export interface HeatmapCell {
  id: string;
  topic: string;
  bloom: 'Understand' | 'Apply' | 'Analyze' | 'Evaluate';
  title: string;
  score: number;
  description: string;
  studentsText: string;
  severity: 'good' | 'moderate' | 'warning' | 'critical';
  isDefaultSelected?: boolean;
}

export type StudentStatus = 'reteach' | 'ontrack' | 'mastered';

export interface StudentAnalyticsRecord {
  id: string;
  name: string;
  overall: number;
  product: number;
  exp: number;
  inner: number;
  understand: number;
  apply: number;
  analyze: number;
  evaluate: number;
  bloomGapLabel: string;
  bloomGapTone: 'error' | 'sun' | 'neutral' | 'success';
  missed: string;
  time: string;
  status: StudentStatus;
}

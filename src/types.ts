export interface Skill {
  slug: string;
  name: string;
  weight: number;
}

export interface Domain {
  slug: string;
  name: string;
  weight: number;
  skills?: Skill[];
}

/**
 * Bank-level completeness. "draft" means the bank is published but its
 * coverage of the blueprint is still thin, so a score off it says little
 * about exam readiness; "stable" means the coverage is there. Distinct from
 * a question's own `status`, which is about whether that item was reviewed.
 */
export type CertStatus = "draft" | "stable";

export interface Manifest {
  schemaVersion: number;
  cert: string;
  name: string;
  vendor: string;
  status: CertStatus;
  updatedAt: string;
  examUrl: string;
  contentLicense: string;
  examQuestionCount?: number;
  examDurationMinutes?: number;
  domains: Domain[];
}

export interface QuestionOption {
  id: string;
  text: string;
  hintText?: string;
}

export interface Question {
  id: string;
  cert: string;
  schemaVersion: number;
  type: "single" | "multi";
  domain: string;
  subdomain?: string;
  difficulty: "easy" | "medium" | "hard";
  status: "draft" | "reviewed";
  stem: string;
  options: QuestionOption[];
  correct: string[];
  explanation: string;
  distractorNotes?: Record<string, string>;
  sourceUrl: string;
  sourceNote: string;
  sourceCheckedAt: string;
}

export interface CertContent {
  manifest: Manifest;
  questions: Question[];
}

export type QuestionSelectionMode =
  "all" | "domain" | "random" | "weighted" | "review";

export type ReviewScope = "missed" | "bookmarked" | "missed-or-bookmarked";

export type RevealMode = "immediate" | "end";

export type SimulationPreset =
  "perfect-pass" | "realistic-pass" | "borderline-fail" | "complete-fail";

export interface QuizSelectionConfig {
  mode: QuestionSelectionMode;
  count?: number;
  domain?: string;
  reviewScope?: ReviewScope;
  /**
   * Whether to randomize the display order of options for each question.
   * Defaults to true in user sessions to prevent position memorization;
   * set to false primarily in deterministic tests.
   */
  shuffleOptions?: boolean;
}

export type TimeLimitMode = "default" | "tight" | "none";

export interface QuizConfig extends QuizSelectionConfig {
  revealMode: RevealMode;
  timeLimitMode?: TimeLimitMode;
}

export type RetakeMode = "exact" | "random" | "other" | "failed";

export interface RetakeReviewContext {
  missedQuestionIds?: readonly string[];
  bookmarkedQuestionIds?: readonly string[];
}

export interface RetakeRequest {
  mode: RetakeMode;
  attemptId: string;
  attempt?: AttemptRecord;
  reviewContext?: RetakeReviewContext;
}

export interface RetakeNavigationState {
  retake?: RetakeRequest;
}

export type AnswerMap = Record<string, string[]>;

export interface QuestionResult {
  questionId: string;
  domain: string;
  selectedOptionIds: string[];
  answered: boolean;
  isCorrect: boolean;
}

export interface DomainBreakdown {
  slug: string;
  name: string;
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  scorePercentage: number;
}

export interface QuizResults {
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  scorePercentage: number;
  questionResults: QuestionResult[];
  domainBreakdown: DomainBreakdown[];
}

export interface AttemptRecord {
  id: string;
  cert: string;
  startedAt: string;
  completedAt: string;
  config: QuizConfig;
  questionIds: string[];
  answers: AnswerMap;
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  scorePercentage: number;
  domainBreakdown: DomainBreakdown[];
  optionOrders?: Record<string, string[]>;
}

export interface PausedSession {
  cert: string;
  startedAt: string;
  pausedAt: string;
  elapsedSeconds: number;
  config: QuizConfig;
  questionIds: string[];
  questionIndex: number;
  answers: AnswerMap;
  strikethroughs: AnswerMap;
  revealedQuestionIds: string[];
  hintRevealedQuestionIds: string[];
  optionOrders?: Record<string, string[]>;
  overtimeAccepted?: boolean;
}

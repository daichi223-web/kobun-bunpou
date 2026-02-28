/**
 * Quiz and question data types.
 */

import type { TopicId } from "./topic";

export interface Question {
  id: string;
  topicId: TopicId;
  categoryId: string;
  text: string;
  /** Classical Japanese sentence with highlight markers */
  kobunSentence?: string;
  kobunSource?: string;
  choices: Choice[];
  correctIndex: number;
  explanation: string;
  hint?: string;
  referenceId?: string;
}

export interface Choice {
  text: string;
}

export type QuizPhase =
  | "challenge"   // Phase 1: no hints, no immediate feedback
  | "practice";   // Phase 3: hints available, immediate feedback

export interface QuizSession {
  topicId: TopicId;
  phase: QuizPhase;
  questions: Question[];
  answers: SessionAnswer[];
  currentIndex: number;
  startedAt: number;
}

export interface SessionAnswer {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
  answeredAt: number;
}

export interface CategoryResult {
  categoryId: string;
  label: string;
  correct: number;
  total: number;
  accuracy: number;
  /** Diagnosis level based on accuracy */
  level: "weak" | "shaky" | "ok";
}

export interface ChallengeResult {
  topicId: TopicId;
  categoryResults: CategoryResult[];
  totalCorrect: number;
  totalQuestions: number;
  accuracy: number;
}

export interface PracticeResult {
  topicId: TopicId;
  categoryResults: CategoryResult[];
  totalCorrect: number;
  totalQuestions: number;
  accuracy: number;
}

export interface ComparisonResult {
  challenge: ChallengeResult;
  practice: PracticeResult;
  improvement: number;
  categoryChanges: {
    categoryId: string;
    label: string;
    before: number;
    after: number;
    change: number;
  }[];
}

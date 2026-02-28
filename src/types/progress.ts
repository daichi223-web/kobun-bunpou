/**
 * Progress and SRS data types.
 */

import type { TopicId } from "./topic";

export interface UserProgress {
  topicProgress: Record<string, TopicProgress>;
  /** 31課ごとの進捗（新システム） */
  lessonProgress?: Record<string, MeikaiLessonProgress>;
  questionRecords: Record<string, QuestionRecord>;
  recentAnswers: RecentAnswer[];
  streakDays: number;
  lastStudiedAt: number;
}

/** 明快古典文法 31課ごとの進捗 */
export interface MeikaiLessonProgress {
  studyCompleted: boolean;
  dialogueCompleted: boolean;
  checkAccuracy: number;
  testAccuracy: number;
  lastStudiedAt: number;
}

export interface TopicProgress {
  lessonCompleted: boolean;
  lessonSectionsViewed: string[];
  challengeBestAccuracy: number;
  challengeSessionCount: number;
  categoryAccuracy: Record<string, number>;
  lastStudiedAt: number;
}

/** SM-2 spaced repetition record per question. */
export interface QuestionRecord {
  questionId: string;
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReviewAt: number;
  lastAnsweredAt: number;
}

export interface RecentAnswer {
  questionId: string;
  topicId: TopicId;
  categoryId: string;
  isCorrect: boolean;
  answeredAt: number;
}

/** Weakness tag displayed on the home screen. */
export interface WeaknessTag {
  categoryId: string;
  label: string;
  topicId: TopicId;
  accuracy: number;
  level: "weak" | "shaky" | "ok";
}

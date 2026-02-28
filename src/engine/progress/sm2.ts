/**
 * SM-2 spaced repetition algorithm — pure functions, no React dependency.
 */

import type { QuestionRecord } from "../../types/progress";

const MIN_EASE = 1.3;
const DEFAULT_EASE = 2.5;

export interface SM2Input {
  /** 0-5 quality rating. 0-2 = incorrect, 3-5 = correct with varying ease */
  quality: number;
  existing?: QuestionRecord;
}

export interface SM2Result {
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReviewAt: number;
}

/**
 * Calculate next review parameters using SM-2 algorithm.
 */
export function calculateSM2(input: SM2Input, now: number = Date.now()): SM2Result {
  const { quality, existing } = input;
  const prevEase = existing?.easeFactor ?? DEFAULT_EASE;
  const prevInterval = existing?.interval ?? 0;
  const prevReps = existing?.repetitions ?? 0;

  let easeFactor: number;
  let interval: number;
  let repetitions: number;

  if (quality < 3) {
    // Incorrect: reset
    repetitions = 0;
    interval = 1;
    easeFactor = Math.max(MIN_EASE, prevEase - 0.2);
  } else {
    // Correct
    repetitions = prevReps + 1;
    easeFactor = Math.max(
      MIN_EASE,
      prevEase + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
    );

    if (repetitions === 1) {
      interval = 1;
    } else if (repetitions === 2) {
      interval = 6;
    } else {
      interval = Math.round(prevInterval * easeFactor);
    }
  }

  const nextReviewAt = now + interval * 24 * 60 * 60 * 1000;

  return { easeFactor, interval, repetitions, nextReviewAt };
}

/**
 * Convert a boolean correct/incorrect to SM-2 quality rating.
 */
export function boolToQuality(isCorrect: boolean): number {
  return isCorrect ? 4 : 1;
}

/**
 * Check if a question is due for review.
 */
export function isDueForReview(record: QuestionRecord, now: number = Date.now()): boolean {
  return record.nextReviewAt <= now;
}

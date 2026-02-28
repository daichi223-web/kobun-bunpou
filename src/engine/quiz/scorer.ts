/**
 * Quiz scoring logic — pure functions.
 */

import type { SessionAnswer, CategoryResult, Question } from "../../types/quiz";
import type { CategoryDefinition } from "../../types/topic";

/**
 * Calculate category-level results from session answers.
 */
export function scoreByCategoryFromAnswers(
  questions: Question[],
  answers: SessionAnswer[],
  categories: CategoryDefinition[],
): CategoryResult[] {
  const categoryMap = new Map<string, { correct: number; total: number }>();

  for (const cat of categories) {
    categoryMap.set(cat.id, { correct: 0, total: 0 });
  }

  for (const answer of answers) {
    const question = questions.find((q) => q.id === answer.questionId);
    if (!question) continue;

    const entry = categoryMap.get(question.categoryId);
    if (!entry) continue;

    entry.total += 1;
    if (answer.isCorrect) entry.correct += 1;
  }

  return categories
    .map((cat) => {
      const entry = categoryMap.get(cat.id)!;
      const accuracy = entry.total > 0 ? entry.correct / entry.total : 0;
      return {
        categoryId: cat.id,
        label: cat.label,
        correct: entry.correct,
        total: entry.total,
        accuracy,
        level: accuracyToLevel(accuracy),
      };
    })
    .filter((r) => r.total > 0);
}

/**
 * Map accuracy to diagnosis level.
 * weak: 0-49%, shaky: 50-79%, ok: 80-100%
 */
export function accuracyToLevel(accuracy: number): "weak" | "shaky" | "ok" {
  if (accuracy < 0.5) return "weak";
  if (accuracy < 0.8) return "shaky";
  return "ok";
}

/**
 * Calculate overall accuracy from answers.
 */
export function overallAccuracy(answers: SessionAnswer[]): number {
  if (answers.length === 0) return 0;
  const correct = answers.filter((a) => a.isCorrect).length;
  return correct / answers.length;
}

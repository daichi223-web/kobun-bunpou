/**
 * Question loading and filtering — pure functions.
 */

import type { Question, QuizPhase } from "../../types/quiz";
import type { AnyQuestionTemplate } from "./questionGenerator";
import { generateQuestion } from "./questionGenerator";

/**
 * Select questions for a quiz session.
 * - For challenge: pick evenly across categories, shuffle
 * - For practice: prioritize weak categories, shuffle
 */
export function selectQuestions(
  bank: Question[],
  topicId: string,
  count: number,
  phase: QuizPhase,
  weakCategoryIds?: string[],
): Question[] {
  const topicQuestions = bank.filter((q) => q.topicId === topicId);

  if (topicQuestions.length === 0) return [];

  if (phase === "challenge") {
    return selectEvenly(topicQuestions, count);
  }

  // Practice: weight weak categories
  if (weakCategoryIds && weakCategoryIds.length > 0) {
    return selectWeighted(topicQuestions, count, weakCategoryIds);
  }

  return selectEvenly(topicQuestions, count);
}

/**
 * Select questions evenly across categories.
 */
function selectEvenly(questions: Question[], count: number): Question[] {
  const byCategory = groupByCategory(questions);
  const categories = [...byCategory.keys()];
  const result: Question[] = [];

  // Round-robin across categories
  let catIndex = 0;
  const used = new Set<string>();

  while (result.length < count && used.size < questions.length) {
    const catId = categories[catIndex % categories.length]!;
    const catQuestions = byCategory.get(catId)!;
    const available = catQuestions.filter((q) => !used.has(q.id));

    if (available.length > 0) {
      const pick = available[Math.floor(Math.random() * available.length)]!;
      result.push(pick);
      used.add(pick.id);
    }

    catIndex++;
  }

  return shuffle(result);
}

/**
 * Select questions weighted toward weak categories.
 */
function selectWeighted(
  questions: Question[],
  count: number,
  weakCategoryIds: string[],
): Question[] {
  const weakSet = new Set(weakCategoryIds);
  const weakQs = questions.filter((q) => weakSet.has(q.categoryId));
  const otherQs = questions.filter((q) => !weakSet.has(q.categoryId));

  // 70% from weak categories, 30% from others
  const weakCount = Math.min(Math.ceil(count * 0.7), weakQs.length);
  const otherCount = Math.min(count - weakCount, otherQs.length);

  const selected = [
    ...shuffle(weakQs).slice(0, weakCount),
    ...shuffle(otherQs).slice(0, otherCount),
  ];

  return shuffle(selected);
}

function groupByCategory(questions: Question[]): Map<string, Question[]> {
  const map = new Map<string, Question[]>();
  for (const q of questions) {
    const list = map.get(q.categoryId) ?? [];
    list.push(q);
    map.set(q.categoryId, list);
  }
  return map;
}

/**
 * Generate questions dynamically from templates.
 * Each call produces different questions (seed = Date.now() + index).
 *
 * - challenge: round-robin across categories for balanced coverage
 * - practice: 70% weak categories, 30% others
 */
export function generateFromTemplates(
  templates: AnyQuestionTemplate[],
  count: number,
  phase: QuizPhase,
  weakCategoryIds?: string[],
): Question[] {
  if (templates.length === 0) return [];

  const baseSeed = Date.now();

  if (phase === "practice" && weakCategoryIds && weakCategoryIds.length > 0) {
    return generateWeighted(templates, count, weakCategoryIds, baseSeed);
  }

  return generateEvenly(templates, count, baseSeed);
}

function groupTemplatesByCategory(
  templates: AnyQuestionTemplate[],
): Map<string, AnyQuestionTemplate[]> {
  const map = new Map<string, AnyQuestionTemplate[]>();
  for (const t of templates) {
    const list = map.get(t.categoryId) ?? [];
    list.push(t);
    map.set(t.categoryId, list);
  }
  return map;
}

/**
 * Round-robin across categories, generating one question per selected template.
 */
function generateEvenly(
  templates: AnyQuestionTemplate[],
  count: number,
  baseSeed: number,
): Question[] {
  const byCategory = groupTemplatesByCategory(templates);
  const categories = shuffle([...byCategory.keys()]);
  const result: Question[] = [];

  let catIndex = 0;
  const categoryOffsets = new Map<string, number>();

  while (result.length < count) {
    const catId = categories[catIndex % categories.length]!;
    const catTemplates = byCategory.get(catId)!;
    const offset = categoryOffsets.get(catId) ?? 0;
    const template = catTemplates[offset % catTemplates.length]!;

    result.push(generateQuestion(template, baseSeed + result.length));
    categoryOffsets.set(catId, offset + 1);
    catIndex++;
  }

  return shuffle(result);
}

/**
 * 70% from weak categories, 30% from others.
 */
function generateWeighted(
  templates: AnyQuestionTemplate[],
  count: number,
  weakCategoryIds: string[],
  baseSeed: number,
): Question[] {
  const weakSet = new Set(weakCategoryIds);
  const weakTemplates = templates.filter((t) => weakSet.has(t.categoryId));
  const otherTemplates = templates.filter((t) => !weakSet.has(t.categoryId));

  const weakCount = Math.ceil(count * 0.7);
  const otherCount = count - weakCount;

  const result: Question[] = [];

  // Generate from weak templates
  const shuffledWeak = shuffle([...weakTemplates]);
  for (let i = 0; i < weakCount; i++) {
    const template = shuffledWeak[i % shuffledWeak.length]!;
    result.push(generateQuestion(template, baseSeed + result.length));
  }

  // Generate from other templates
  if (otherTemplates.length > 0) {
    const shuffledOther = shuffle([...otherTemplates]);
    for (let i = 0; i < otherCount; i++) {
      const template = shuffledOther[i % shuffledOther.length]!;
      result.push(generateQuestion(template, baseSeed + result.length));
    }
  }

  return shuffle(result);
}

/**
 * Fisher-Yates shuffle.
 */
export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}

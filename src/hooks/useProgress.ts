import { useState, useEffect, useCallback } from "react";
import { get, set } from "idb-keyval";
import type { UserProgress, TopicProgress, MeikaiLessonProgress, QuestionRecord, RecentAnswer } from "../types/progress";
import type { TopicId } from "../types/topic";
import type { MeikaiLessonId } from "../types/curriculum";
import { calculateSM2, boolToQuality } from "../engine/progress/sm2";

const PROGRESS_KEY = "kobun-bunpou-progress";

const DEFAULT_PROGRESS: UserProgress = {
  topicProgress: {},
  questionRecords: {},
  recentAnswers: [],
  streakDays: 0,
  lastStudiedAt: 0,
};

/**
 * Hook for managing user progress with IndexedDB persistence.
 */
export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);
  const [loaded, setLoaded] = useState(false);

  // Load from IndexedDB on mount
  useEffect(() => {
    get<UserProgress>(PROGRESS_KEY).then((stored) => {
      if (stored) setProgress(stored);
      setLoaded(true);
    });
  }, []);

  // Save to IndexedDB on change
  const save = useCallback(async (next: UserProgress) => {
    setProgress(next);
    await set(PROGRESS_KEY, next);
  }, []);

  const markLessonComplete = useCallback(
    (topicId: TopicId) => {
      const tp = progress.topicProgress[topicId] ?? defaultTopicProgress();
      save({
        ...progress,
        topicProgress: {
          ...progress.topicProgress,
          [topicId]: { ...tp, lessonCompleted: true, lastStudiedAt: Date.now() },
        },
        lastStudiedAt: Date.now(),
      });
    },
    [progress, save],
  );

  const recordAnswer = useCallback(
    (answer: RecentAnswer) => {
      const now = Date.now();
      const { questionId, topicId, categoryId, isCorrect } = answer;

      // Update SM-2 record
      const existing = progress.questionRecords[questionId];
      const quality = boolToQuality(isCorrect);
      const sm2 = calculateSM2({ quality, existing }, now);
      const newRecord: QuestionRecord = {
        questionId,
        ...sm2,
        lastAnsweredAt: now,
      };

      // Update topic progress
      const tp = progress.topicProgress[topicId] ?? defaultTopicProgress();

      // Update recent answers (keep last 100)
      const recentAnswers = [
        { questionId, topicId, categoryId, isCorrect, answeredAt: now },
        ...progress.recentAnswers,
      ].slice(0, 100);

      // Recalculate category accuracy from recent answers
      const topicAnswers = recentAnswers.filter((a) => a.topicId === topicId);
      const categoryAccuracy: Record<string, number> = {};
      const catGroups = new Map<string, { correct: number; total: number }>();
      for (const a of topicAnswers) {
        const g = catGroups.get(a.categoryId) ?? { correct: 0, total: 0 };
        g.total++;
        if (a.isCorrect) g.correct++;
        catGroups.set(a.categoryId, g);
      }
      for (const [catId, g] of catGroups) {
        categoryAccuracy[catId] = g.total > 0 ? g.correct / g.total : 0;
      }

      save({
        ...progress,
        questionRecords: {
          ...progress.questionRecords,
          [questionId]: newRecord,
        },
        topicProgress: {
          ...progress.topicProgress,
          [topicId]: {
            ...tp,
            categoryAccuracy,
            lastStudiedAt: now,
          },
        },
        recentAnswers,
        lastStudiedAt: now,
      });
    },
    [progress, save],
  );

  const getTopicProgress = useCallback(
    (topicId: TopicId): TopicProgress => {
      return progress.topicProgress[topicId] ?? defaultTopicProgress();
    },
    [progress],
  );

  // ── Meikai 31-lesson progress ──

  const markMeikaiStudyComplete = useCallback(
    (lessonId: MeikaiLessonId) => {
      const existing = progress.lessonProgress?.[lessonId] ?? defaultMeikaiProgress();
      save({
        ...progress,
        lessonProgress: {
          ...progress.lessonProgress,
          [lessonId]: { ...existing, studyCompleted: true, lastStudiedAt: Date.now() },
        },
        lastStudiedAt: Date.now(),
      });
    },
    [progress, save],
  );

  const markMeikaiDialogueComplete = useCallback(
    (lessonId: MeikaiLessonId) => {
      const existing = progress.lessonProgress?.[lessonId] ?? defaultMeikaiProgress();
      save({
        ...progress,
        lessonProgress: {
          ...progress.lessonProgress,
          [lessonId]: { ...existing, dialogueCompleted: true, lastStudiedAt: Date.now() },
        },
        lastStudiedAt: Date.now(),
      });
    },
    [progress, save],
  );

  const getMeikaiProgress = useCallback(
    (lessonId: MeikaiLessonId): MeikaiLessonProgress => {
      return progress.lessonProgress?.[lessonId] ?? defaultMeikaiProgress();
    },
    [progress],
  );

  const resetProgress = useCallback(async () => {
    await save(DEFAULT_PROGRESS);
  }, [save]);

  return {
    progress,
    loaded,
    markLessonComplete,
    recordAnswer,
    getTopicProgress,
    markMeikaiStudyComplete,
    markMeikaiDialogueComplete,
    getMeikaiProgress,
    resetProgress,
  };
}

function defaultTopicProgress(): TopicProgress {
  return {
    lessonCompleted: false,
    lessonSectionsViewed: [],
    challengeBestAccuracy: 0,
    challengeSessionCount: 0,
    categoryAccuracy: {},
    lastStudiedAt: 0,
  };
}

function defaultMeikaiProgress(): MeikaiLessonProgress {
  return {
    studyCompleted: false,
    dialogueCompleted: false,
    checkAccuracy: 0,
    testAccuracy: 0,
    lastStudiedAt: 0,
  };
}

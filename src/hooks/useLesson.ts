import { useState, useEffect } from "react";
import type { LessonData, TopicId } from "../types/topic";

/**
 * Hook for loading lesson data from JSON files.
 */
export function useLesson(topicId: TopicId | undefined) {
  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!topicId) {
      setLoading(false);
      setError("トピックが指定されていません");
      return;
    }

    setLoading(true);
    setError(null);

    const fileMap: Record<string, () => Promise<{ default: unknown }>> = {
      "tokushu-katsuyo": () => import("../../data/lessons/lesson-01-tokushu-katsuyo.json"),
      "jodoshi-setsuzoku": () => import("../../data/lessons/lesson-02-jodoshi-setsuzoku.json"),
      "jodoshi-setsuzoku-2": () => import("../../data/lessons/lesson-03-jodoshi-setsuzoku-2.json"),
      "jodoshi-imi": () => import("../../data/lessons/lesson-04-jodoshi-imi.json"),
      "shikibetsu": () => import("../../data/lessons/lesson-05-shikibetsu.json"),
      "text-grammar": () => import("../../data/lessons/lesson-06-text-grammar.json"),
      "sogo": () => import("../../data/lessons/lesson-07-sogo.json"),
    };

    const loader = fileMap[topicId];
    if (!loader) {
      setLoading(false);
      setError("レッスンデータが見つかりません");
      return;
    }

    loader()
      .then((mod) => {
        setLesson(mod.default as LessonData);
        setLoading(false);
      })
      .catch(() => {
        setError("レッスンデータの読み込みに失敗しました");
        setLoading(false);
      });
  }, [topicId]);

  return { lesson, loading, error };
}

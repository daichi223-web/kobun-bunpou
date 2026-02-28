import { useState, useEffect } from "react";
import type { LessonData } from "../types/topic";
import type { MeikaiLessonId } from "../types/curriculum";

// Vite glob import for all meikai lesson JSONs
const lessonModules = import.meta.glob<{ default: LessonData }>(
  "../../data/meikai/L*.json",
);

/**
 * Hook for loading meikai lesson data from JSON files.
 * Uses import.meta.glob — no manual fileMap needed.
 */
export function useMeikaiLesson(lessonId: MeikaiLessonId | undefined) {
  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!lessonId) {
      setLoading(false);
      setError("課が指定されていません");
      return;
    }

    setLoading(true);
    setError(null);

    // Find matching module from glob results
    const matchKey = Object.keys(lessonModules).find((key) =>
      key.includes(`/${lessonId}.json`),
    );

    if (!matchKey) {
      setLoading(false);
      setError("レッスンデータがまだ準備されていません");
      return;
    }

    lessonModules[matchKey]()
      .then((mod) => {
        setLesson(mod.default);
        setLoading(false);
      })
      .catch(() => {
        setError("レッスンデータの読み込みに失敗しました");
        setLoading(false);
      });
  }, [lessonId]);

  return { lesson, loading, error };
}

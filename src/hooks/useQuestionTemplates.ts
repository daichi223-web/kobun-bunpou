import { useState, useEffect } from "react";
import type { AnyQuestionTemplate } from "../engine/quiz/questionGenerator";
import type { TopicId } from "../types/topic";

/**
 * Hook for loading question templates from JSON files.
 * Uses the same lazy-import pattern as useLesson.ts.
 */
export function useQuestionTemplates(topicId: TopicId | undefined) {
  const [templates, setTemplates] = useState<AnyQuestionTemplate[] | null>(
    null,
  );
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
      "tokushu-katsuyo": () =>
        import("../../data/questions/topic-01-tokushu-katsuyo.json"),
      "jodoshi-setsuzoku": () =>
        import("../../data/questions/topic-02-jodoshi-setsuzoku.json"),
      "jodoshi-setsuzoku-2": () =>
        import("../../data/questions/topic-03-jodoshi-setsuzoku-2.json"),
      "jodoshi-imi": () =>
        import("../../data/questions/topic-04-jodoshi-imi.json"),
      shikibetsu: () =>
        import("../../data/questions/topic-05-shikibetsu.json"),
      "text-grammar": () =>
        import("../../data/questions/topic-06-text-grammar.json"),
      sogo: () => import("../../data/questions/topic-07-sogo.json"),
    };

    const loader = fileMap[topicId];
    if (!loader) {
      setLoading(false);
      setError("問題テンプレートが見つかりません");
      return;
    }

    loader()
      .then((mod) => {
        setTemplates(mod.default as AnyQuestionTemplate[]);
        setLoading(false);
      })
      .catch(() => {
        setError("問題テンプレートの読み込みに失敗しました");
        setLoading(false);
      });
  }, [topicId]);

  return { templates, loading, error };
}

import { useMemo, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { TopBar } from "../components/layout/TopBar";
import { useProgress } from "../hooks/useProgress";
import { accuracyToLevel } from "../engine/quiz/scorer";
import { isDueForReview } from "../engine/progress/sm2";
import { TOPICS, TOPIC_COLOR_MAP } from "../constants";
import type { WeaknessTag } from "../types/progress";
import type { TopicId } from "../types/topic";

export function ProgressPage() {
  const { progress, loaded, resetProgress } = useProgress();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleReset = useCallback(async () => {
    await resetProgress();
    setShowResetConfirm(false);
  }, [resetProgress]);
  const [now] = useState(() => Date.now());

  // Calculate overall accuracy from last 30 answers
  const overallStats = useMemo(() => {
    const recent30 = progress.recentAnswers.slice(0, 30);
    if (recent30.length === 0) return { accuracy: 0, count: 0 };
    const correct = recent30.filter((a) => a.isCorrect).length;
    return { accuracy: correct / recent30.length, count: recent30.length };
  }, [progress.recentAnswers]);

  // Calculate weakness tags by category (all categories with answers)
  const weaknessTags = useMemo(() => {
    const tags: WeaknessTag[] = [];
    const categoryMap = new Map<
      string,
      {
        topicId: TopicId;
        categoryId: string;
        label: string;
        correct: number;
        total: number;
      }
    >();

    for (const answer of progress.recentAnswers) {
      const topic = TOPICS.find((t) => t.id === answer.topicId);
      if (!topic) continue;

      const category = topic.categories.find(
        (c) => c.id === answer.categoryId,
      );
      if (!category) continue;

      const key = `${answer.topicId}:${answer.categoryId}`;
      const existing = categoryMap.get(key);

      if (existing) {
        existing.total++;
        if (answer.isCorrect) existing.correct++;
      } else {
        categoryMap.set(key, {
          topicId: answer.topicId,
          categoryId: answer.categoryId,
          label: category.label,
          correct: answer.isCorrect ? 1 : 0,
          total: 1,
        });
      }
    }

    for (const [, data] of categoryMap) {
      const accuracy = data.total > 0 ? data.correct / data.total : 0;
      tags.push({
        categoryId: data.categoryId,
        label: data.label,
        topicId: data.topicId,
        accuracy,
        level: accuracyToLevel(accuracy),
      });
    }

    // Sort: weak first, then shaky, then ok
    const levelOrder = { weak: 0, shaky: 1, ok: 2 };
    return tags.sort(
      (a, b) => levelOrder[a.level] - levelOrder[b.level] || a.accuracy - b.accuracy,
    );
  }, [progress.recentAnswers]);

  // Get all 6 topic progress cards
  const topicCards = useMemo(() => {
    return TOPICS.map((topic) => {
      const tp = progress.topicProgress[topic.id];
      return {
        topic,
        lessonCompleted: tp?.lessonCompleted ?? false,
        challengeBestAccuracy: tp?.challengeBestAccuracy ?? 0,
        lastStudiedAt: tp?.lastStudiedAt ?? 0,
      };
    });
  }, [progress.topicProgress]);

  // Determine recommended CTA
  const recommendedCTA = useMemo(() => {
    // Priority 1: Due reviews
    const dueCount = Object.values(progress.questionRecords).filter((r) =>
      isDueForReview(r),
    ).length;

    if (dueCount > 0) {
      return {
        label: `復習する（${dueCount}問）`,
        path: "/review",
        color: "amber" as const,
      };
    }

    // Priority 2: Weakest category topic
    const weakTag = weaknessTags.find((t) => t.level === "weak");
    if (weakTag) {
      const topic = TOPICS.find((t) => t.id === weakTag.topicId);
      return {
        label: `${topic?.title ?? weakTag.topicId}を復習する`,
        path: `/topic/${weakTag.topicId}`,
        color: "red" as const,
      };
    }

    // Priority 3: Next unstarted lesson
    const unstartedTopic = TOPICS.find((topic) => {
      const tp = progress.topicProgress[topic.id];
      return !tp?.lessonCompleted;
    });

    if (unstartedTopic) {
      return {
        label: `${unstartedTopic.title}を学習する`,
        path: `/topic/${unstartedTopic.id}`,
        color: "blue" as const,
      };
    }

    return {
      label: "トピック一覧を見る",
      path: "/",
      color: "violet" as const,
    };
  }, [progress.questionRecords, progress.topicProgress, weaknessTags]);

  if (!loaded) {
    return (
      <>
        <TopBar title="進捗" />
        <div className="px-4 pt-8 text-center">
          <p className="text-sumi/40 text-sm">読み込み中...</p>
        </div>
      </>
    );
  }

  // Empty state
  if (
    progress.recentAnswers.length === 0 &&
    Object.keys(progress.topicProgress).length === 0
  ) {
    return (
      <>
        <TopBar title="進捗" />
        <div className="px-4 pt-12 pb-20 text-center">
          <div className="bg-kin/10 rounded-2xl border border-kin/20 p-8 mx-auto max-w-sm">
            <p className="text-4xl mb-4">&#128202;</p>
            <p className="text-lg font-bold text-sumi mb-2">
              学習データがありません
            </p>
            <p className="text-sm text-sumi/70 leading-relaxed">
              トピックの学習を始めると、ここに進捗が表示されます
            </p>
          </div>
          <div className="mt-6">
            <Link
              to="/"
              className="inline-block bg-shu text-white font-bold py-3 px-6 rounded-xl text-sm"
            >
              学習を始める
            </Link>
          </div>
        </div>
      </>
    );
  }

  const accuracyPercent = Math.round(overallStats.accuracy * 100);
  const accuracyLevel = accuracyToLevel(overallStats.accuracy);

  const ctaColors: Record<string, string> = {
    amber: "bg-shu",
    red: "bg-shu",
    blue: "bg-shu",
    violet: "bg-shu",
  };

  return (
    <>
      <TopBar title="進捗" />
      <div className="px-4 pt-4 pb-20 space-y-6">
        {/* Overall accuracy */}
        <div className="bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm p-6">
          <h2 className="text-sm font-bold text-sumi/70 mb-4">全体の正答率</h2>
          <div className="flex items-center gap-6">
            <div className="flex-shrink-0">
              <div className="text-4xl font-bold text-sumi">
                {accuracyPercent}%
              </div>
              <p className="text-xs text-sumi/50 mt-1">
                直近{overallStats.count}問
              </p>
            </div>
            <div className="flex-1">
              <div className="w-full bg-sumi/5 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${
                    accuracyLevel === "weak"
                      ? "bg-red-500"
                      : accuracyLevel === "shaky"
                        ? "bg-amber-500"
                        : "bg-green-500"
                  }`}
                  style={{ width: `${accuracyPercent}%` }}
                />
              </div>
              <p className="text-xs text-sumi/50 mt-2">
                {accuracyLevel === "ok" && "良好です！この調子で続けましょう"}
                {accuracyLevel === "shaky" && "もう少し復習を重ねましょう"}
                {accuracyLevel === "weak" && "基礎から見直してみましょう"}
              </p>
            </div>
          </div>
        </div>

        {/* Recommended CTA */}
        <Link
          to={recommendedCTA.path}
          className={`block ${ctaColors[recommendedCTA.color]} text-white rounded-xl p-4 text-center font-bold text-sm`}
        >
          {recommendedCTA.label}
        </Link>

        {/* Weakness tags by category */}
        {weaknessTags.length > 0 && (
          <div className="bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm p-6">
            <h2 className="text-sm font-bold text-sumi/70 mb-3">
              カテゴリー別パフォーマンス
            </h2>
            <div className="space-y-2">
              {weaknessTags.map((tag) => {
                const tagPercent = Math.round(tag.accuracy * 100);
                const topic = TOPICS.find((t) => t.id === tag.topicId);

                let bgColor: string;
                let borderColor: string;
                let textColor: string;
                let levelLabel: string;

                if (tag.level === "weak") {
                  bgColor = "bg-red-50/70";
                  borderColor = "border-red-200/50";
                  textColor = "text-red-700";
                  levelLabel = "要復習";
                } else if (tag.level === "shaky") {
                  bgColor = "bg-yellow-50/70";
                  borderColor = "border-yellow-200/50";
                  textColor = "text-yellow-700";
                  levelLabel = "やや不安";
                } else {
                  bgColor = "bg-green-50/70";
                  borderColor = "border-green-200/50";
                  textColor = "text-green-700";
                  levelLabel = "理解OK";
                }

                return (
                  <div
                    key={`${tag.topicId}:${tag.categoryId}`}
                    className={`${bgColor} border ${borderColor} rounded-lg p-3`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className={`text-sm font-bold ${textColor}`}>
                          {tag.label}
                        </p>
                        <p className="text-xs text-sumi/50 mt-0.5">
                          {topic?.title}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-bold ${textColor}`}>
                          {tagPercent}%
                        </p>
                        <p className="text-xs text-sumi/50">{levelLabel}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Topic progress cards — all 6 topics */}
        <div className="bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm p-6">
          <h2 className="text-sm font-bold text-sumi/70 mb-3">
            トピック別進捗
          </h2>
          <div className="space-y-3">
            {topicCards.map((card) => {
              const colors = TOPIC_COLOR_MAP[card.topic.accentColor] ?? "";
              const hasStudied = card.lastStudiedAt > 0;
              const daysAgo = hasStudied
                ? Math.floor(
                    (now - card.lastStudiedAt) / (1000 * 60 * 60 * 24),
                  )
                : -1;

              return (
                <Link
                  key={card.topic.id}
                  to={`/topic/${card.topic.id}`}
                  className={`block border rounded-lg p-4 transition-all ${
                    hasStudied
                      ? "border-sumi/10 hover:border-sumi/15 hover:shadow-sm"
                      : "border-sumi/5 opacity-60"
                  }`}
                >
                  <div className="flex items-start gap-3 mb-2">
                    <div
                      className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm ${colors}`}
                    >
                      {card.topic.order}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sumi">
                        {card.topic.title}
                      </h3>
                      <p className="text-xs text-sumi/50">
                        {!hasStudied
                          ? "未学習"
                          : daysAgo === 0
                            ? "今日学習"
                            : daysAgo === 1
                              ? "昨日学習"
                              : `${daysAgo}日前`}
                      </p>
                    </div>
                    {card.lessonCompleted && (
                      <span className="text-green-500 text-sm font-bold">
                        &#10003;
                      </span>
                    )}
                  </div>

                  {/* Stats row */}
                  <div className="flex items-center gap-4 ml-13">
                    <div className="flex items-center gap-1 text-xs">
                      <span className="text-sumi/40">レッスン:</span>
                      <span
                        className={`font-medium ${card.lessonCompleted ? "text-green-600" : "text-sumi/50"}`}
                      >
                        {card.lessonCompleted ? "完了" : "未完了"}
                      </span>
                    </div>
                    {card.challengeBestAccuracy > 0 && (
                      <div className="flex items-center gap-1 text-xs">
                        <span className="text-sumi/40">最高:</span>
                        <span className="font-bold text-sumi/80">
                          {Math.round(card.challengeBestAccuracy * 100)}%
                        </span>
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Reset progress */}
        <div className="mt-8 mb-24 px-4">
          {!showResetConfirm ? (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="w-full text-sm text-sumi/40 py-2 hover:text-sumi/60 transition-colors"
            >
              学習データをリセット
            </button>
          ) : (
            <div className="bg-red-50/70 border border-red-200/50 rounded-xl p-4 text-center">
              <p className="text-sm font-bold text-red-800 mb-2">
                本当にリセットしますか？
              </p>
              <p className="text-xs text-red-700/70 mb-4">
                すべての学習データが削除されます。この操作は取り消せません。
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="px-4 py-2 text-sm font-medium text-sumi/70 bg-white/60 border border-sumi/10 rounded-lg"
                >
                  キャンセル
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 text-sm font-bold text-white bg-red-600 rounded-lg"
                >
                  リセット
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

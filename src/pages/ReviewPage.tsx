import { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { TopBar } from "../components/layout/TopBar";
import { QuestionCard } from "../components/quiz/QuestionCard";
import { useProgress } from "../hooks/useProgress";
import { isDueForReview } from "../engine/progress/sm2";
import { MOCK_QUESTIONS } from "../data/mockQuestions";
import { TOPICS } from "../constants";
import { shuffle } from "../engine/quiz/questionLoader";
import type { Question } from "../types/quiz";
import type { RecentAnswer, QuestionRecord } from "../types/progress";

type ReviewPhase = "overview" | "review" | "complete";

interface ReviewSessionAnswer {
  questionId: string;
  isCorrect: boolean;
}

export function ReviewPage() {
  const navigate = useNavigate();
  const { progress, loaded, recordAnswer } = useProgress();
  const [phase, setPhase] = useState<ReviewPhase>("overview");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [sessionAnswers, setSessionAnswers] = useState<ReviewSessionAnswer[]>(
    [],
  );

  // Snapshot "now" once per mount for stable SM-2 due checks
  const [now] = useState(() => Date.now());

  // Find questions that are due for review based on SM-2 scheduling
  const dueQuestions: Question[] = useMemo(() => {
    if (!loaded) return [];
    const dueIds = new Set<string>();

    for (const [questionId, record] of Object.entries(
      progress.questionRecords,
    )) {
      if (isDueForReview(record, now)) {
        dueIds.add(questionId);
      }
    }

    const questions = MOCK_QUESTIONS.filter((q) => dueIds.has(q.id));
    return shuffle(questions);
  }, [progress.questionRecords, loaded, now]);

  const handleSelectChoice = useCallback(
    (index: number) => {
      if (showFeedback) return;
      setSelectedIndex(index);
    },
    [showFeedback],
  );

  const handleSubmitAnswer = useCallback(() => {
    if (selectedIndex === null) return;

    const question = dueQuestions[currentIndex];
    if (!question) return;

    const isCorrect = selectedIndex === question.correctIndex;

    // Record answer to update SM-2 interval
    const answer: RecentAnswer = {
      questionId: question.id,
      topicId: question.topicId,
      categoryId: question.categoryId,
      isCorrect,
      answeredAt: Date.now(),
    };
    recordAnswer(answer);

    // Track for session summary
    setSessionAnswers((prev) => [
      ...prev,
      { questionId: question.id, isCorrect },
    ]);

    setShowFeedback(true);
  }, [selectedIndex, dueQuestions, currentIndex, recordAnswer]);

  const handleNextQuestion = useCallback(() => {
    if (currentIndex >= dueQuestions.length - 1) {
      setPhase("complete");
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
      setShowFeedback(false);
    }
  }, [currentIndex, dueQuestions.length]);

  const startSession = useCallback(() => {
    setPhase("review");
    setCurrentIndex(0);
    setSelectedIndex(null);
    setShowFeedback(false);
    setSessionAnswers([]);
  }, []);

  if (!loaded) {
    return (
      <>
        <TopBar title="復習" />
        <div className="px-4 pt-8 text-center">
          <p className="text-sumi/40 text-sm">読み込み中...</p>
        </div>
      </>
    );
  }

  // Phase: Overview — show due count or empty state
  if (phase === "overview") {
    const dueCount = dueQuestions.length;

    if (dueCount === 0) {
      return (
        <>
          <TopBar title="復習" />
          <div className="px-4 pt-12 pb-20 text-center">
            <div className="bg-green-50/70 rounded-2xl border border-green-200/50 p-8 mx-auto max-w-sm">
              <p className="text-4xl mb-4">&#10003;</p>
              <p className="text-lg font-bold text-green-800 mb-2">
                復習する問題はありません
              </p>
              <p className="text-sm text-green-700 leading-relaxed">
                素晴らしい！今日の復習はすべて完了しています。
                新しい問題はチャレンジモードで学習すると追加されます。
              </p>
            </div>

            {Object.keys(progress.questionRecords).length > 0 && (
              <div className="mt-6 bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm p-4 text-left">
                <p className="text-xs font-medium text-sumi/50 mb-2">
                  次回の復習
                </p>
                <p className="text-sm text-sumi/80">
                  {getNextReviewDateText(progress.questionRecords)}
                </p>
              </div>
            )}
          </div>
        </>
      );
    }

    // Due questions exist — show overview
    return (
      <>
        <TopBar title="復習" />
        <div className="px-4 pt-6 pb-20">
          <div className="bg-kin/10 rounded-2xl border border-kin/20 p-6 text-center mb-6">
            <p className="text-sm font-medium text-sumi mb-1">
              今日の復習
            </p>
            <p className="text-4xl font-bold text-sumi mb-1">{dueCount}</p>
            <p className="text-sm text-sumi/70">問</p>
          </div>

          <div className="bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm p-4 mb-6">
            <h3 className="text-sm font-bold text-sumi mb-3">
              復習する内容
            </h3>
            <div className="space-y-2">
              {getDueTopicSummary(dueQuestions).map((item) => (
                <div
                  key={item.topicId}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-sumi/80">
                    {item.topicTitle}
                  </span>
                  <span className="text-xs font-medium text-sumi/50">
                    {item.count}問
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="fixed bottom-14 left-0 right-0 px-4 py-4 bg-washi/95 backdrop-blur-md border-t border-sumi/10 z-40">
            <button
              onClick={startSession}
              className="w-full bg-shu text-white font-bold py-3 rounded-xl text-sm"
            >
              復習を開始
            </button>
          </div>
        </div>
      </>
    );
  }

  // Phase: Review — question-by-question with immediate feedback
  if (phase === "review") {
    const currentQuestion = dueQuestions[currentIndex];
    if (!currentQuestion) return null;

    return (
      <>
        <TopBar title="復習セッション" showBack />
        <div className="px-4 pt-4 pb-20 space-y-4">
          {/* Progress bar */}
          <div className="bg-kin/10 rounded-xl border border-kin/20 p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-sumi/70">復習中</span>
              <span className="text-xs text-sumi/60">
                {currentIndex + 1} / {dueQuestions.length}
              </span>
            </div>
            <div className="w-full bg-kin/20 rounded-full h-1.5">
              <div
                className="bg-kin h-1.5 rounded-full transition-all"
                style={{
                  width: `${((currentIndex + 1) / dueQuestions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <QuestionCard
            question={currentQuestion}
            questionNumber={currentIndex + 1}
            totalQuestions={dueQuestions.length}
            selectedIndex={selectedIndex}
            onSelectChoice={handleSelectChoice}
            showHint={false}
            showFeedback={showFeedback}
          />

          <div className="fixed bottom-14 left-0 right-0 px-4 py-4 bg-washi/95 backdrop-blur-md border-t border-sumi/10 z-40">
            {!showFeedback ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedIndex === null}
                className={`w-full font-bold py-3 rounded-xl text-sm ${
                  selectedIndex === null
                    ? "bg-sumi/10 text-sumi/40 cursor-not-allowed"
                    : "bg-shu text-white"
                }`}
              >
                回答する
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="w-full bg-shu text-white font-bold py-3 rounded-xl text-sm"
              >
                {currentIndex >= dueQuestions.length - 1
                  ? "結果を見る"
                  : "次の問題へ"}
              </button>
            )}
          </div>
        </div>
      </>
    );
  }

  // Phase: Complete — accuracy summary + next review date
  if (phase === "complete") {
    const totalCorrect = sessionAnswers.filter((a) => a.isCorrect).length;
    const totalQuestions = sessionAnswers.length;
    const accuracy = totalQuestions > 0 ? totalCorrect / totalQuestions : 0;
    const accuracyPercent = Math.round(accuracy * 100);

    const correctPercent =
      totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0;
    const pieStyle = {
      background: `conic-gradient(
        #10b981 0deg ${correctPercent * 3.6}deg,
        #ef4444 ${correctPercent * 3.6}deg 360deg
      )`,
    };

    return (
      <>
        <TopBar title="復習完了" />
        <div className="px-4 pt-6 pb-20">
          <div className="bg-green-50/70 rounded-2xl border border-green-200/50 p-6 text-center mb-6">
            <p className="text-sm font-medium text-green-800 mb-2">
              復習セッション完了！
            </p>
            <p className="text-xs text-green-700">
              お疲れ様でした。回答に基づいて次回の復習日が更新されました。
            </p>
          </div>

          {/* Accuracy donut */}
          <div className="flex flex-col items-center gap-4 mb-6">
            <div className="relative">
              <div className="w-32 h-32 rounded-full" style={pieStyle} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-washi flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-sumi">
                      {accuracyPercent}%
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-sumi/60">正解: {totalCorrect}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-sumi/60">
                  不正解: {totalQuestions - totalCorrect}
                </span>
              </div>
            </div>
          </div>

          {/* Next review info */}
          <div className="bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm p-4 mb-6">
            <p className="text-xs font-medium text-sumi/50 mb-2">
              次回の復習
            </p>
            <p className="text-sm text-sumi/80">
              {getNextReviewDateText(progress.questionRecords)}
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => navigate("/progress")}
              className="w-full bg-shu text-white font-bold py-3 rounded-xl text-sm"
            >
              進捗を確認する
            </button>
            <button
              onClick={() => navigate("/")}
              className="w-full bg-white/60 border border-sumi/10 text-sumi font-bold py-3 rounded-xl text-sm"
            >
              トピック一覧に戻る
            </button>
          </div>
        </div>
      </>
    );
  }

  return null;
}

/** Get a summary of due questions grouped by topic. */
function getDueTopicSummary(
  dueQuestions: Question[],
): { topicId: string; topicTitle: string; count: number }[] {
  const map = new Map<string, number>();
  for (const q of dueQuestions) {
    map.set(q.topicId, (map.get(q.topicId) ?? 0) + 1);
  }

  return [...map.entries()].map(([topicId, count]) => {
    const topic = TOPICS.find((t) => t.id === topicId);
    return {
      topicId,
      topicTitle: topic?.title ?? topicId,
      count,
    };
  });
}

/** Get a human-readable string for the next review date. */
function getNextReviewDateText(
  questionRecords: Record<string, QuestionRecord>,
): string {
  const records = Object.values(questionRecords);
  if (records.length === 0) return "まだ学習データがありません";

  const now = Date.now();
  const futureRecords = records.filter((r) => r.nextReviewAt > now);

  if (futureRecords.length === 0) return "すべて復習済みです";

  const earliest = Math.min(...futureRecords.map((r) => r.nextReviewAt));
  const diffMs = earliest - now;
  const diffDays = Math.ceil(diffMs / (24 * 60 * 60 * 1000));

  if (diffDays <= 0) return "今日中に復習できます";
  if (diffDays === 1) return "明日復習する問題があります";
  return `${diffDays}日後に復習する問題があります`;
}

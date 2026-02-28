import { useState, useMemo, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { TopBar } from "../components/layout/TopBar";
import { LessonViewer } from "../components/lesson/LessonViewer";
import { QuestionCard } from "../components/quiz/QuestionCard";
import { ResultChart } from "../components/quiz/ResultChart";
import { ComparisonView } from "../components/quiz/ComparisonView";
import { TOPICS } from "../constants";
import { MOCK_LESSONS } from "../data/mockLessons";
import { generateFromTemplates } from "../engine/quiz/questionLoader";
import { useQuestionTemplates } from "../hooks/useQuestionTemplates";
import { useProgress } from "../hooks/useProgress";
import { scoreByCategoryFromAnswers } from "../engine/quiz/scorer";
import type {
  QuizSession,
  SessionAnswer,
  ChallengeResult,
  PracticeResult,
  ComparisonResult,
} from "../types/quiz";
import type { LessonSection } from "../types/topic";

type ChallengePhase =
  | "intro"
  | "challenge"
  | "challenge-result"
  | "explanation"
  | "practice"
  | "practice-result"
  | "comparison";

export function ChallengePage() {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const topic = TOPICS.find((t) => t.id === topicId);

  const [phase, setPhase] = useState<ChallengePhase>("intro");
  const [challengeSession, setChallengeSession] = useState<QuizSession | null>(
    null,
  );
  const [practiceSession, setPracticeSession] = useState<QuizSession | null>(
    null,
  );
  const [challengeResult, setChallengeResult] =
    useState<ChallengeResult | null>(null);
  const [practiceResult, setPracticeResult] = useState<PracticeResult | null>(
    null,
  );
  const [currentAnswer, setCurrentAnswer] = useState<number | null>(null);
  const [practiceSubmitted, setPracticeSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const { templates, loading: templatesLoading } = useQuestionTemplates(
    topic?.id,
  );
  const { recordAnswer } = useProgress();

  // Phase 1: Start diagnostic challenge (5 questions, balanced)
  const startChallenge = useCallback(() => {
    if (!topic || !templates || templates.length === 0) return;

    const questions = generateFromTemplates(templates, 5, "challenge");

    setChallengeSession({
      topicId: topic.id,
      phase: "challenge",
      questions,
      answers: [],
      currentIndex: 0,
      startedAt: Date.now(),
    });
    setPhase("challenge");
  }, [topic, templates]);

  // Phase 1: Handle challenge answer
  const handleChallengeAnswer = useCallback(
    (selectedIndex: number) => {
      if (!challengeSession) return;

      const question = challengeSession.questions[challengeSession.currentIndex];
      if (!question) return;

      const isCorrect = selectedIndex === question.correctIndex;
      const answer: SessionAnswer = {
        questionId: question.id,
        selectedIndex,
        isCorrect,
        answeredAt: Date.now(),
      };

      recordAnswer({
        questionId: question.id,
        topicId: topic!.id,
        categoryId: question.categoryId,
        isCorrect,
        answeredAt: Date.now(),
      });

      const updatedAnswers = [...challengeSession.answers, answer];

      if (challengeSession.currentIndex >= challengeSession.questions.length - 1) {
        // Challenge complete - calculate results
        const categoryResults = scoreByCategoryFromAnswers(
          challengeSession.questions,
          updatedAnswers,
          topic?.categories || [],
        );

        const totalCorrect = updatedAnswers.filter((a) => a.isCorrect).length;
        const totalQuestions = updatedAnswers.length;
        const accuracy = totalCorrect / totalQuestions;

        const result: ChallengeResult = {
          topicId: challengeSession.topicId,
          categoryResults,
          totalCorrect,
          totalQuestions,
          accuracy,
        };

        setChallengeResult(result);
        setChallengeSession({
          ...challengeSession,
          answers: updatedAnswers,
        });
        setPhase("challenge-result");
      } else {
        // Next question
        setChallengeSession({
          ...challengeSession,
          answers: updatedAnswers,
          currentIndex: challengeSession.currentIndex + 1,
        });
      }

      setCurrentAnswer(null);
    },
    [challengeSession, topic, recordAnswer],
  );

  // Phase 2: Show adaptive explanation
  const startExplanation = useCallback(() => {
    setPhase("explanation");
  }, []);

  // Phase 2: Filter lesson content based on challenge results
  // ok categories now show first step (key point) with a badge instead of being skipped
  const filteredLesson = useMemo(() => {
    if (!topic || !challengeResult) return null;

    const lesson = MOCK_LESSONS[topic.id];
    if (!lesson) return null;

    const levelMap = new Map(
      challengeResult.categoryResults.map((c) => [c.categoryId, c.level]),
    );

    const filteredSections: LessonSection[] = [];

    for (const section of lesson.sections) {
      const level = levelMap.get(section.categoryId);

      if (level === "weak") {
        // Weak: show all steps (fully expanded)
        filteredSections.push(section);
      } else if (level === "shaky") {
        // Shaky: show only key points (first step)
        filteredSections.push({
          ...section,
          steps: [section.steps[0]!],
        });
      } else {
        // OK: show first step with badge to distinguish from weak sections
        filteredSections.push({
          ...section,
          heading: `${section.heading}（理解OK）`,
          steps: [section.steps[0]!],
        });
      }
    }

    return {
      ...lesson,
      sections: filteredSections,
    };
  }, [topic, challengeResult]);

  // Phase 3: Start practice (10 questions, weighted toward weak categories)
  const startPractice = useCallback(() => {
    if (!topic || !challengeResult || !templates || templates.length === 0)
      return;

    const weakCategoryIds = challengeResult.categoryResults
      .filter((c) => c.level === "weak" || c.level === "shaky")
      .map((c) => c.categoryId);

    const questions = generateFromTemplates(
      templates,
      10,
      "practice",
      weakCategoryIds,
    );

    setPracticeSession({
      topicId: topic.id,
      phase: "practice",
      questions,
      answers: [],
      currentIndex: 0,
      startedAt: Date.now(),
    });
    setShowHint(false);
    setPhase("practice");
  }, [topic, challengeResult, templates]);

  // Phase 3: Handle practice answer
  const handlePracticeAnswer = useCallback(
    (selectedIndex: number) => {
      if (!practiceSession) return;

      const question = practiceSession.questions[practiceSession.currentIndex];
      if (!question) return;

      const isCorrect = selectedIndex === question.correctIndex;
      const answer: SessionAnswer = {
        questionId: question.id,
        selectedIndex,
        isCorrect,
        answeredAt: Date.now(),
      };

      recordAnswer({
        questionId: question.id,
        topicId: topic!.id,
        categoryId: question.categoryId,
        isCorrect,
        answeredAt: Date.now(),
      });

      setPracticeSubmitted(true);

      // Show feedback for 2s, then advance
      setTimeout(() => {
        const updatedAnswers = [...practiceSession.answers, answer];

        if (practiceSession.currentIndex >= practiceSession.questions.length - 1) {
          // Practice complete - calculate results
          const categoryResults = scoreByCategoryFromAnswers(
            practiceSession.questions,
            updatedAnswers,
            topic?.categories || [],
          );

          const totalCorrect = updatedAnswers.filter((a) => a.isCorrect).length;
          const totalQuestions = updatedAnswers.length;
          const accuracy = totalCorrect / totalQuestions;

          const result: PracticeResult = {
            topicId: practiceSession.topicId,
            categoryResults,
            totalCorrect,
            totalQuestions,
            accuracy,
          };

          setPracticeResult(result);
          setPracticeSession({
            ...practiceSession,
            answers: updatedAnswers,
          });
          setPhase("practice-result");
        } else {
          // Next question
          setPracticeSession({
            ...practiceSession,
            answers: updatedAnswers,
            currentIndex: practiceSession.currentIndex + 1,
          });
          setShowHint(false);
        }

        setCurrentAnswer(null);
        setPracticeSubmitted(false);
      }, 2000);
    },
    [practiceSession, topic, recordAnswer],
  );

  // Phase 4: Show comparison
  const showComparison = useCallback(() => {
    if (!challengeResult || !practiceResult) return;
    setPhase("comparison");
  }, [challengeResult, practiceResult]);

  if (!topic) {
    return (
      <>
        <TopBar title="実力チェック" showBack />
        <div className="px-4 pt-8 text-center text-sumi/50">
          トピックが見つかりません
        </div>
      </>
    );
  }

  // Phase: Intro
  if (phase === "intro") {
    return (
      <>
        <TopBar title={`${topic.title} — 実力チェック`} showBack />
        <div className="px-4 pt-8 pb-20">
          <div className="bg-sumi text-white rounded-2xl p-6 mb-6">
            <h2 className="text-xl font-bold mb-2">3ステップ学習モード</h2>
            <p className="text-white/70 text-sm">
              診断 → 解説 → 練習の流れで効率的に学習します
            </p>
          </div>

          <div className="space-y-4">
            <button
              onClick={startChallenge}
              className="w-full text-left bg-white/60 backdrop-blur rounded-xl border border-shu/20 shadow-sm p-4 hover:shadow-md hover:border-shu/30 transition-all cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-shu/10 text-shu flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-sumi mb-1">
                    診断テスト（5問）
                  </h3>
                  <p className="text-sm text-sumi/60">
                    ヒントなし、即時フィードバックなしで弱点を診断します
                  </p>
                </div>
                <div className="flex-shrink-0 text-shu/50 mt-1">▶</div>
              </div>
            </button>

            <div className="bg-white/40 backdrop-blur rounded-xl border border-sumi/5 shadow-sm p-4 opacity-50">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-kin/10 text-kin flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-sumi mb-1">
                    ポイント解説
                  </h3>
                  <p className="text-sm text-sumi/60">
                    弱点カテゴリーを重点的に、理解度に応じた解説を表示
                  </p>
                </div>
                <div className="flex-shrink-0 text-sumi/30 mt-1 text-xs">&#128274;</div>
              </div>
            </div>

            <div className="bg-white/40 backdrop-blur rounded-xl border border-sumi/5 shadow-sm p-4 opacity-50">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sumi/10 text-sumi/70 flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-sumi mb-1">
                    練習テスト（10問）
                  </h3>
                  <p className="text-sm text-sumi/60">
                    ヒントあり、即時フィードバックありで実力を確認
                  </p>
                </div>
                <div className="flex-shrink-0 text-sumi/30 mt-1 text-xs">&#128274;</div>
              </div>
            </div>
          </div>

          <div className="fixed bottom-14 left-0 right-0 px-4 py-4 bg-washi/95 backdrop-blur-md border-t border-sumi/10 z-40">
            <button
              onClick={startChallenge}
              disabled={templatesLoading || !templates}
              className={`w-full font-bold py-3 rounded-xl text-sm ${
                templatesLoading || !templates
                  ? "bg-sumi/10 text-sumi/40 cursor-not-allowed"
                  : "bg-shu text-white"
              }`}
            >
              {templatesLoading ? "読み込み中..." : "診断テストを開始"}
            </button>
          </div>
        </div>
      </>
    );
  }

  // Phase: Challenge (diagnostic)
  if (phase === "challenge" && challengeSession) {
    const currentQuestion =
      challengeSession.questions[challengeSession.currentIndex];
    if (!currentQuestion) return null;

    return (
      <>
        <TopBar title="診断テスト" showBack />
        <div className="px-4 pt-4 pb-20 space-y-4">
          {/* Progress */}
          <div className="bg-shu/5 rounded-xl border border-shu/20 p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-sumi/70">
                診断中（ヒント・解説なし）
              </span>
              <span className="text-xs text-sumi/60">
                {challengeSession.currentIndex + 1} / {challengeSession.questions.length}
              </span>
            </div>
            <div className="w-full bg-shu/10 rounded-full h-1.5">
              <div
                className="bg-shu h-1.5 rounded-full transition-all"
                style={{
                  width: `${((challengeSession.currentIndex + 1) / challengeSession.questions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <QuestionCard
            question={currentQuestion}
            questionNumber={challengeSession.currentIndex + 1}
            totalQuestions={challengeSession.questions.length}
            selectedIndex={currentAnswer}
            onSelectChoice={setCurrentAnswer}
            showHint={false}
            showFeedback={false}
          />

          <div className="fixed bottom-14 left-0 right-0 px-4 py-4 bg-washi/95 backdrop-blur-md border-t border-sumi/10 z-40">
            <button
              onClick={() => currentAnswer !== null && handleChallengeAnswer(currentAnswer)}
              disabled={currentAnswer === null}
              className={`w-full font-bold py-3 rounded-xl text-sm ${
                currentAnswer === null
                  ? "bg-sumi/10 text-sumi/40 cursor-not-allowed"
                  : "bg-shu text-white"
              }`}
            >
              回答する
            </button>
          </div>
        </div>
      </>
    );
  }

  // Phase: Challenge Result
  if (phase === "challenge-result" && challengeResult) {
    return (
      <>
        <TopBar title="診断結果" />
        <div className="px-4 pt-4 pb-20">
          <div className="bg-kin/10 rounded-xl border border-kin/20 p-4 mb-6">
            <p className="text-sm font-medium text-sumi mb-1">
              診断テスト完了
            </p>
            <p className="text-xs text-sumi/70">
              弱点カテゴリーを特定しました
            </p>
          </div>

          <ResultChart
            categoryResults={challengeResult.categoryResults}
            totalCorrect={challengeResult.totalCorrect}
            totalQuestions={challengeResult.totalQuestions}
          />

          <div className="fixed bottom-14 left-0 right-0 px-4 py-4 bg-washi/95 backdrop-blur-md border-t border-sumi/10 z-40">
            <button
              onClick={startExplanation}
              className="w-full bg-shu text-white font-bold py-3 rounded-xl text-sm"
            >
              ポイント解説へ進む
            </button>
          </div>
        </div>
      </>
    );
  }

  // Phase: Adaptive Explanation (always shows — ok categories get key point + badge)
  if (phase === "explanation" && filteredLesson) {
    return (
      <LessonViewer
        lesson={filteredLesson}
        onComplete={() => startPractice()}
      />
    );
  }

  // Phase: Practice
  if (phase === "practice" && practiceSession) {
    const currentQuestion =
      practiceSession.questions[practiceSession.currentIndex];
    if (!currentQuestion) return null;

    return (
      <>
        <TopBar title="練習テスト" showBack />
        <div className="px-4 pt-4 pb-20 space-y-4">
          {/* Progress */}
          <div className="bg-kin/10 rounded-xl border border-kin/20 p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-sumi/70">
                練習中（ヒント・解説あり）
              </span>
              <span className="text-xs text-sumi/60">
                {practiceSession.currentIndex + 1} / {practiceSession.questions.length}
              </span>
            </div>
            <div className="w-full bg-kin/20 rounded-full h-1.5">
              <div
                className="bg-kin h-1.5 rounded-full transition-all"
                style={{
                  width: `${((practiceSession.currentIndex + 1) / practiceSession.questions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <QuestionCard
            question={currentQuestion}
            questionNumber={practiceSession.currentIndex + 1}
            totalQuestions={practiceSession.questions.length}
            selectedIndex={currentAnswer}
            onSelectChoice={(index) => !practiceSubmitted && setCurrentAnswer(index)}
            showHint={showHint}
            showFeedback={practiceSubmitted}
          />

          <div className="fixed bottom-14 left-0 right-0 px-4 py-4 bg-washi/95 backdrop-blur-md border-t border-sumi/10 z-40 space-y-2">
            {!practiceSubmitted && currentQuestion.hint && (
              <button
                onClick={() => setShowHint(!showHint)}
                className="w-full bg-shu/5 text-shu font-medium py-2 rounded-xl text-sm border border-shu/20"
              >
                {showHint ? "ヒントを隠す" : "💡 ヒントを見る"}
              </button>
            )}
            <button
              onClick={() => currentAnswer !== null && handlePracticeAnswer(currentAnswer)}
              disabled={currentAnswer === null || practiceSubmitted}
              className={`w-full font-bold py-3 rounded-xl text-sm ${
                currentAnswer === null || practiceSubmitted
                  ? "bg-sumi/10 text-sumi/40 cursor-not-allowed"
                  : "bg-shu text-white"
              }`}
            >
              {practiceSubmitted ? "次の問題へ..." : "回答する"}
            </button>
          </div>
        </div>
      </>
    );
  }

  // Phase: Practice Result
  if (phase === "practice-result" && practiceResult) {
    return (
      <>
        <TopBar title="練習結果" />
        <div className="px-4 pt-4 pb-20">
          <div className="bg-kin/10 rounded-xl border border-kin/20 p-4 mb-6">
            <p className="text-sm font-medium text-sumi mb-1">
              練習テスト完了
            </p>
            <p className="text-xs text-sumi/70">
              診断テストと比較して成長を確認しましょう
            </p>
          </div>

          <ResultChart
            categoryResults={practiceResult.categoryResults}
            totalCorrect={practiceResult.totalCorrect}
            totalQuestions={practiceResult.totalQuestions}
          />

          <div className="fixed bottom-14 left-0 right-0 px-4 py-4 bg-washi/95 backdrop-blur-md border-t border-sumi/10 z-40">
            <button
              onClick={showComparison}
              className="w-full bg-shu text-white font-bold py-3 rounded-xl text-sm"
            >
              診断結果と比較する
            </button>
          </div>
        </div>
      </>
    );
  }

  // Phase: Comparison
  if (
    phase === "comparison" &&
    challengeResult &&
    practiceResult
  ) {
    const improvement = practiceResult.accuracy - challengeResult.accuracy;
    const categoryChanges = challengeResult.categoryResults.map((chall) => {
      const prac = practiceResult.categoryResults.find(
        (p) => p.categoryId === chall.categoryId,
      );
      return {
        categoryId: chall.categoryId,
        label: chall.label,
        before: chall.accuracy,
        after: prac?.accuracy || 0,
        change: (prac?.accuracy || 0) - chall.accuracy,
      };
    });

    const comparison: ComparisonResult = {
      challenge: challengeResult,
      practice: practiceResult,
      improvement,
      categoryChanges,
    };

    return <ComparisonView comparison={comparison} onFinish={() => navigate(-1)} />;
  }

  return null;
}

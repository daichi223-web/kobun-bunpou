import type { Question } from "../../types/quiz";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedIndex: number | null;
  onSelectChoice: (index: number) => void;
  showHint: boolean;
  showFeedback: boolean;
  disabled?: boolean;
}

/**
 * Displays a quiz question with multiple choice options.
 * Used in both challenge and practice phases.
 */
export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedIndex,
  onSelectChoice,
  showHint,
  showFeedback,
  disabled = false,
}: QuestionCardProps) {
  const isCorrect = selectedIndex === question.correctIndex;
  const hasAnswered = selectedIndex !== null;

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl border border-sumi/5 shadow-sm overflow-hidden">
      {/* Question header */}
      <div className="px-4 py-3 bg-sumi/3 border-b border-sumi/5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-sumi/50">
            問題 {questionNumber} / {totalQuestions}
          </span>
          <span className="text-xs text-sumi/40">
            {question.categoryId}
          </span>
        </div>
      </div>

      {/* Question text */}
      <div className="px-4 py-6">
        <p className="text-lg font-bold text-sumi leading-relaxed">
          {question.text}
        </p>

        {/* Kobun sentence if available */}
        {question.kobunSentence && (
          <div className="mt-4 p-3 bg-kin/10 rounded-lg border border-kin/20">
            <p className="text-base text-sumi/80 font-serif">
              {question.kobunSentence}
            </p>
            {question.kobunSource && (
              <p className="text-xs text-sumi/50 mt-1">
                — {question.kobunSource}
              </p>
            )}
          </div>
        )}

        {/* Hint (if enabled) */}
        {showHint && question.hint && (
          <div className="mt-4 p-3 bg-kin/10 rounded-lg border border-kin/20">
            <div className="flex items-start gap-2">
              <span className="text-sm">💡</span>
              <div className="flex-1">
                <p className="text-xs font-medium text-sumi/70 mb-1">
                  ヒント
                </p>
                <p className="text-sm text-sumi">{question.hint}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Choices */}
      <div className="px-4 pb-4 space-y-2">
        {question.choices.map((choice, index) => {
          const isSelected = selectedIndex === index;
          const isCorrectChoice = index === question.correctIndex;
          const shouldShowCorrect = showFeedback && isCorrectChoice;
          const shouldShowWrong = showFeedback && isSelected && !isCorrect;

          let bgClass = "bg-white/40 hover:bg-white/60";
          let borderClass = "border-sumi/10";
          let textClass = "text-sumi";

          if (isSelected && !showFeedback) {
            bgClass = "bg-shu/10";
            borderClass = "border-shu/30";
            textClass = "text-sumi";
          }

          if (shouldShowCorrect) {
            bgClass = "bg-green-50";
            borderClass = "border-green-300";
            textClass = "text-green-900";
          }

          if (shouldShowWrong) {
            bgClass = "bg-red-50";
            borderClass = "border-red-300";
            textClass = "text-red-900";
          }

          return (
            <button
              key={index}
              onClick={() => !disabled && !(showFeedback && hasAnswered) && onSelectChoice(index)}
              disabled={disabled || (showFeedback && hasAnswered)}
              className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${bgClass} ${borderClass} ${
                disabled || (showFeedback && hasAnswered)
                  ? "cursor-default"
                  : "cursor-pointer"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                    isSelected ? borderClass : "border-sumi/20"
                  }`}
                >
                  {String.fromCharCode(65 + index)}
                </span>
                <span className={`flex-1 text-sm font-medium ${textClass}`}>
                  {choice.text}
                </span>
                {shouldShowCorrect && <span className="text-lg">✓</span>}
                {shouldShowWrong && <span className="text-lg">✗</span>}
              </div>
            </button>
          );
        })}
      </div>

      {/* Feedback (if enabled and answered) */}
      {showFeedback && hasAnswered && (
        <div className="px-4 pb-4">
          <div
            className={`p-4 rounded-xl ${
              isCorrect
                ? "bg-green-50/70 border border-green-200/50"
                : "bg-red-50/70 border border-red-200/50"
            }`}
          >
            <p
              className={`text-sm font-bold mb-2 ${
                isCorrect ? "text-green-800" : "text-red-800"
              }`}
            >
              {isCorrect ? "正解！" : "不正解"}
            </p>
            <p className="text-sm text-sumi/80 leading-relaxed">
              {question.explanation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

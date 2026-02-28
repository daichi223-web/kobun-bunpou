import { useState } from "react";
import type { ChallengeBlock } from "../../../types/topic";

interface ChallengeCardProps extends ChallengeBlock {
  onComplete?: () => void;
}

export function ChallengeCardView({
  question,
  choices,
  correctIndex,
  explanation,
  hint,
  onComplete,
}: ChallengeCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const hasAnswered = selectedIndex !== null;
  const isCorrect = selectedIndex === correctIndex;

  const handleSelect = (index: number) => {
    if (hasAnswered) return;
    setSelectedIndex(index);
    setShowFeedback(true);
    onComplete?.();
  };

  return (
    <div className="px-4 py-3">
      <div className="bg-white/60 backdrop-blur rounded-2xl border border-sumi/5 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="px-4 py-2.5 bg-shu/5 border-b border-shu/10">
          <span className="text-xs font-bold text-shu/70">
            確認クイズ
          </span>
        </div>

        {/* Question */}
        <div className="px-4 py-5">
          <p className="text-base font-bold text-sumi leading-relaxed">
            {question}
          </p>

          {/* Hint toggle */}
          {hint && !showFeedback && (
            <button
              onClick={() => setShowHint(!showHint)}
              className="mt-3 text-xs text-kin font-medium"
            >
              {showHint ? "▲ ヒントを閉じる" : "▼ ヒントを見る"}
            </button>
          )}
          {showHint && !showFeedback && hint && (
            <div className="mt-2 p-3 bg-kin/10 rounded-lg border border-kin/20">
              <p className="text-sm text-sumi/70">{hint}</p>
            </div>
          )}
        </div>

        {/* Choices */}
        <div className="px-4 pb-4 space-y-2">
          {choices.map((choice, index) => {
            const isSelected = selectedIndex === index;
            const isCorrectChoice = index === correctIndex;
            const shouldShowCorrect = showFeedback && isCorrectChoice;
            const shouldShowWrong = showFeedback && isSelected && !isCorrect;

            let bgClass = "bg-white/40 hover:bg-white/70";
            let borderClass = "border-sumi/10";

            if (isSelected && !showFeedback) {
              bgClass = "bg-shu/10";
              borderClass = "border-shu/30";
            }
            if (shouldShowCorrect) {
              bgClass = "bg-green-50";
              borderClass = "border-green-300";
            }
            if (shouldShowWrong) {
              bgClass = "bg-red-50";
              borderClass = "border-red-300";
            }

            return (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                disabled={hasAnswered}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${bgClass} ${borderClass} ${
                  hasAnswered ? "cursor-default" : "cursor-pointer"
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
                  <span className="flex-1 text-sm font-medium text-sumi">
                    {choice}
                  </span>
                  {shouldShowCorrect && (
                    <span className="text-green-600 text-lg font-bold">
                      &#x2713;
                    </span>
                  )}
                  {shouldShowWrong && (
                    <span className="text-red-500 text-lg font-bold">
                      &#x2717;
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div className="px-4 pb-4">
            <div
              className={`p-4 rounded-xl ${
                isCorrect
                  ? "bg-green-50/70 border border-green-200/50"
                  : "bg-red-50/70 border border-red-200/50"
              }`}
            >
              <p
                className={`text-sm font-bold mb-1 ${
                  isCorrect ? "text-green-800" : "text-red-800"
                }`}
              >
                {isCorrect ? "正解！" : "不正解"}
              </p>
              <p className="text-sm text-sumi/80 leading-relaxed">
                {explanation}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

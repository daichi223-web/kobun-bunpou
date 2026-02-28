import { useState } from "react";
import type { DialogueBlock } from "../../../types/topic";

type Props = DialogueBlock & { onComplete?: () => void };

/**
 * チャットバブルUI — 先生:左、生徒:右
 * タップで次のターンが表示される。
 */
export function DialogueView({ turns, onComplete }: Props) {
  const [visibleCount, setVisibleCount] = useState(1);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});

  const visibleTurns = turns.slice(0, visibleCount);
  const currentTurn = turns[visibleCount - 1];
  const needsChoice =
    currentTurn?.choices &&
    currentTurn.correctIndex !== undefined &&
    selectedAnswers[visibleCount - 1] === undefined;
  const isComplete = visibleCount >= turns.length;

  const handleNext = () => {
    if (needsChoice) return;
    if (isComplete) {
      onComplete?.();
    } else {
      setVisibleCount((c) => c + 1);
    }
  };

  const handleChoiceSelect = (turnIdx: number, choiceIdx: number) => {
    if (selectedAnswers[turnIdx] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [turnIdx]: choiceIdx }));
  };

  return (
    <div className="px-4 py-2 space-y-3">
      {visibleTurns.map((turn, i) => {
        const isTeacher = turn.speaker === "teacher";
        const selected = selectedAnswers[i];
        return (
          <div
            key={i}
            className={`flex ${isTeacher ? "justify-start" : "justify-end"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                isTeacher
                  ? "bg-white/80 border border-sumi/10 text-sumi rounded-bl-md"
                  : "bg-shu/10 border border-shu/15 text-sumi rounded-br-md"
              }`}
            >
              <p className="text-[10px] font-bold mb-1 opacity-50">
                {isTeacher ? "先生" : "生徒"}
              </p>
              <p className="whitespace-pre-wrap">{turn.text}</p>
              {turn.choices && (
                <div className="mt-2 space-y-1.5">
                  {turn.choices.map((choice, ci) => {
                    const isSelected = selected === ci;
                    const isCorrect = ci === turn.correctIndex;
                    const showResult = selected !== undefined;
                    let cls =
                      "border border-sumi/10 rounded-lg px-3 py-1.5 text-xs cursor-pointer transition-colors";
                    if (showResult && isCorrect) {
                      cls += " bg-emerald-50 border-emerald-300 text-emerald-800";
                    } else if (showResult && isSelected && !isCorrect) {
                      cls += " bg-red-50 border-red-300 text-red-700";
                    } else {
                      cls += " bg-white/60 hover:bg-white/80";
                    }
                    return (
                      <button
                        key={ci}
                        className={cls}
                        onClick={() => handleChoiceSelect(i, ci)}
                        disabled={showResult}
                      >
                        {choice}
                      </button>
                    );
                  })}
                  {selected !== undefined && turn.explanation && (
                    <p className="text-xs text-sumi/60 mt-1 italic">
                      {turn.explanation}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {!isComplete && !needsChoice && (
        <button
          onClick={handleNext}
          className="w-full text-center text-sm text-shu font-medium py-2"
        >
          次へ →
        </button>
      )}
    </div>
  );
}

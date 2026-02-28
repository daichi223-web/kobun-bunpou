import { useState, useCallback, useEffect } from "react";
import type { ContentBlock, LessonData } from "../../types/topic";
import { StepRenderer } from "./StepRenderer";

interface LessonViewerProps {
  lesson: LessonData;
  onComplete: (stats: { totalSteps: number }) => void;
}

/** Does this block require user interaction before advancing? */
function requiresInteraction(block: ContentBlock): boolean {
  return block.type === "challenge" || block.type === "reveal";
}

/**
 * Step-by-step lesson viewer.
 * Shows 1 content block per screen with progress bar and navigation.
 */
export function LessonViewer({ lesson, onComplete }: LessonViewerProps) {
  // Flatten all steps from all sections
  const allSteps = lesson.sections.flatMap((section) =>
    section.steps.map((step, stepIdx) => ({
      step,
      sectionHeading: section.heading,
      isFirstInSection: stepIdx === 0,
    })),
  );

  const totalSteps = allSteps.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [stepCompleted, setStepCompleted] = useState(false);
  const current = allSteps[currentIndex];

  // Reset interaction gate when step changes
  useEffect(() => {
    setStepCompleted(false);
  }, [currentIndex]);

  const canAdvance =
    !current || !requiresInteraction(current.step) || stepCompleted;

  const handleNext = useCallback(() => {
    if (!canAdvance) return;
    if (currentIndex >= totalSteps - 1) {
      onComplete({ totalSteps });
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [canAdvance, currentIndex, totalSteps, onComplete]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  }, [currentIndex]);

  if (!current) return null;

  const progress = ((currentIndex + 1) / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-washi flex flex-col">
      {/* Progress bar */}
      <div className="bg-washi/95 backdrop-blur-md px-4 py-3 border-b border-sumi/10 sticky top-0 z-40">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-sumi/50">{lesson.title}</span>
          <span className="text-sm font-bold text-shu">
            {currentIndex + 1} / {totalSteps}
          </span>
        </div>
        <div className="w-full bg-sumi/10 rounded-full h-1.5">
          <div
            className="bg-shu h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Section heading (shown at first step of each section) */}
      {current.isFirstInSection && (
        <div className="px-4 pt-4">
          <p className="text-xs text-sumi/40 font-medium uppercase tracking-wider">
            セクション
          </p>
          <h2 className="text-lg font-bold text-sumi mt-0.5">
            {current.sectionHeading}
          </h2>
        </div>
      )}

      {/* Content block */}
      <div className="flex-1 pt-2">
        <StepRenderer
          block={current.step}
          onStepComplete={() => setStepCompleted(true)}
        />
      </div>

      {/* Navigation */}
      <div className="px-4 py-4 bg-washi/95 backdrop-blur-md border-t border-sumi/10 sticky bottom-0">
        <div className="flex gap-3">
          {currentIndex > 0 && (
            <button
              onClick={handlePrev}
              className="px-4 py-3 rounded-xl border border-sumi/10 text-sumi/60 text-sm font-medium"
            >
              ← 戻る
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!canAdvance}
            className={`flex-1 font-bold py-3 rounded-xl text-sm transition-colors ${
              canAdvance
                ? "bg-shu text-white"
                : "bg-sumi/10 text-sumi/30 cursor-not-allowed"
            }`}
          >
            {currentIndex >= totalSteps - 1 ? "完了" : "次へ →"}
          </button>
        </div>
      </div>
    </div>
  );
}

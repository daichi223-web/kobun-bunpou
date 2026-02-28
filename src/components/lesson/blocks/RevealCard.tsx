import { useState } from "react";
import type { RevealBlock } from "../../../types/topic";
import { RichText } from "./RichText";

interface RevealCardProps extends RevealBlock {
  onComplete?: () => void;
}

export function RevealCardView({
  prompt,
  content,
  onComplete,
}: RevealCardProps) {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    if (revealed) return;
    setRevealed(true);
    onComplete?.();
  };

  return (
    <div className="px-4 py-3">
      <div className="bg-white/60 backdrop-blur rounded-2xl border border-sumi/5 shadow-sm overflow-hidden">
        {/* Prompt */}
        <div className="px-5 pt-5 pb-3">
          <p className="text-base font-bold text-sumi leading-relaxed">
            <RichText text={prompt} />
          </p>
        </div>

        {/* Reveal area */}
        <div className="px-5 pb-5">
          {!revealed ? (
            <button
              onClick={handleReveal}
              className="w-full py-4 rounded-xl bg-sumi/5 border-2 border-dashed border-sumi/15 hover:bg-sumi/8 transition-colors flex items-center justify-center gap-2"
            >
              <span className="text-sumi/40 text-sm font-medium">
                タップして確認
              </span>
              <span className="text-sumi/30 text-lg">&#x25BC;</span>
            </button>
          ) : (
            <div className="py-4 px-4 rounded-xl bg-kin/10 border border-kin/20 animate-[slide-up_0.3s_ease-out]">
              <p className="text-sm text-sumi/80 leading-relaxed whitespace-pre-wrap">
                <RichText
                  text={content}
                  emphasisClass="font-bold text-sumi bg-kin/20 px-0.5 rounded-sm"
                />
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

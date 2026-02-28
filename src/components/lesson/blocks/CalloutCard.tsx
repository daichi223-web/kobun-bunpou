import type { CalloutBlock } from "../../../types/topic";
import { RichText } from "./RichText";

const VARIANT = {
  question: {
    icon: "?",
    bg: "bg-amber-50/70",
    border: "border-amber-300/50",
    iconBg: "bg-amber-400",
    text: "text-amber-900",
  },
  insight: {
    icon: "!",
    bg: "bg-emerald-50/70",
    border: "border-emerald-300/50",
    iconBg: "bg-emerald-500",
    text: "text-emerald-900",
  },
  puzzle: {
    icon: "\u2731",
    bg: "bg-violet-50/70",
    border: "border-violet-300/50",
    iconBg: "bg-violet-500",
    text: "text-violet-900",
  },
} as const;

export function CalloutCardView({ kind, content }: CalloutBlock) {
  const v = VARIANT[kind];

  return (
    <div className="px-4 py-3">
      <div
        className={`${v.bg} border ${v.border} rounded-2xl p-5 flex items-start gap-4`}
      >
        <span
          className={`${v.iconBg} text-white w-8 h-8 rounded-full flex items-center justify-center text-lg font-bold shrink-0`}
        >
          {v.icon}
        </span>
        <p className={`${v.text} text-base leading-relaxed font-medium`}>
          <RichText text={content} emphasisClass={`font-bold ${v.text}`} />
        </p>
      </div>
    </div>
  );
}

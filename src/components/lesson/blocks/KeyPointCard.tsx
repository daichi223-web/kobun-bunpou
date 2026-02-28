import type { KeyPointBlock } from "../../../types/topic";
import { RichText } from "./RichText";

export function KeyPointCardView({ points }: KeyPointBlock) {
  return (
    <div className="px-4 py-3">
      <div className="bg-emerald-50/70 border-l-4 border-emerald-500/70 rounded-r-xl p-4">
        <p className="text-xs font-bold text-emerald-700 mb-2">
          学習のポイント
        </p>
        <ul className="space-y-1.5">
          {points.map((point, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-emerald-800"
            >
              <span className="text-emerald-500/50 mt-0.5 shrink-0">●</span>
              <span>
                <RichText
                  text={point}
                  emphasisClass="font-bold text-emerald-900"
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

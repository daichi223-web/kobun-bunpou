import { useState } from "react";
import type { TipBlock } from "../../../types/topic";
import { RichText } from "./RichText";

export function TipBoxView({ title, content }: TipBlock) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="px-4 py-3">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left bg-blue-50/70 border-l-4 border-blue-400/70 rounded-r-xl p-4 hover:bg-blue-100/70 transition-colors"
      >
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-blue-800">{title}</p>
          <span className="text-blue-400 text-xs ml-2 shrink-0">
            {expanded ? "▲" : "▼"}
          </span>
        </div>
        {expanded && (
          <p className="text-sm text-blue-700 leading-relaxed mt-2 whitespace-pre-wrap">
            <RichText text={content} emphasisClass="font-bold text-blue-900" />
          </p>
        )}
      </button>
    </div>
  );
}

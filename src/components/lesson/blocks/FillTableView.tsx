import { useState } from "react";
import type { FillTableBlock } from "../../../types/topic";

type Props = FillTableBlock;

/**
 * 書き込み式活用表 — 空欄セルをタップで正解表示
 */
export function FillTableView({ title, word, conjugationType, rows }: Props) {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  const toggleReveal = (idx: number) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  };

  return (
    <div className="px-4 py-2">
      <h3 className="text-sm font-bold text-sumi mb-1">{title}</h3>
      <p className="text-xs text-sumi/50 mb-3">
        {word}（{conjugationType}）
      </p>

      <div className="bg-white/60 border border-sumi/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-sumi/5 border-b border-sumi/10">
              <th className="px-3 py-2 text-left text-sumi/60 font-medium text-xs">
                活用形
              </th>
              <th className="px-3 py-2 text-left text-sumi/60 font-medium text-xs">
                活用語尾
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b border-sumi/5 last:border-b-0">
                <td className="px-3 py-2 text-sumi font-medium">{row.form}</td>
                <td className="px-3 py-2">
                  {row.blank && !revealed.has(i) ? (
                    <button
                      onClick={() => toggleReveal(i)}
                      className="bg-shu/10 border border-shu/20 text-shu text-xs font-medium px-3 py-1 rounded-md hover:bg-shu/15 transition-colors"
                    >
                      タップで確認
                    </button>
                  ) : (
                    <span
                      className={`font-bold ${revealed.has(i) ? "text-shu" : "text-sumi"}`}
                    >
                      {row.answer}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

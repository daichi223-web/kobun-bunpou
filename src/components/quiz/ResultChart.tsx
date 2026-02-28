import type { CategoryResult } from "../../types/quiz";

interface ResultChartProps {
  categoryResults: CategoryResult[];
  totalCorrect: number;
  totalQuestions: number;
}

/**
 * Displays quiz results as a pie chart and category breakdown table.
 */
export function ResultChart({
  categoryResults,
  totalCorrect,
  totalQuestions,
}: ResultChartProps) {
  const accuracy = totalQuestions > 0 ? totalCorrect / totalQuestions : 0;
  const accuracyPercent = Math.round(accuracy * 100);

  // Simple pie chart using conic-gradient
  const correctPercent = (totalCorrect / totalQuestions) * 100;
  const pieStyle = {
    background: `conic-gradient(
      #10b981 0deg ${correctPercent * 3.6}deg,
      #ef4444 ${correctPercent * 3.6}deg 360deg
    )`,
  };

  return (
    <div className="space-y-6">
      {/* Pie chart */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div
            className="w-32 h-32 rounded-full"
            style={pieStyle}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-washi flex items-center justify-center">
              <div className="text-center">
                <p className="text-2xl font-bold text-sumi">
                  {accuracyPercent}%
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-sumi/60">
              正解: {totalCorrect}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-sumi/60">
              不正解: {totalQuestions - totalCorrect}
            </span>
          </div>
        </div>
      </div>

      {/* Category breakdown table */}
      <div className="bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm overflow-hidden">
        <div className="px-4 py-3 bg-sumi/3 border-b border-sumi/5">
          <h3 className="text-sm font-bold text-sumi">
            カテゴリー別結果
          </h3>
        </div>
        <div className="divide-y divide-sumi/5">
          {categoryResults.map((cat) => {
            const catPercent = Math.round(cat.accuracy * 100);
            let levelColor = "text-green-600 bg-green-50";
            let levelLabel = "理解できている";

            if (cat.level === "weak") {
              levelColor = "text-red-600 bg-red-50";
              levelLabel = "要復習";
            } else if (cat.level === "shaky") {
              levelColor = "text-amber-600 bg-amber-50";
              levelLabel = "要練習";
            }

            return (
              <div key={cat.categoryId} className="px-4 py-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-sumi">
                    {cat.label}
                  </span>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded ${levelColor}`}
                  >
                    {levelLabel}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="h-2 bg-sumi/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          cat.level === "weak"
                            ? "bg-red-500"
                            : cat.level === "shaky"
                              ? "bg-amber-500"
                              : "bg-green-500"
                        }`}
                        style={{ width: `${catPercent}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-bold text-sumi/60 w-16 text-right">
                    {cat.correct} / {cat.total}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import type { ComparisonResult } from "../../types/quiz";
import { ResultChart } from "./ResultChart";

interface ComparisonViewProps {
  comparison: ComparisonResult;
  onFinish: () => void;
}

/**
 * Displays challenge vs practice comparison with improvement metrics.
 */
export function ComparisonView({ comparison, onFinish }: ComparisonViewProps) {
  const improvementPercent = Math.round(comparison.improvement * 100);
  const isImproved = comparison.improvement > 0;

  return (
    <div className="min-h-screen bg-washi pb-20">
      {/* Header */}
      <div className="bg-sumi text-white px-4 py-8">
        <h1 className="text-2xl font-bold mb-2">学習成果</h1>
        <p className="text-white/70 text-sm">
          診断 → 学習 → 練習の3ステップが完了しました
        </p>
      </div>

      {/* Improvement summary */}
      <div className="px-4 py-6">
        <div className="bg-white/60 backdrop-blur rounded-2xl border border-sumi/5 shadow-sm p-6 mb-6">
          <div className="text-center">
            <p className="text-sm text-sumi/50 mb-2">全体の向上率</p>
            <p
              className={`text-5xl font-bold mb-2 ${
                isImproved ? "text-green-600" : "text-sumi/60"
              }`}
            >
              {isImproved ? "+" : ""}
              {improvementPercent}%
            </p>
            {isImproved ? (
              <p className="text-sm text-green-700 font-medium">
                練習で理解が深まりました！
              </p>
            ) : improvementPercent === 0 ? (
              <p className="text-sm text-sumi/60">
                同じ正答率を維持しました
              </p>
            ) : (
              <p className="text-sm text-sumi/60">
                引き続き復習しましょう
              </p>
            )}
          </div>
        </div>

        {/* Category changes table */}
        <div className="bg-white/60 backdrop-blur rounded-2xl border border-sumi/5 shadow-sm overflow-hidden mb-6">
          <div className="px-4 py-3 bg-sumi/3 border-b border-sumi/5">
            <h3 className="text-sm font-bold text-sumi">
              カテゴリー別の変化
            </h3>
          </div>
          <div className="divide-y divide-sumi/5">
            {comparison.categoryChanges.map((change) => {
              const changeDelta = change.after - change.before;
              const changePercent = Math.round(changeDelta * 100);
              const isPositive = changeDelta > 0;

              return (
                <div key={change.categoryId} className="px-4 py-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-sumi">
                      {change.label}
                    </span>
                    <span
                      className={`text-sm font-bold ${
                        isPositive
                          ? "text-green-600"
                          : changeDelta === 0
                            ? "text-sumi/50"
                            : "text-red-600"
                      }`}
                    >
                      {isPositive ? "+" : ""}
                      {changePercent}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-sumi/50">
                    <span>診断: {Math.round(change.before * 100)}%</span>
                    <span>→</span>
                    <span>練習: {Math.round(change.after * 100)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Before/After charts */}
        <div className="grid grid-cols-1 gap-4 mb-6">
          <div className="bg-white/60 backdrop-blur rounded-2xl border border-sumi/5 shadow-sm p-4">
            <h3 className="text-sm font-bold text-sumi mb-4">
              診断結果（学習前）
            </h3>
            <ResultChart
              categoryResults={comparison.challenge.categoryResults}
              totalCorrect={comparison.challenge.totalCorrect}
              totalQuestions={comparison.challenge.totalQuestions}
            />
          </div>

          <div className="bg-white/60 backdrop-blur rounded-2xl border border-sumi/5 shadow-sm p-4">
            <h3 className="text-sm font-bold text-sumi mb-4">
              練習結果（学習後）
            </h3>
            <ResultChart
              categoryResults={comparison.practice.categoryResults}
              totalCorrect={comparison.practice.totalCorrect}
              totalQuestions={comparison.practice.totalQuestions}
            />
          </div>
        </div>

        {/* Next steps */}
        <div className="bg-kin/10 rounded-2xl border border-kin/20 p-4">
          <p className="text-sm font-medium text-sumi mb-2">
            次のステップ
          </p>
          <ul className="text-sm text-sumi/80 space-y-1">
            <li>• 弱点カテゴリーを重点的に復習しましょう</li>
            <li>• 類似問題に挑戦して定着を図りましょう</li>
            <li>• 時間を空けて再度チャレンジしてみましょう</li>
          </ul>
        </div>
      </div>

      {/* Finish button */}
      <div className="fixed bottom-14 left-0 right-0 px-4 py-4 bg-washi/95 backdrop-blur-md border-t border-sumi/10 z-40">
        <button
          onClick={onFinish}
          className="w-full bg-shu text-white font-bold py-3 rounded-xl text-sm"
        >
          完了
        </button>
      </div>
    </div>
  );
}

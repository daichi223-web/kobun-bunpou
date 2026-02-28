import { useState, useCallback } from "react";
import type { IdentificationFlowBlock } from "../../../types/topic";

type Props = IdentificationFlowBlock & { onComplete?: () => void };

/**
 * 識別フロー — 分岐ツリー型判定
 * ユーザーが条件を選んで判定を進める。
 */
export function IdentificationFlowView({
  target,
  description,
  nodes,
  onComplete,
}: Props) {
  const [path, setPath] = useState<string[]>([nodes[0]?.id].filter(Boolean));
  const [result, setResult] = useState<string | null>(null);

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const handleOption = useCallback(
    (nextId: string | null, resultText?: string) => {
      if (resultText) {
        setResult(resultText);
        onComplete?.();
      } else if (nextId) {
        setPath((prev) => [...prev, nextId]);
      }
    },
    [onComplete],
  );

  const handleReset = useCallback(() => {
    setPath([nodes[0]?.id].filter(Boolean));
    setResult(null);
  }, [nodes]);

  const currentNodeId = path[path.length - 1];
  const currentNode = currentNodeId ? nodeMap.get(currentNodeId) : undefined;

  return (
    <div className="px-4 py-2">
      <h3 className="text-sm font-bold text-sumi mb-1">
        「{target}」の識別
      </h3>
      <p className="text-xs text-sumi/50 mb-3">{description}</p>

      {/* Path so far */}
      {path.length > 1 && (
        <div className="mb-3 space-y-1">
          {path.slice(0, -1).map((nodeId) => {
            const node = nodeMap.get(nodeId);
            if (!node) return null;
            return (
              <div
                key={nodeId}
                className="text-xs text-sumi/40 pl-2 border-l-2 border-sumi/10"
              >
                {node.question}
              </div>
            );
          })}
        </div>
      )}

      {/* Current question or result */}
      {result ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
          <p className="text-sm font-bold text-emerald-800 mb-1">判定結果</p>
          <p className="text-sm text-emerald-700">{result}</p>
          <button
            onClick={handleReset}
            className="mt-3 text-xs text-emerald-600 font-medium"
          >
            もう一度 →
          </button>
        </div>
      ) : currentNode ? (
        <div className="bg-white/60 border border-sumi/10 rounded-xl p-4">
          <p className="text-sm font-bold text-sumi mb-3">
            {currentNode.question}
          </p>
          <div className="space-y-2">
            {currentNode.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleOption(opt.nextId, opt.result)}
                className="w-full text-left bg-white/80 border border-sumi/10 rounded-lg px-4 py-2.5 text-sm text-sumi hover:border-shu/30 hover:bg-shu/5 transition-colors"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

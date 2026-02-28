import type { FlowchartBlock } from "../../../types/topic";

export function FlowchartView({ target, steps }: FlowchartBlock) {
  return (
    <div className="px-4 py-3">
      <div className="bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm p-4">
        <p className="font-bold text-sumi text-sm mb-3">
          {target}の識別フロー
        </p>
        <div className="space-y-2">
          {steps.map((step, i) => (
            <div
              key={i}
              className="bg-kin/10 border border-kin/20 rounded-lg p-3"
            >
              <p className="text-sm font-medium text-sumi">
                STEP {i + 1}: {step.condition}
              </p>
              <div className="flex gap-4 mt-2 text-xs">
                <span className="text-emerald-600">YES → {step.yes}</span>
                <span className="text-sumi/40">NO → {step.no}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

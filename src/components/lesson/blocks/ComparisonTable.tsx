import type { ComparisonBlock } from "../../../types/topic";
import { RichText } from "./RichText";

export function ComparisonTableView({ title, items }: ComparisonBlock) {
  return (
    <div className="px-4 py-3">
      <div className="bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm overflow-hidden">
        <div className="px-4 py-2.5 bg-sumi/3 border-b border-sumi/5">
          <span className="font-bold text-sumi text-sm">{title}</span>
        </div>
        <div className="divide-y divide-sumi/5">
          {items.map((item, i) => (
            <div key={i} className="px-4 py-3">
              <p className="font-medium text-sumi text-sm">{item.label}</p>
              <p className="text-sm text-sumi/60 mt-1">
                <RichText text={item.description} />
              </p>
              {item.example && (
                <p className="kobun text-sm text-sumi/50 mt-1">
                  例: {item.example}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

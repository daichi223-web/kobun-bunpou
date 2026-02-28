import type { MnemonicBlock } from "../../../types/topic";

export function MnemonicCardView({ phrase, breakdown }: MnemonicBlock) {
  return (
    <div className="px-4 py-3">
      <div className="bg-violet-50/70 border border-violet-200/50 rounded-xl shadow-sm p-4">
        <p className="text-xs text-violet-500 font-medium mb-1">覚え方</p>
        <p className="text-lg font-bold text-violet-700 text-center mb-3 tracking-widest">{phrase}</p>
        <div className="flex justify-center gap-3 flex-wrap">
          {breakdown.map((item, i) => (
            <div key={i} className="flex flex-col items-center min-w-[2.5rem]">
              <span className="text-2xl font-bold text-violet-700 leading-tight">
                {item.char}
              </span>
              <span className="text-xs text-violet-500 mt-1 text-center whitespace-nowrap">
                {item.word}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import type { ExampleBlock } from "../../../types/topic";

export function ExampleSentenceView({
  sentence,
  translation,
  annotations,
}: ExampleBlock) {
  return (
    <div className="px-4 py-3">
      <div className="bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm p-4">
        <p className="kobun text-lg text-sumi leading-relaxed">
          {sentence}
        </p>
        <p className="text-sm text-sumi/50 mt-2">{translation}</p>
        {annotations.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {annotations.map((ann, i) => (
              <span
                key={i}
                className="bg-kin/10 text-sumi text-xs px-2 py-1 rounded border border-kin/20"
              >
                <span className="font-bold">{ann.text}</span>
                <span className="text-sumi/50 ml-1">: {ann.label}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

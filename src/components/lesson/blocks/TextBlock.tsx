import type { TextBlock as TextBlockData } from "../../../types/topic";
import { RichText } from "./RichText";

export function TextBlockView({ content }: TextBlockData) {
  return (
    <div className="px-4 py-3">
      <p className="text-sm text-sumi/80 leading-relaxed whitespace-pre-wrap">
        <RichText text={content} />
      </p>
    </div>
  );
}

import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { LESSON_MAP } from "../../constants/meikai";
import type { MeikaiLessonId } from "../../types/curriculum";

/**
 * 課番号入力欄 — 「第__課」→ 直接ジャンプ
 */
export function LessonSearch() {
  const [value, setValue] = useState("");
  const navigate = useNavigate();

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const num = parseInt(value, 10);
      if (num >= 1 && num <= 31) {
        const id = `L${String(num).padStart(2, "0")}` as MeikaiLessonId;
        const lesson = LESSON_MAP.get(id);
        if (lesson) {
          navigate(`/lesson/${id}`);
          setValue("");
        }
      }
    },
    [value, navigate],
  );

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <span className="text-sm text-sumi/60">第</span>
      <input
        type="number"
        min={1}
        max={31}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="__"
        className="w-14 text-center bg-white/60 border border-sumi/15 rounded-lg px-2 py-1.5 text-sm font-bold text-sumi focus:outline-none focus:border-shu/40 focus:ring-1 focus:ring-shu/20"
      />
      <span className="text-sm text-sumi/60">課</span>
      <button
        type="submit"
        className="bg-shu text-white text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-shu/90 transition-colors"
      >
        Go
      </button>
    </form>
  );
}

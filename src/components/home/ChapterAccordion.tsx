import { useState } from "react";
import type { ChapterDefinition } from "../../types/curriculum";
import { LESSON_MAP, CHAPTER_COLOR_MAP } from "../../constants/meikai";
import { LessonCard } from "./LessonCard";

interface ChapterAccordionProps {
  chapter: ChapterDefinition;
  defaultOpen?: boolean;
}

export function ChapterAccordion({
  chapter,
  defaultOpen = false,
}: ChapterAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const colorClass = CHAPTER_COLOR_MAP[chapter.accentColor] ?? "";
  const lessons = chapter.lessonIds
    .map((id) => LESSON_MAP.get(id))
    .filter(Boolean);
  const availableCount = lessons.filter(
    (l) => l!.status === "available",
  ).length;

  return (
    <div className="bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm overflow-hidden">
      <button
        onClick={() => setIsOpen((o) => !o)}
        className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-white/40 transition-colors"
      >
        <div
          className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold ${colorClass}`}
        >
          {chapter.id.replace("ch", "")}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-sumi">{chapter.title}</h3>
          <p className="text-xs text-sumi/50">
            {availableCount}/{lessons.length}課
          </p>
        </div>
        <svg
          className={`w-5 h-5 text-sumi/30 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="px-2 pb-2 space-y-0.5">
          {lessons.map(
            (lesson) =>
              lesson && (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  colorClass={colorClass}
                />
              ),
          )}
        </div>
      )}
    </div>
  );
}

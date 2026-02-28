import { CHAPTERS } from "../constants/meikai";
import { ChapterAccordion } from "../components/home/ChapterAccordion";
import { LessonSearch } from "../components/home/LessonSearch";

export function HomePage() {
  return (
    <>
      {/* Header */}
      <div className="bg-washi/95 backdrop-blur-md px-4 py-3 border-b border-sumi/10">
        <p className="text-sumi/40 text-xs">明快古典文法</p>
        <div className="flex items-center justify-between mt-1">
          <h1 className="text-xl font-bold text-sumi">31課一覧</h1>
          <LessonSearch />
        </div>
      </div>

      {/* Chapter accordions */}
      <div className="px-4 pt-4 pb-4 space-y-3">
        {CHAPTERS.map((chapter, i) => (
          <ChapterAccordion
            key={chapter.id}
            chapter={chapter}
            defaultOpen={i === 0}
          />
        ))}
      </div>
    </>
  );
}

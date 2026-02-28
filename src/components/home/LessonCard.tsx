import { Link } from "react-router-dom";
import type { MeikaiLessonDefinition } from "../../types/curriculum";

interface LessonCardProps {
  lesson: MeikaiLessonDefinition;
  colorClass: string;
}

export function LessonCard({ lesson, colorClass }: LessonCardProps) {
  const isAvailable = lesson.status === "available";

  if (!isAvailable) {
    return (
      <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-sumi/3 opacity-50">
        <div className="w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold bg-sumi/10 text-sumi/40">
          {lesson.number}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-sumi/40 truncate">{lesson.title}</p>
        </div>
        <span className="text-[10px] text-sumi/30 bg-sumi/5 px-2 py-0.5 rounded-full">
          準備中
        </span>
      </div>
    );
  }

  return (
    <Link
      to={`/lesson/${lesson.id}`}
      className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/60 transition-colors"
    >
      <div
        className={`w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold ${colorClass}`}
      >
        {lesson.number}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-sumi truncate">{lesson.title}</p>
      </div>
      <span className="text-sumi/25 text-sm">→</span>
    </Link>
  );
}

import { useParams, Link } from "react-router-dom";
import { TopBar } from "../components/layout/TopBar";
import { LESSON_MAP, CHAPTER_MAP, CHAPTER_COLOR_MAP } from "../constants/meikai";
import { LESSON_ACTIVITIES } from "../types/curriculum";
import type { MeikaiLessonId } from "../types/curriculum";

export function LessonDetailPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const lesson = lessonId
    ? LESSON_MAP.get(lessonId as MeikaiLessonId)
    : undefined;

  if (!lesson) {
    return (
      <>
        <TopBar title="課" showBack />
        <div className="px-4 pt-8 text-center text-sumi/50">
          課が見つかりません
        </div>
      </>
    );
  }

  const chapter = CHAPTER_MAP.get(lesson.chapterId);
  const colorClass = chapter
    ? CHAPTER_COLOR_MAP[chapter.accentColor] ?? ""
    : "";

  return (
    <>
      <TopBar title={`第${lesson.number}課`} showBack />

      {/* Lesson header */}
      <div className="px-4 pt-5 pb-4">
        <div className="flex items-center gap-3 mb-2">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl ${colorClass}`}
          >
            {lesson.number}
          </div>
          <div>
            <h1 className="text-lg font-bold text-sumi">{lesson.title}</h1>
            {chapter && (
              <p className="text-sm text-sumi/50">{chapter.title}</p>
            )}
          </div>
        </div>
      </div>

      {/* 4 activities */}
      <div className="px-4 space-y-3">
        {LESSON_ACTIVITIES.map((activity) => {
          const isComingSoon =
            lesson.status === "coming-soon" ||
            (activity.key !== "study" && activity.key !== "dialogue");

          if (isComingSoon && activity.key === "check") {
            // Show check/test as coming-soon for now
            return (
              <div
                key={activity.key}
                className="block bg-sumi/3 rounded-xl border border-sumi/5 p-4 opacity-50"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sumi/50">
                      {activity.label}
                    </h3>
                    <p className="text-sm text-sumi/30 mt-0.5">
                      {activity.description}
                    </p>
                  </div>
                  <span className="text-2xl opacity-40">{activity.icon}</span>
                </div>
                <p className="text-xs text-sumi/30 mt-2">準備中</p>
              </div>
            );
          }

          if (isComingSoon && activity.key === "test") {
            return (
              <div
                key={activity.key}
                className="block bg-sumi/3 rounded-xl border border-sumi/5 p-4 opacity-50"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sumi/50">
                      {activity.label}
                    </h3>
                    <p className="text-sm text-sumi/30 mt-0.5">
                      {activity.description}
                    </p>
                  </div>
                  <span className="text-2xl opacity-40">{activity.icon}</span>
                </div>
                <p className="text-xs text-sumi/30 mt-2">準備中</p>
              </div>
            );
          }

          return (
            <Link
              key={activity.key}
              to={`/lesson/${lesson.id}/${activity.key}`}
              className="block bg-white/60 backdrop-blur rounded-xl border border-sumi/10 shadow-sm p-4 hover:shadow-md hover:border-sumi/15 transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sumi">{activity.label}</h3>
                  <p className="text-sm text-sumi/50 mt-0.5">
                    {activity.description}
                  </p>
                </div>
                <span className="text-2xl">{activity.icon}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}

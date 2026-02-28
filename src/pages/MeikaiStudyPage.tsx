import { useParams, useNavigate } from "react-router-dom";
import { LESSON_MAP } from "../constants/meikai";
import { useMeikaiLesson } from "../hooks/useMeikaiLesson";
import { LessonViewer } from "../components/lesson/LessonViewer";
import type { MeikaiLessonId } from "../types/curriculum";

/**
 * まとめ+ポイント — LessonViewer を再利用して step-by-step 表示
 */
export function MeikaiStudyPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const lesson = lessonId
    ? LESSON_MAP.get(lessonId as MeikaiLessonId)
    : undefined;
  const { lesson: lessonData, loading, error } = useMeikaiLesson(
    lessonId as MeikaiLessonId | undefined,
  );

  if (!lesson) {
    return (
      <div className="min-h-screen bg-washi flex items-center justify-center">
        <p className="text-sumi/50">課が見つかりません</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-washi flex items-center justify-center">
        <p className="text-sumi/50">読み込み中...</p>
      </div>
    );
  }

  if (error || !lessonData) {
    return (
      <div className="min-h-screen bg-washi flex flex-col items-center justify-center px-4">
        <p className="text-sumi/50 mb-4">{error ?? "データが見つかりません"}</p>
        <button
          onClick={() => navigate(-1)}
          className="text-shu text-sm font-medium"
        >
          ← 戻る
        </button>
      </div>
    );
  }

  return (
    <LessonViewer
      lesson={lessonData}
      onComplete={() => {
        navigate(`/lesson/${lesson.id}`);
      }}
    />
  );
}

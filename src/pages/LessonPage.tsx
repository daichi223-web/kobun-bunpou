import { useParams, useNavigate } from "react-router-dom";
import { TOPICS } from "../constants";
import { useLesson } from "../hooks/useLesson";
import { useProgress } from "../hooks/useProgress";
import { LessonViewer } from "../components/lesson/LessonViewer";
import type { TopicId } from "../types/topic";

export function LessonPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const topic = TOPICS.find((t) => t.id === topicId);
  const { lesson, loading, error } = useLesson(topicId as TopicId | undefined);
  const { markLessonComplete } = useProgress();

  if (!topic) {
    return (
      <div className="min-h-screen bg-washi flex items-center justify-center">
        <p className="text-sumi/50">トピックが見つかりません</p>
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

  if (error || !lesson) {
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
      lesson={lesson}
      onComplete={() => {
        markLessonComplete(topic.id);
        navigate(`/topic/${topic.id}`);
      }}
    />
  );
}

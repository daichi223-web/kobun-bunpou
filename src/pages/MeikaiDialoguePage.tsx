import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { LESSON_MAP } from "../constants/meikai";
import type { MeikaiLessonId } from "../types/curriculum";
import type { DialogueData } from "../types/topic";

// Vite glob import for dialogue JSONs
const dialogueModules = import.meta.glob<{ default: DialogueData }>(
  "../../data/meikai-dialogues/L*.json",
);

/**
 * 一緒に解いてみよう — チャットバブル形式の対話
 */
export function MeikaiDialoguePage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const lesson = lessonId
    ? LESSON_MAP.get(lessonId as MeikaiLessonId)
    : undefined;

  const [dialogue, setDialogue] = useState<DialogueData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    if (!lessonId) {
      setLoading(false);
      setError("課が指定されていません");
      return;
    }

    const matchKey = Object.keys(dialogueModules).find((key) =>
      key.includes(`/${lessonId}.json`),
    );

    if (!matchKey) {
      setLoading(false);
      setError("対話データがまだ準備されていません");
      return;
    }

    dialogueModules[matchKey]()
      .then((mod) => {
        setDialogue(mod.default);
        setLoading(false);
      })
      .catch(() => {
        setError("対話データの読み込みに失敗しました");
        setLoading(false);
      });
  }, [lessonId]);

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

  if (error || !dialogue) {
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

  const turns = dialogue.turns;
  const visibleTurns = turns.slice(0, visibleCount);
  const isComplete = visibleCount >= turns.length;

  return (
    <div className="min-h-screen bg-washi flex flex-col">
      {/* Header */}
      <div className="bg-washi/95 backdrop-blur-md px-4 py-3 border-b border-sumi/10 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <span className="text-sm text-sumi/50">
            第{lesson.number}課 — 一緒に解こう
          </span>
          <span className="text-sm font-bold text-shu">
            {Math.min(visibleCount, turns.length)} / {turns.length}
          </span>
        </div>
      </div>

      {/* Chat bubbles */}
      <div className="flex-1 px-4 py-4 space-y-3 overflow-y-auto">
        {visibleTurns.map((turn, i) => {
          const isTeacher = turn.speaker === "teacher";
          return (
            <div
              key={i}
              className={`flex ${isTeacher ? "justify-start" : "justify-end"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                  isTeacher
                    ? "bg-white/80 border border-sumi/10 text-sumi rounded-bl-md"
                    : "bg-shu/10 border border-shu/15 text-sumi rounded-br-md"
                }`}
              >
                <p className="text-[10px] font-bold mb-1 opacity-50">
                  {isTeacher ? "先生" : "生徒"}
                </p>
                <p className="whitespace-pre-wrap">{turn.text}</p>
                {turn.choices && (
                  <div className="mt-2 space-y-1.5">
                    {turn.choices.map((choice, ci) => (
                      <div
                        key={ci}
                        className="bg-white/60 border border-sumi/10 rounded-lg px-3 py-1.5 text-xs"
                      >
                        {choice}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="px-4 py-4 bg-washi/95 backdrop-blur-md border-t border-sumi/10 sticky bottom-0">
        {isComplete ? (
          <button
            onClick={() => navigate(`/lesson/${lesson.id}`)}
            className="w-full bg-shu text-white font-bold py-3 rounded-xl text-sm"
          >
            完了
          </button>
        ) : (
          <button
            onClick={() => setVisibleCount((c) => c + 1)}
            className="w-full bg-shu text-white font-bold py-3 rounded-xl text-sm"
          >
            次へ →
          </button>
        )}
      </div>
    </div>
  );
}

import { useParams, Link } from "react-router-dom";
import { TopBar } from "../components/layout/TopBar";
import { TOPICS, TOPIC_COLOR_MAP } from "../constants";

export function TopicPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const topic = TOPICS.find((t) => t.id === topicId);

  if (!topic) {
    return (
      <>
        <TopBar title="トピック" showBack />
        <div className="px-4 pt-8 text-center text-sumi/50">
          トピックが見つかりません
        </div>
      </>
    );
  }

  const colors = TOPIC_COLOR_MAP[topic.accentColor] ?? "";

  return (
    <>
      <TopBar title={topic.title} showBack />

      {/* Topic header */}
      <div className="px-4 pt-5 pb-4">
        <div className="flex items-center gap-3 mb-2">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl ${colors}`}
          >
            {topic.order}
          </div>
          <div>
            <h1 className="text-lg font-bold text-sumi">{topic.title}</h1>
            <p className="text-sm text-sumi/50">{topic.subtitle}</p>
          </div>
        </div>
        <p className="text-sm text-sumi/60 mt-3">{topic.description}</p>
      </div>

      {/* Mode selection */}
      <div className="px-4 space-y-3">
        <Link
          to={`/topic/${topic.id}/lesson`}
          className="block bg-white/60 backdrop-blur rounded-xl border border-sumi/10 shadow-sm p-4 hover:shadow-md hover:border-sumi/15 transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sumi">はじめて学ぶ</h3>
              <p className="text-sm text-sumi/50 mt-0.5">
                ステップバイステップで解説
              </p>
              <p className="text-xs text-sumi/40 mt-1">
                約{topic.estimatedMinutes}分・{topic.categories.length * 3}ステップ
              </p>
            </div>
            <span className="text-2xl">📖</span>
          </div>
        </Link>

        <Link
          to={`/topic/${topic.id}/challenge`}
          className="block bg-white/60 backdrop-blur rounded-xl border border-kin/20 shadow-sm p-4 hover:shadow-md hover:border-kin/30 transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sumi">実力チェック</h3>
              <p className="text-sm text-sumi/50 mt-0.5">
                診断→弱点解説→練習
              </p>
              <p className="text-xs text-sumi/40 mt-1">
                約{topic.estimatedMinutes + 7}分・3フェーズ
              </p>
            </div>
            <span className="text-2xl">🎯</span>
          </div>
        </Link>
      </div>

      {/* Categories preview */}
      <div className="px-4 pt-6 pb-4">
        <h3 className="text-sm font-medium text-sumi/60 mb-2">
          このトピックの内容
        </h3>
        <div className="flex flex-wrap gap-2">
          {topic.categories.map((cat) => (
            <span
              key={cat.id}
              className="bg-sumi/5 text-sumi/70 text-xs px-3 py-1.5 rounded-full"
            >
              {cat.label}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { TopBar } from "../components/layout/TopBar";
import { useGrammar } from "../hooks/useGrammar";
import { TOPICS } from "../constants";
import { loadLessonBlocks } from "../utils/extractLessonBlocks";
import { ConnectionMapView } from "../components/lesson/blocks/ConnectionMap";
import { FlowchartView } from "../components/lesson/blocks/FlowchartView";
import { ConjugationTableView } from "../components/lesson/blocks/ConjugationTable";
import type {
  ConnectionMapBlock,
  FlowchartBlock,
  ConjugationTableBlock,
} from "../types/topic";

/**
 * Grammar reference detail page.
 * Shows full grammar explanation with sections.
 */
export function ReferenceDetailPage() {
  const { grammarId } = useParams<{ grammarId: string }>();
  const { grammar, loading, error } = useGrammar(grammarId);
  const [lessonBlocks, setLessonBlocks] = useState<{
    connectionMaps: ConnectionMapBlock[];
    flowcharts: FlowchartBlock[];
    conjugationTables: ConjugationTableBlock[];
  }>({ connectionMaps: [], flowcharts: [], conjugationTables: [] });

  // Load related lesson blocks based on grammar category
  useEffect(() => {
    if (!grammar) return;

    const topicMap: Record<string, string> = {
      用言: "tokushu-katsuyo",
      助動詞: "jodoshi-setsuzoku",
      識別: "shikibetsu",
    };

    const topicId = topicMap[grammar.category];
    if (topicId) {
      loadLessonBlocks(topicId)
        .then((blocks) => setLessonBlocks(blocks))
        .catch(() => {
          // Ignore errors, just don't show blocks
        });
    }
  }, [grammar]);

  if (loading) {
    return (
      <>
        <TopBar title="リファレンス" showBack />
        <div className="px-4 pt-8 text-center">
          <p className="text-sumi/50">読み込み中...</p>
        </div>
      </>
    );
  }

  if (error || !grammar) {
    return (
      <>
        <TopBar title="リファレンス" showBack />
        <div className="px-4 pt-8 text-center">
          <p className="text-sumi/50">{error ?? "データが見つかりません"}</p>
          <Link
            to="/reference"
            className="text-shu text-sm font-medium mt-4 inline-block"
          >
            ← リファレンス一覧に戻る
          </Link>
        </div>
      </>
    );
  }

  // Find related topics/lessons based on grammar category
  const getRelatedTopics = () => {
    if (grammar.category === "用言") {
      return TOPICS.filter((t) => t.id === "tokushu-katsuyo");
    } else if (grammar.category === "助動詞") {
      return TOPICS.filter((t) =>
        ["jodoshi-setsuzoku", "jodoshi-setsuzoku-2", "jodoshi-imi"].includes(t.id)
      );
    } else if (grammar.category === "識別") {
      return TOPICS.filter((t) => t.id === "shikibetsu");
    }
    return [];
  };

  const relatedTopics = getRelatedTopics();

  return (
    <>
      <TopBar title={grammar.title} showBack />

      <div className="pb-8">
        {/* Header */}
        <div className="px-4 pt-5 pb-4 bg-white/60 backdrop-blur border-b border-sumi/5">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-violet-100/70 text-violet-700 text-xs px-2 py-0.5 rounded-full font-medium">
              {grammar.category}
            </span>
          </div>
          <h1 className="text-xl font-bold text-sumi mb-2">
            {grammar.title}
          </h1>
          <p className="text-sm text-sumi/60">{grammar.summary}</p>
        </div>

        {/* Sections */}
        <div className="mt-4 space-y-4">
          {grammar.sections.map((section, idx) => (
            <div key={idx} className="bg-white/40 border-b border-sumi/5">
              <div className="px-4 py-3">
                <h2 className="text-base font-bold text-sumi mb-2">
                  {section.heading}
                </h2>
                <div className="text-sm text-sumi/80 leading-relaxed whitespace-pre-wrap kobun">
                  {renderMarkdown(section.content)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive components from lesson data */}
        {lessonBlocks.conjugationTables.length > 0 && (
          <div className="mt-4">
            <div className="px-4 pb-2">
              <h3 className="text-sm font-medium text-sumi/60">
                活用表（インタラクティブ）
              </h3>
            </div>
            {lessonBlocks.conjugationTables.map((table, idx) => (
              <ConjugationTableView key={idx} {...table} />
            ))}
          </div>
        )}

        {lessonBlocks.connectionMaps.length > 0 && (
          <div className="mt-4">
            <div className="px-4 pb-2">
              <h3 className="text-sm font-medium text-sumi/60">接続マップ</h3>
            </div>
            {lessonBlocks.connectionMaps.map((map, idx) => (
              <ConnectionMapView key={idx} {...map} />
            ))}
          </div>
        )}

        {lessonBlocks.flowcharts.length > 0 && (
          <div className="mt-4">
            <div className="px-4 pb-2">
              <h3 className="text-sm font-medium text-sumi/60">
                識別フローチャート
              </h3>
            </div>
            {lessonBlocks.flowcharts.map((chart, idx) => (
              <FlowchartView key={idx} {...chart} />
            ))}
          </div>
        )}

        {/* Related topics - "Learn this topic" buttons */}
        {relatedTopics.length > 0 && (
          <div className="px-4 pt-6 pb-4">
            <h3 className="text-sm font-medium text-sumi/60 mb-3">
              このトピックを学習
            </h3>
            <div className="space-y-2">
              {relatedTopics.map((topic) => (
                <Link
                  key={topic.id}
                  to={`/topic/${topic.id}`}
                  className="block bg-white/60 backdrop-blur rounded-xl border border-sumi/10 shadow-sm p-3 hover:shadow-md hover:border-sumi/15 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sumi text-sm">
                        {topic.title}
                      </div>
                      <div className="text-xs text-sumi/50 mt-0.5">
                        {topic.subtitle}
                      </div>
                    </div>
                    <span className="text-shu">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Text examples */}
        {grammar.textExamples && grammar.textExamples.length > 0 && (
          <div className="px-4 pt-4 pb-4">
            <h3 className="text-sm font-medium text-sumi/60 mb-3">
              古文での使用例
            </h3>
            <div className="space-y-2">
              {grammar.textExamples.map((example, idx) => (
                <div
                  key={idx}
                  className="bg-kin/10 border border-kin/20 rounded-lg p-3"
                >
                  <div
                    className="text-sm kobun mb-1"
                    dangerouslySetInnerHTML={{ __html: example.excerpt }}
                  />
                  <p className="text-xs text-sumi/60">{example.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

/**
 * Simple markdown-to-React renderer for grammar content.
 * Handles: bold (**text**), tables, newlines.
 */
function renderMarkdown(content: string): React.ReactNode {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let inTable = false;
  let tableRows: string[][] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Table detection (starts with |)
    if (line.trim().startsWith("|")) {
      if (!inTable) {
        inTable = true;
        tableRows = [];
      }
      // Skip separator row (|:--|:--|)
      if (line.includes(":--")) continue;

      const cells = line
        .split("|")
        .slice(1, -1)
        .map((cell) => cell.trim());
      tableRows.push(cells);
    } else {
      // End of table
      if (inTable) {
        elements.push(renderTable(tableRows, elements.length));
        inTable = false;
        tableRows = [];
      }

      // Regular text with bold
      if (line.trim()) {
        elements.push(
          <p key={elements.length} className="mb-2">
            {parseBold(line)}
          </p>
        );
      }
    }
  }

  // Flush remaining table
  if (inTable) {
    elements.push(renderTable(tableRows, elements.length));
  }

  return <>{elements}</>;
}

function renderTable(rows: string[][], key: number): React.ReactNode {
  if (rows.length === 0) return null;

  const header = rows[0];
  const body = rows.slice(1);

  return (
    <div
      key={key}
      className="overflow-x-auto mb-3 -mx-2 px-2"
    >
      <table className="w-full text-xs border border-sumi/10 rounded-lg overflow-hidden">
        <thead className="bg-sumi/3">
          <tr>
            {header.map((cell, i) => (
              <th
                key={i}
                className="px-2 py-1.5 text-left text-sumi/60 font-medium border-b border-sumi/10"
              >
                {parseBold(cell)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, i) => (
            <tr key={i} className="border-b border-sumi/5 last:border-b-0">
              {row.map((cell, j) => (
                <td key={j} className="px-2 py-1.5 kobun">
                  {parseBold(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function parseBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-bold text-sumi">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

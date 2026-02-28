import { useState } from "react";
import { Link } from "react-router-dom";
import { TopBar } from "../components/layout/TopBar";
import { useAllGrammar } from "../hooks/useGrammar";

export function ReferencePage() {
  const { grammarList, loading, error } = useAllGrammar();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  if (loading) {
    return (
      <>
        <TopBar title="リファレンス" />
        <div className="px-4 pt-8 text-center">
          <p className="text-sumi/50">読み込み中...</p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <TopBar title="リファレンス" />
        <div className="px-4 pt-8 text-center">
          <p className="text-sumi/50">{error}</p>
        </div>
      </>
    );
  }

  // Filter grammar items
  const filteredGrammar = grammarList.filter((item) => {
    const matchesSearch =
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      !selectedCategory || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get unique categories
  const categories = Array.from(
    new Set(grammarList.map((item) => item.category))
  );

  return (
    <>
      <TopBar title="リファレンス" />

      <div className="px-4 pt-4 pb-8">
        {/* Search bar */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="文法項目を検索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-sumi/10 bg-white/60 backdrop-blur text-sm focus:outline-none focus:border-shu/40 transition-colors"
          />
        </div>

        {/* Category filter */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              selectedCategory === null
                ? "bg-shu text-white"
                : "bg-sumi/5 text-sumi/60 hover:bg-sumi/10"
            }`}
          >
            すべて
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? "bg-shu text-white"
                  : "bg-sumi/5 text-sumi/60 hover:bg-sumi/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grammar list */}
        <div className="space-y-2">
          {filteredGrammar.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sumi/50 text-sm">該当する項目がありません</p>
            </div>
          ) : (
            filteredGrammar.map((item) => (
              <Link
                key={item.id}
                to={`/reference/${item.id}`}
                className="block bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm p-4 hover:shadow-md hover:border-sumi/10 transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-sumi text-sm">
                        {item.title}
                      </h3>
                      <span className="bg-violet-100/70 text-violet-700 text-xs px-2 py-0.5 rounded-full font-medium shrink-0">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-sumi/60 line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                  <span className="text-sumi/40 text-lg shrink-0">→</span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </>
  );
}

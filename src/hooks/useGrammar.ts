import { useState, useEffect } from "react";
import type { GrammarTopic } from "../types/grammar";

/**
 * Hook for loading grammar reference data from JSON files.
 */
export function useGrammar(grammarId: string | undefined) {
  const [grammar, setGrammar] = useState<GrammarTopic | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!grammarId) {
      setLoading(false);
      setError("Grammar ID not specified");
      return;
    }

    setLoading(true);
    setError(null);

    const fileMap: Record<string, () => Promise<any>> = {
      "doushi-kami-ichidan": () => import("../../data/grammar/doushi-kami-ichidan.json"),
      "doushi-kahen": () => import("../../data/grammar/doushi-kahen.json"),
      "doushi-sahen": () => import("../../data/grammar/doushi-sahen.json"),
      "doushi-rahen": () => import("../../data/grammar/doushi-rahen.json"),
      "jodoshi-zu": () => import("../../data/grammar/jodoshi-zu.json"),
      "jodoshi-mu": () => import("../../data/grammar/jodoshi-mu.json"),
      "jodoshi-beshi": () => import("../../data/grammar/jodoshi-beshi.json"),
      "jodoshi-ki-keri": () => import("../../data/grammar/jodoshi-ki-keri.json"),
      "jodoshi-tsu-nu": () => import("../../data/grammar/jodoshi-tsu-nu.json"),
      "jodoshi-tari-ri": () => import("../../data/grammar/jodoshi-tari-ri.json"),
      "jodoshi-ru-raru": () => import("../../data/grammar/jodoshi-ru-raru.json"),
      "jodoshi-su-sasu": () => import("../../data/grammar/jodoshi-su-sasu.json"),
      "jodoshi-nari-dantei": () => import("../../data/grammar/jodoshi-nari-dantei.json"),
      "jodoshi-nari-denbun": () => import("../../data/grammar/jodoshi-nari-denbun.json"),
      "shikibetsu-nu": () => import("../../data/grammar/shikibetsu-nu.json"),
      "shikibetsu-ni": () => import("../../data/grammar/shikibetsu-ni.json"),
      "shikibetsu-namu": () => import("../../data/grammar/shikibetsu-namu.json"),
    };

    const loader = fileMap[grammarId];
    if (!loader) {
      setLoading(false);
      setError("Grammar data not found");
      return;
    }

    loader()
      .then((mod) => {
        setGrammar(mod.default as GrammarTopic);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load grammar data");
        setLoading(false);
      });
  }, [grammarId]);

  return { grammar, loading, error };
}

/**
 * Hook for loading all grammar topics (list view).
 */
export function useAllGrammar() {
  const [grammarList, setGrammarList] = useState<GrammarTopic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    Promise.all([
      import("../../data/grammar/doushi-kami-ichidan.json"),
      import("../../data/grammar/doushi-kahen.json"),
      import("../../data/grammar/doushi-sahen.json"),
      import("../../data/grammar/doushi-rahen.json"),
      import("../../data/grammar/jodoshi-zu.json"),
      import("../../data/grammar/jodoshi-mu.json"),
      import("../../data/grammar/jodoshi-beshi.json"),
      import("../../data/grammar/jodoshi-ki-keri.json"),
      import("../../data/grammar/jodoshi-tsu-nu.json"),
      import("../../data/grammar/jodoshi-tari-ri.json"),
      import("../../data/grammar/jodoshi-ru-raru.json"),
      import("../../data/grammar/jodoshi-su-sasu.json"),
      import("../../data/grammar/jodoshi-nari-dantei.json"),
      import("../../data/grammar/jodoshi-nari-denbun.json"),
      import("../../data/grammar/shikibetsu-nu.json"),
      import("../../data/grammar/shikibetsu-ni.json"),
      import("../../data/grammar/shikibetsu-namu.json"),
    ])
      .then((modules) => {
        setGrammarList(modules.map((m) => m.default as GrammarTopic));
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load grammar list");
        setLoading(false);
      });
  }, []);

  return { grammarList, loading, error };
}

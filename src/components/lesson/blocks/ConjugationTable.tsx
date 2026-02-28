import { useState } from "react";
import type { ConjugationTableBlock } from "../../../types/topic";

const FORM_ORDER = ["未然形", "連用形", "終止形", "連体形", "已然形", "命令形"];

const KANA_TO_ROMAJI: Record<string, string> = {
  "あ": "a", "い": "i", "う": "u", "え": "e", "お": "o",
  "か": "ka", "き": "ki", "く": "ku", "け": "ke", "こ": "ko",
  "さ": "sa", "し": "shi", "す": "su", "せ": "se", "そ": "so",
  "た": "ta", "ち": "chi", "つ": "tsu", "て": "te", "と": "to",
  "な": "na", "に": "ni", "ぬ": "nu", "ね": "ne", "の": "no",
  "は": "ha", "ひ": "hi", "ふ": "fu", "へ": "he", "ほ": "ho",
  "ま": "ma", "み": "mi", "む": "mu", "め": "me", "も": "mo",
  "や": "ya", "ゆ": "yu", "よ": "yo",
  "ら": "ra", "り": "ri", "る": "ru", "れ": "re", "ろ": "ro",
  "わ": "wa", "ゐ": "wi", "ゑ": "we", "を": "wo",
  "ん": "n",
  "が": "ga", "ぎ": "gi", "ぐ": "gu", "げ": "ge", "ご": "go",
  "ざ": "za", "じ": "ji", "ず": "zu", "ぜ": "ze", "ぞ": "zo",
  "だ": "da", "ぢ": "di", "づ": "du", "で": "de", "ど": "do",
  "ば": "ba", "び": "bi", "ぶ": "bu", "べ": "be", "ぼ": "bo",
  "ぱ": "pa", "ぴ": "pi", "ぷ": "pu", "ぺ": "pe", "ぽ": "po",
};

function longestCommonPrefix(strs: string[]): string {
  if (strs.length === 0) return "";
  let prefix = strs[0];
  for (let i = 1; i < strs.length; i++) {
    while (!strs[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (prefix === "") return "";
    }
  }
  return prefix;
}

function firstVowelOf(kana: string): string | null {
  const romaji = kanaToRomaji(kana);
  for (const ch of romaji) {
    if ("aiueo".includes(ch)) return ch;
  }
  return null;
}

function kanaToRomaji(kana: string): string {
  return KANA_TO_ROMAJI[kana] ?? kana;
}

/** Strip parenthetical annotations like （こよ） from form values. */
function cleanForm(value: string): string {
  return value.replace(/（.*?）/g, "").trim();
}

/**
 * Analyze conjugation forms to determine:
 * - usedVowels: which vowel 段 the conjugation uses
 * - gobiKanaIndex: which kana character (0-based) is the 語尾
 *
 * Strategy: find the common stem (語幹) across all forms.
 * If some forms equal the stem exactly → stem IS the 語尾, index=0.
 * Otherwise → stem is a prefix, 語尾 starts after it.
 */
function analyzeConjugation(forms: Record<string, string>): {
  usedVowels: Set<string>;
  gobiKanaIndex: number;
} {
  const cleanForms = Object.values(forms)
    .filter((v) => v && v !== "—")
    .map(cleanForm);

  if (cleanForms.length === 0)
    return { usedVowels: new Set(), gobiKanaIndex: 0 };

  const lcp = longestCommonPrefix(cleanForms);
  const hasExactMatch = lcp.length > 0 && cleanForms.some((f) => f === lcp);
  const vowels = new Set<string>();

  if (hasExactMatch) {
    const v = firstVowelOf(lcp[lcp.length - 1]);
    if (v) vowels.add(v);
  } else {
    for (const form of cleanForms) {
      const suffix = form.slice(lcp.length);
      const target = suffix.length > 0 ? suffix[0] : form[form.length - 1];
      const v = firstVowelOf(target);
      if (v) vowels.add(v);
    }
  }

  return {
    usedVowels: vowels,
    gobiKanaIndex: hasExactMatch ? 0 : lcp.length,
  };
}

const VOWEL_COLOR: Record<string, string> = {
  a: "text-blue-600 font-bold",
  i: "text-rose-600 font-bold",
  u: "text-violet-600 font-bold",
  e: "text-amber-600 font-bold",
  o: "text-emerald-600 font-bold",
};

type RomajiChar = { char: string; highlighted: boolean };

/**
 * Build romaji character array with highlighting ONLY on the 語尾 kana's vowel.
 * Stem kana and suffix kana vowels are not highlighted.
 */
function buildHighlightedRomaji(
  kana: string,
  gobiKanaIndex: number,
  activeVowels: Set<string>,
): RomajiChar[] {
  const result: RomajiChar[] = [];
  let kanaIdx = 0;
  let i = 0;
  while (i < kana.length) {
    let romaji: string;
    if (i + 1 < kana.length && KANA_TO_ROMAJI[kana.slice(i, i + 2)]) {
      romaji = KANA_TO_ROMAJI[kana.slice(i, i + 2)];
      i += 2;
    } else if (KANA_TO_ROMAJI[kana[i]]) {
      romaji = KANA_TO_ROMAJI[kana[i]];
      i++;
    } else {
      romaji = kana[i];
      i++;
    }
    const isGobi = kanaIdx === gobiKanaIndex;
    for (const ch of romaji) {
      result.push({
        char: ch,
        highlighted: isGobi && "aiueo".includes(ch) && activeVowels.has(ch),
      });
    }
    kanaIdx++;
  }
  return result;
}

function HighlightedRomaji({ chars }: { chars: RomajiChar[] }) {
  return (
    <span>
      {chars.map((c, i) =>
        c.highlighted ? (
          <span key={i} className={VOWEL_COLOR[c.char]}>
            {c.char}
          </span>
        ) : (
          <span key={i} className="text-sumi/25">
            {c.char}
          </span>
        ),
      )}
    </span>
  );
}

const VOWEL_LABEL: Record<string, string> = {
  a: "ア段",
  i: "イ段",
  u: "ウ段",
  e: "エ段",
  o: "オ段",
};

function VowelLegend({ usedVowels }: { usedVowels: Set<string> }) {
  const allVowels = ["a", "i", "u", "e", "o"];
  return (
    <div className="flex gap-2 px-4 py-2 bg-sumi/3 border-t border-sumi/5">
      <span className="text-xs text-sumi/40 mr-1">使う段:</span>
      {allVowels.map((v) => (
        <span
          key={v}
          className={`text-xs px-1.5 py-0.5 rounded ${
            usedVowels.has(v)
              ? `${VOWEL_COLOR[v]} bg-white border border-current`
              : "text-sumi/25"
          }`}
        >
          {VOWEL_LABEL[v]}
        </span>
      ))}
    </div>
  );
}

export function ConjugationTableView({
  word,
  conjugationType,
  forms,
  highlights,
}: ConjugationTableBlock) {
  const highlightSet = new Set(highlights ?? []);
  const { usedVowels, gobiKanaIndex } = analyzeConjugation(forms);
  const [quizMode, setQuizMode] = useState(false);
  const [revealedForms, setRevealedForms] = useState<Set<string>>(new Set());

  const toggleQuizMode = () => {
    setQuizMode((prev) => !prev);
    setRevealedForms(new Set());
  };

  const revealForm = (form: string) => {
    setRevealedForms((prev) => new Set(prev).add(form));
  };

  return (
    <div className="px-4 py-3">
      <div className="bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm overflow-hidden">
        <div className="px-4 py-2.5 bg-sumi/3 border-b border-sumi/5 flex items-center justify-between">
          <div>
            <span className="font-bold text-sumi text-sm">{word}</span>
            <span className="text-sumi/50 text-xs ml-2">
              （{conjugationType}）
            </span>
          </div>
          <button
            onClick={toggleQuizMode}
            className={`text-xs px-2 py-1 rounded-lg border transition-colors ${
              quizMode
                ? "bg-shu/10 text-shu border-shu/30"
                : "bg-sumi/5 text-sumi/50 border-sumi/10 hover:bg-sumi/10"
            }`}
          >
            {quizMode ? "答えを表示" : "テストする"}
          </button>
        </div>
        <table className="w-full text-sm">
          <tbody>
            {FORM_ORDER.map((form) => {
              const value = forms[form] ?? "—";
              const clean = cleanForm(value);
              const romajiChars =
                clean !== "—"
                  ? buildHighlightedRomaji(clean, gobiKanaIndex, usedVowels)
                  : [];
              const isHighlighted = highlightSet.has(form);
              const isHidden = quizMode && !revealedForms.has(form);
              return (
                <tr
                  key={form}
                  className={`border-b border-sumi/5 last:border-b-0 ${
                    isHighlighted ? "bg-kin/10" : ""
                  } ${isHidden ? "cursor-pointer hover:bg-sumi/3" : ""}`}
                  onClick={isHidden ? () => revealForm(form) : undefined}
                >
                  <td className="px-4 py-2 text-sumi/50 w-24">{form}</td>
                  <td
                    className={`px-4 py-2 kobun ${
                      isHidden
                        ? "text-transparent bg-sumi/8 rounded select-none"
                        : isHighlighted
                          ? "text-kin font-bold"
                          : "text-sumi"
                    }`}
                  >
                    {isHidden ? "タップで表示" : value}
                  </td>
                  <td className="px-4 py-2 text-xs font-mono">
                    {!isHidden && romajiChars.length > 0 && (
                      <HighlightedRomaji chars={romajiChars} />
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <VowelLegend usedVowels={usedVowels} />
      </div>
    </div>
  );
}

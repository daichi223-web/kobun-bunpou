/**
 * 「明快古典文法」必修ノート 31課定義
 *
 * 6章構成:
 *   I.   古語の基本 (L01-L02)
 *   II.  用言 (L03-L09)
 *   III. 助動詞 (L10-L19)
 *   IV.  助詞 (L20-L25)
 *   V.   敬語ほか (L26-L29)
 *   VI.  和歌・総合 (L30-L31)
 */

import type {
  ChapterDefinition,
  MeikaiLessonDefinition,
  MeikaiLessonId,
} from "../types/curriculum";

// ── Chapters ──

export const CHAPTERS: ChapterDefinition[] = [
  {
    id: "ch1",
    title: "古語の基本",
    lessonIds: ["L01", "L02"],
    accentColor: "slate",
  },
  {
    id: "ch2",
    title: "用言",
    lessonIds: ["L03", "L04", "L05", "L06", "L07", "L08", "L09"],
    accentColor: "blue",
  },
  {
    id: "ch3",
    title: "助動詞",
    lessonIds: ["L10", "L11", "L12", "L13", "L14", "L15", "L16", "L17", "L18", "L19"],
    accentColor: "violet",
  },
  {
    id: "ch4",
    title: "助詞",
    lessonIds: ["L20", "L21", "L22", "L23", "L24", "L25"],
    accentColor: "emerald",
  },
  {
    id: "ch5",
    title: "敬語ほか",
    lessonIds: ["L26", "L27", "L28", "L29"],
    accentColor: "amber",
  },
  {
    id: "ch6",
    title: "和歌・総合",
    lessonIds: ["L30", "L31"],
    accentColor: "pink",
  },
];

// ── Lessons ──

export const LESSONS: MeikaiLessonDefinition[] = [
  // Chapter 1: 古語の基本
  { id: "L01", number: 1,  title: "古語と現代語",           chapterId: "ch1", status: "coming-soon" },
  { id: "L02", number: 2,  title: "品詞の分類",             chapterId: "ch1", status: "coming-soon" },

  // Chapter 2: 用言
  { id: "L03", number: 3,  title: "動詞の活用(1)　四段・上二段・下二段", chapterId: "ch2", status: "coming-soon" },
  { id: "L04", number: 4,  title: "動詞の活用(2)　上一段・下一段",       chapterId: "ch2", status: "available" },
  { id: "L05", number: 5,  title: "動詞の活用(3)　変格活用",             chapterId: "ch2", status: "available" },
  { id: "L06", number: 6,  title: "動詞の活用まとめ",                     chapterId: "ch2", status: "available" },
  { id: "L07", number: 7,  title: "形容詞の活用",                         chapterId: "ch2", status: "coming-soon" },
  { id: "L08", number: 8,  title: "形容動詞の活用",                       chapterId: "ch2", status: "coming-soon" },
  { id: "L09", number: 9,  title: "用言のまとめ",                         chapterId: "ch2", status: "coming-soon" },

  // Chapter 3: 助動詞
  { id: "L10", number: 10, title: "助動詞の基本と接続",                   chapterId: "ch3", status: "available" },
  { id: "L11", number: 11, title: "る・らる（受身・尊敬・自発・可能）",   chapterId: "ch3", status: "available" },
  { id: "L12", number: 12, title: "す・さす・しむ（使役・尊敬）",         chapterId: "ch3", status: "available" },
  { id: "L13", number: 13, title: "き・けり（過去・詠嘆）",               chapterId: "ch3", status: "available" },
  { id: "L14", number: 14, title: "つ・ぬ・たり・り（完了・存続）",       chapterId: "ch3", status: "available" },
  { id: "L15", number: 15, title: "む・むず・じ（推量・意志・打消推量）", chapterId: "ch3", status: "available" },
  { id: "L16", number: 16, title: "べし・まじ（推量・当然・打消推量）",   chapterId: "ch3", status: "available" },
  { id: "L17", number: 17, title: "なり・たり（断定・伝聞推定）",         chapterId: "ch3", status: "available" },
  { id: "L18", number: 18, title: "助動詞の識別",                         chapterId: "ch3", status: "available" },
  { id: "L19", number: 19, title: "助動詞総合問題",                       chapterId: "ch3", status: "available" },

  // Chapter 4: 助詞
  { id: "L20", number: 20, title: "格助詞",                               chapterId: "ch4", status: "coming-soon" },
  { id: "L21", number: 21, title: "接続助詞",                             chapterId: "ch4", status: "coming-soon" },
  { id: "L22", number: 22, title: "副助詞",                               chapterId: "ch4", status: "coming-soon" },
  { id: "L23", number: 23, title: "終助詞",                               chapterId: "ch4", status: "coming-soon" },
  { id: "L24", number: 24, title: "助詞の識別",                           chapterId: "ch4", status: "coming-soon" },
  { id: "L25", number: 25, title: "助詞総合問題",                         chapterId: "ch4", status: "coming-soon" },

  // Chapter 5: 敬語ほか
  { id: "L26", number: 26, title: "敬語(1)　尊敬語",                     chapterId: "ch5", status: "coming-soon" },
  { id: "L27", number: 27, title: "敬語(2)　謙譲語・丁寧語",             chapterId: "ch5", status: "coming-soon" },
  { id: "L28", number: 28, title: "副詞・連体詞・感動詞",                 chapterId: "ch5", status: "coming-soon" },
  { id: "L29", number: 29, title: "係り結び・呼応",                       chapterId: "ch5", status: "coming-soon" },

  // Chapter 6: 和歌・総合
  { id: "L30", number: 30, title: "和歌の修辞",                           chapterId: "ch6", status: "coming-soon" },
  { id: "L31", number: 31, title: "文法総合問題",                         chapterId: "ch6", status: "coming-soon" },
];

// ── Lookup maps ──

export const LESSON_MAP: ReadonlyMap<MeikaiLessonId, MeikaiLessonDefinition> =
  new Map(LESSONS.map((l) => [l.id, l]));

export const CHAPTER_MAP: ReadonlyMap<string, ChapterDefinition> =
  new Map(CHAPTERS.map((c) => [c.id, c]));

/** Chapter accent colors for Tailwind classes */
export const CHAPTER_COLOR_MAP: Record<string, string> = {
  slate:   "bg-slate-100/70 text-slate-700 border-slate-200/50",
  blue:    "bg-blue-100/70 text-blue-700 border-blue-200/50",
  violet:  "bg-violet-100/70 text-violet-700 border-violet-200/50",
  emerald: "bg-emerald-100/70 text-emerald-700 border-emerald-200/50",
  amber:   "bg-amber-100/70 text-amber-700 border-amber-200/50",
  pink:    "bg-pink-100/70 text-pink-700 border-pink-200/50",
};

export const CHAPTER_BG_MAP: Record<string, string> = {
  slate:   "bg-slate-500",
  blue:    "bg-blue-500",
  violet:  "bg-violet-500",
  emerald: "bg-emerald-500",
  amber:   "bg-amber-500",
  pink:    "bg-pink-500",
};

/**
 * 旧TopicId → 新MeikaiLessonId のマッピング（リダイレクト用）
 * 一つの旧トピックが複数の新課にまたがる場合、最初の課にリダイレクト
 */
export const LEGACY_TOPIC_REDIRECT: Record<string, MeikaiLessonId> = {
  "tokushu-katsuyo":     "L04",
  "jodoshi-setsuzoku":   "L10",
  "jodoshi-setsuzoku-2": "L10",
  "jodoshi-imi":         "L15",
  "shikibetsu":          "L18",
  "text-grammar":        "L19",
  "sogo":                "L31",
};

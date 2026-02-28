/**
 * 「明快古典文法」準拠 31課カリキュラム型定義
 */

/** 31課のリテラル型 */
export type MeikaiLessonId =
  | "L01" | "L02" | "L03" | "L04" | "L05" | "L06" | "L07" | "L08" | "L09"
  | "L10" | "L11" | "L12" | "L13" | "L14" | "L15" | "L16" | "L17" | "L18" | "L19"
  | "L20" | "L21" | "L22" | "L23" | "L24" | "L25"
  | "L26" | "L27" | "L28" | "L29"
  | "L30" | "L31";

/** 章（6章構成） */
export interface ChapterDefinition {
  id: string;
  title: string;
  lessonIds: MeikaiLessonId[];
  accentColor: string;
}

/** 課の状態 */
export type LessonStatus = "available" | "coming-soon";

/** 各課の定義 */
export interface MeikaiLessonDefinition {
  id: MeikaiLessonId;
  number: number;
  title: string;
  chapterId: string;
  status: LessonStatus;
}

/** 課内の4つの学習活動 */
export type LessonActivity = "study" | "dialogue" | "check" | "test";

export const LESSON_ACTIVITIES: {
  key: LessonActivity;
  label: string;
  description: string;
  icon: string;
}[] = [
  { key: "study", label: "まとめ", description: "要点を確認する", icon: "📖" },
  { key: "dialogue", label: "一緒に解こう", description: "対話形式で理解する", icon: "💬" },
  { key: "check", label: "チェック", description: "基本問題で確認", icon: "✅" },
  { key: "test", label: "総合問題", description: "実力テスト", icon: "📝" },
];

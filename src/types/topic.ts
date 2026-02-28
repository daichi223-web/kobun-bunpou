/**
 * Topic and lesson data types.
 */

export type TopicId =
  | "tokushu-katsuyo"
  | "jodoshi-setsuzoku"
  | "jodoshi-setsuzoku-2"
  | "jodoshi-imi"
  | "shikibetsu"
  | "text-grammar"
  | "sogo";

export interface TopicDefinition {
  id: TopicId;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
  prerequisites: TopicId[];
  categories: CategoryDefinition[];
  estimatedMinutes: number;
}

export interface CategoryDefinition {
  id: string;
  label: string;
}

/** Learning mode chosen by the user on the topic hub. */
export type LearningMode = "lesson" | "challenge";

/**
 * Lesson data: sequence of sections, each with steps.
 * Used by both "lesson" mode (full) and "challenge" mode (filtered).
 */
export interface LessonData {
  topicId: TopicId;
  title: string;
  sections: LessonSection[];
}

export interface LessonSection {
  id: string;
  categoryId: string;
  heading: string;
  steps: ContentBlock[];
}

/**
 * ContentBlock discriminated union — 15 types of step content.
 */
export type ContentBlock =
  | TextBlock
  | ConjugationTableBlock
  | ConnectionMapBlock
  | MnemonicBlock
  | ExampleBlock
  | TipBlock
  | ComparisonBlock
  | FlowchartBlock
  | KeyPointBlock
  | CalloutBlock
  | RevealBlock
  | ChallengeBlock
  | DialogueBlock
  | FillTableBlock
  | IdentificationFlowBlock;

export interface TextBlock {
  type: "text";
  content: string;
}

export interface ConjugationTableBlock {
  type: "conjugation-table";
  word: string;
  conjugationType: string;
  forms: Record<string, string>;
  highlights?: string[];
}

export interface ConnectionMapBlock {
  type: "connection-map";
  groups: { connection: string; auxiliaries: string[] }[];
}

export interface MnemonicBlock {
  type: "mnemonic";
  phrase: string;
  breakdown: { char: string; word: string }[];
}

export interface ExampleBlock {
  type: "example";
  sentence: string;
  translation: string;
  annotations: { text: string; label: string }[];
}

export interface TipBlock {
  type: "tip";
  title: string;
  content: string;
}

export interface ComparisonBlock {
  type: "comparison";
  title: string;
  items: { label: string; description: string; example?: string }[];
}

export interface FlowchartBlock {
  type: "flowchart";
  target: string;
  steps: { condition: string; yes: string; no: string }[];
}

export interface KeyPointBlock {
  type: "key-point";
  points: string[];
}

export interface CalloutBlock {
  type: "callout";
  kind: "question" | "insight" | "puzzle";
  content: string;
}

export interface RevealBlock {
  type: "reveal";
  prompt: string;
  content: string;
}

export interface ChallengeBlock {
  type: "challenge";
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
  hint?: string;
}

// ── New blocks for 明快古典文法 ──

/** 対話形式ブロック（一緒に解いてみよう） */
export interface DialogueBlock {
  type: "dialogue";
  turns: DialogueTurn[];
}

export interface DialogueTurn {
  speaker: "teacher" | "student";
  text: string;
  choices?: string[];
  correctIndex?: number;
  explanation?: string;
}

/** 書き込み式活用表（空欄タップで正解表示） */
export interface FillTableBlock {
  type: "fill-table";
  title: string;
  word: string;
  conjugationType: string;
  rows: FillTableRow[];
}

export interface FillTableRow {
  form: string;
  answer: string;
  blank: boolean;
}

/** 識別フロー（分岐ツリー型判定） */
export interface IdentificationFlowBlock {
  type: "identification-flow";
  target: string;
  description: string;
  nodes: FlowNode[];
}

export interface FlowNode {
  id: string;
  question: string;
  options: { label: string; nextId: string | null; result?: string }[];
}

// ── Dialogue data for standalone pages ──

/** 対話ページ用データ（複数ターンの対話） */
export interface DialogueData {
  lessonId: string;
  title: string;
  turns: DialogueTurn[];
}

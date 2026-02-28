/**
 * Grammar reference data types.
 * Compatible with kokugo-vault data format.
 */

export type ConjugationForm =
  | "未然形"
  | "連用形"
  | "終止形"
  | "連体形"
  | "已然形"
  | "命令形";

export interface GrammarTopic {
  id: string;
  title: string;
  category: "用言" | "助動詞" | "助詞" | "敬語" | "識別";
  summary: string;
  sections: GrammarSection[];
  textExamples?: TextExample[];
}

export interface TextExample {
  textId: string;
  sentenceId: string;
  tokenId: string;
  excerpt: string;
  explanation: string;
}

export interface GrammarSection {
  heading: string;
  content: string;
}

export interface AuxiliaryVerb {
  name: string;
  connection: string;
  meanings: string[];
  conjugationType?: string;
  conjugationTable?: Record<ConjugationForm, string>;
}

export interface ConjugationRow {
  word: string;
  type: string;
  forms: Record<ConjugationForm, string>;
}

export interface DisambiguationRule {
  target: string;
  cases: DisambCase[];
}

export interface DisambCase {
  label: string;
  condition: string;
  example: string;
  explanation: string;
}

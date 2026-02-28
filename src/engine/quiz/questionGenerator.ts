/**
 * Template-based question generation engine.
 * Generates dynamic quiz questions from parameterized templates.
 */

import type { Question } from "../../types/quiz";
import type { TopicId } from "../../types/topic";

/**
 * Seeded pseudo-random number generator (PRNG).
 * Uses mulberry32 algorithm for reproducible randomness.
 */
function createSeededRandom(seed: number) {
  let state = seed;
  return function random(): number {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Base template interface with common fields.
 */
export interface QuestionTemplate {
  /** Unique template identifier */
  id: string;
  /** Topic this template belongs to */
  topicId: TopicId;
  /** Category within the topic */
  categoryId: string;
  /** Template type discriminator */
  type: "conjugation-blank" | "identification" | "connection" | "meaning" | "comparison";
  /** Reference to lesson content (optional) */
  referenceId?: string;
}

/**
 * Conjugation blank-fill template.
 * Generates questions asking to fill in a specific conjugation form.
 */
export interface ConjugationBlankTemplate extends QuestionTemplate {
  type: "conjugation-blank";
  /** The word to conjugate */
  word: string;
  /** Type of conjugation (e.g., "上一段活用", "カ変") */
  conjugationType: string;
  /** All conjugation forms available */
  forms: Record<string, string>;
  /** Forms that can be tested (will be selected randomly) */
  testableForms: string[];
  /** Distractors (incorrect choices) - can include forms from other conjugations */
  distractors: string[];
}

/**
 * Identification template.
 * Generates questions asking to identify grammar elements in example sentences.
 */
export interface IdentificationTemplate extends QuestionTemplate {
  type: "identification";
  /** The grammar element to identify (e.g., "ぬ", "に", "なり") */
  target: string;
  /** Possible grammar interpretations with example sentences */
  variants: {
    /** Label for this interpretation (e.g., "完了の助動詞", "ナ変動詞") */
    label: string;
    /** Example sentences demonstrating this interpretation */
    examples: {
      sentence: string;
      translation: string;
      targetWord: string;
    }[];
  }[];
}

/**
 * Connection mapping template.
 * Generates questions about which auxiliaries connect to which conjugation forms.
 */
export interface ConnectionTemplate extends QuestionTemplate {
  type: "connection";
  /** Connection groups (e.g., "未然形接続", "連用形接続") */
  groups: {
    connection: string;
    auxiliaries: string[];
  }[];
  /** Question format: "which-group" or "which-auxiliaries" */
  questionFormat: "which-group" | "which-auxiliaries";
}

/**
 * Meaning choice template.
 * Generates questions about the correct meaning/translation in context.
 */
export interface MeaningTemplate extends QuestionTemplate {
  type: "meaning";
  /** The auxiliary verb to test */
  auxiliary: string;
  /** Possible meanings with example contexts */
  meanings: {
    label: string;
    translation: string;
    examples: {
      sentence: string;
      context: string;
    }[];
  }[];
}

/**
 * Comparison template.
 * Generates questions comparing similar grammar elements.
 */
export interface ComparisonTemplate extends QuestionTemplate {
  type: "comparison";
  /** Items to compare */
  items: {
    label: string;
    description: string;
    example: string;
    translation: string;
  }[];
  /** Question format: "identify-example" or "choose-description" */
  questionFormat: "identify-example" | "choose-description";
}

/**
 * Union type of all template types.
 */
export type AnyQuestionTemplate =
  | ConjugationBlankTemplate
  | IdentificationTemplate
  | ConnectionTemplate
  | MeaningTemplate
  | ComparisonTemplate;

/**
 * Generate a concrete question from a template.
 * @param template - The question template
 * @param seed - Optional seed for reproducible randomization (defaults to current timestamp)
 * @returns A fully formed Question object
 */
export function generateQuestion(
  template: AnyQuestionTemplate,
  seed?: number,
): Question {
  const actualSeed = seed ?? Date.now();
  const random = createSeededRandom(actualSeed);

  switch (template.type) {
    case "conjugation-blank":
      return generateConjugationBlank(template, random);
    case "identification":
      return generateIdentification(template, random);
    case "connection":
      return generateConnection(template, random);
    case "meaning":
      return generateMeaning(template, random);
    case "comparison":
      return generateComparison(template, random);
  }
}

/**
 * Generate a conjugation blank-fill question.
 */
function generateConjugationBlank(
  template: ConjugationBlankTemplate,
  random: () => number,
): Question {
  // Randomly select a form to test
  const formIndex = Math.floor(random() * template.testableForms.length);
  const testedForm = template.testableForms[formIndex]!;
  const correctAnswer = template.forms[testedForm]!;

  // Create choices: correct answer + distractors
  const incorrectChoices = shuffleArray([...template.distractors], random).slice(0, 3);
  const allChoices = shuffleArray([correctAnswer, ...incorrectChoices], random);

  const correctIndex = allChoices.indexOf(correctAnswer);

  return {
    id: `${template.id}_${testedForm}_${Date.now()}`,
    topicId: template.topicId,
    categoryId: template.categoryId,
    text: `「${template.word}」の${testedForm}を答えよ。`,
    choices: allChoices.map((text) => ({ text })),
    correctIndex,
    explanation: `「${template.word}」は${template.conjugationType}なので、${testedForm}は「${correctAnswer}」です。`,
    hint: `${template.conjugationType}の活用パターンを思い出しましょう。`,
    referenceId: template.referenceId,
  };
}

/**
 * Generate an identification question.
 */
function generateIdentification(
  template: IdentificationTemplate,
  random: () => number,
): Question {
  // Randomly select one variant and one of its examples
  const variantIndex = Math.floor(random() * template.variants.length);
  const selectedVariant = template.variants[variantIndex]!;

  const exampleIndex = Math.floor(random() * selectedVariant.examples.length);
  const selectedExample = selectedVariant.examples[exampleIndex]!;

  // Create choices from all variant labels
  const choices = template.variants.map((v) => ({ text: v.label }));
  const correctIndex = variantIndex;

  return {
    id: `${template.id}_${variantIndex}_${exampleIndex}_${Date.now()}`,
    topicId: template.topicId,
    categoryId: template.categoryId,
    text: `次の文中の「${template.target}」の文法的役割を答えよ。`,
    kobunSentence: selectedExample.sentence,
    choices,
    correctIndex,
    explanation: `この文の「${template.target}」は${selectedVariant.label}です。${selectedExample.translation}`,
    hint: `「${template.target}」の前後の語に注目しましょう。`,
    referenceId: template.referenceId,
  };
}

/**
 * Generate a connection mapping question.
 */
function generateConnection(
  template: ConnectionTemplate,
  random: () => number,
): Question {
  if (template.questionFormat === "which-group") {
    // Select one auxiliary and ask which group it belongs to
    const allAuxiliaries = template.groups.flatMap((g) =>
      g.auxiliaries.map((aux) => ({ aux, group: g.connection }))
    );
    const auxIndex = Math.floor(random() * allAuxiliaries.length);
    const selected = allAuxiliaries[auxIndex]!;

    const choices = template.groups.map((g) => ({ text: g.connection }));
    const correctIndex = template.groups.findIndex((g) => g.connection === selected.group);

    return {
      id: `${template.id}_group_${auxIndex}_${Date.now()}`,
      topicId: template.topicId,
      categoryId: template.categoryId,
      text: `助動詞「${selected.aux}」の接続形を答えよ。`,
      choices,
      correctIndex,
      explanation: `「${selected.aux}」は${selected.group}です。`,
      hint: `接続形のグループ分けを思い出しましょう。`,
      referenceId: template.referenceId,
    };
  } else {
    // Select one connection type and ask which auxiliaries belong to it
    const groupIndex = Math.floor(random() * template.groups.length);
    const selectedGroup = template.groups[groupIndex]!;

    // Pick one correct auxiliary
    const correctAux = selectedGroup.auxiliaries[
      Math.floor(random() * selectedGroup.auxiliaries.length)
    ]!;

    // Pick distractors from other groups
    const otherAuxiliaries = template.groups
      .filter((g) => g.connection !== selectedGroup.connection)
      .flatMap((g) => g.auxiliaries);

    const distractors = shuffleArray([...otherAuxiliaries], random).slice(0, 3);
    const allChoices = shuffleArray([correctAux, ...distractors], random);
    const correctIndex = allChoices.indexOf(correctAux);

    return {
      id: `${template.id}_aux_${groupIndex}_${Date.now()}`,
      topicId: template.topicId,
      categoryId: template.categoryId,
      text: `${selectedGroup.connection}の助動詞はどれか。`,
      choices: allChoices.map((text) => ({ text })),
      correctIndex,
      explanation: `「${correctAux}」は${selectedGroup.connection}です。`,
      hint: `接続形ごとの助動詞グループを復習しましょう。`,
      referenceId: template.referenceId,
    };
  }
}

/**
 * Generate a meaning choice question.
 */
function generateMeaning(
  template: MeaningTemplate,
  random: () => number,
): Question {
  // Select one meaning and one of its examples
  const meaningIndex = Math.floor(random() * template.meanings.length);
  const selectedMeaning = template.meanings[meaningIndex]!;

  const exampleIndex = Math.floor(random() * selectedMeaning.examples.length);
  const selectedExample = selectedMeaning.examples[exampleIndex]!;

  // Create choices from all meaning translations
  const choices = template.meanings.map((m) => ({ text: m.translation }));
  const correctIndex = meaningIndex;

  return {
    id: `${template.id}_${meaningIndex}_${exampleIndex}_${Date.now()}`,
    topicId: template.topicId,
    categoryId: template.categoryId,
    text: `次の文中の「${template.auxiliary}」の意味として最も適切なものを選べ。\n\n${selectedExample.context}`,
    kobunSentence: selectedExample.sentence,
    choices,
    correctIndex,
    explanation: `この文脈では、「${template.auxiliary}」は${selectedMeaning.label}として使われており、「${selectedMeaning.translation}」と訳すのが適切です。`,
    hint: `文脈と前後の語から判断しましょう。`,
    referenceId: template.referenceId,
  };
}

/**
 * Generate a comparison question.
 */
function generateComparison(
  template: ComparisonTemplate,
  random: () => number,
): Question {
  if (template.questionFormat === "identify-example") {
    // Show an example and ask which item it represents
    const itemIndex = Math.floor(random() * template.items.length);
    const selectedItem = template.items[itemIndex]!;

    const choices = template.items.map((item) => ({ text: item.label }));
    const correctIndex = itemIndex;

    return {
      id: `${template.id}_ex_${itemIndex}_${Date.now()}`,
      topicId: template.topicId,
      categoryId: template.categoryId,
      text: `次の例文が示しているのはどれか。`,
      kobunSentence: selectedItem.example,
      choices,
      correctIndex,
      explanation: `「${selectedItem.example}」は${selectedItem.label}の例です。${selectedItem.translation}\n\n${selectedItem.description}`,
      hint: `各項目の特徴を思い出しましょう。`,
      referenceId: template.referenceId,
    };
  } else {
    // Give a description/label and ask which example matches
    const itemIndex = Math.floor(random() * template.items.length);
    const selectedItem = template.items[itemIndex]!;

    const choices = template.items.map((item) => ({ text: item.example }));
    const correctIndex = itemIndex;

    return {
      id: `${template.id}_desc_${itemIndex}_${Date.now()}`,
      topicId: template.topicId,
      categoryId: template.categoryId,
      text: `${selectedItem.label}の例として適切なものを選べ。\n\n${selectedItem.description}`,
      choices,
      correctIndex,
      explanation: `「${selectedItem.example}」が${selectedItem.label}の例です。（${selectedItem.translation}）`,
      hint: `説明文の特徴に合う例文を探しましょう。`,
      referenceId: template.referenceId,
    };
  }
}

/**
 * Fisher-Yates shuffle with seeded random.
 */
function shuffleArray<T>(array: T[], random: () => number): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}

/**
 * Generate multiple questions from a template.
 * @param template - The template to use
 * @param count - Number of questions to generate
 * @param startSeed - Starting seed (each question will use seed + index)
 * @returns Array of generated questions
 */
export function generateQuestions(
  template: AnyQuestionTemplate,
  count: number,
  startSeed?: number,
): Question[] {
  const actualStartSeed = startSeed ?? Date.now();
  const questions: Question[] = [];

  for (let i = 0; i < count; i++) {
    questions.push(generateQuestion(template, actualStartSeed + i));
  }

  return questions;
}

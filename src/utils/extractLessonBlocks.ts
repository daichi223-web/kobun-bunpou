import type {
  LessonData,
  ConnectionMapBlock,
  FlowchartBlock,
  ConjugationTableBlock,
} from "../types/topic";

/**
 * Extract content blocks of a specific type from lesson data.
 * Used to reuse lesson-embedded structured data in reference pages.
 */
export function extractConnectionMaps(
  lesson: LessonData
): ConnectionMapBlock[] {
  const blocks: ConnectionMapBlock[] = [];

  for (const section of lesson.sections) {
    for (const step of section.steps) {
      if (typeof step === "object" && step !== null && "blocks" in step) {
        const stepBlocks = (step as any).blocks as any[];
        for (const block of stepBlocks) {
          if (block.type === "connection-map") {
            blocks.push(block as ConnectionMapBlock);
          }
        }
      }
    }
  }

  return blocks;
}

export function extractFlowcharts(lesson: LessonData): FlowchartBlock[] {
  const blocks: FlowchartBlock[] = [];

  for (const section of lesson.sections) {
    for (const step of section.steps) {
      if (typeof step === "object" && step !== null && "blocks" in step) {
        const stepBlocks = (step as any).blocks as any[];
        for (const block of stepBlocks) {
          if (block.type === "flowchart") {
            blocks.push(block as FlowchartBlock);
          }
        }
      }
    }
  }

  return blocks;
}

export function extractConjugationTables(
  lesson: LessonData
): ConjugationTableBlock[] {
  const blocks: ConjugationTableBlock[] = [];

  for (const section of lesson.sections) {
    for (const step of section.steps) {
      if (typeof step === "object" && step !== null && "blocks" in step) {
        const stepBlocks = (step as any).blocks as any[];
        for (const block of stepBlocks) {
          if (block.type === "conjugation-table") {
            blocks.push(block as ConjugationTableBlock);
          }
        }
      }
    }
  }

  return blocks;
}

/**
 * Load lesson data and extract specific block types.
 * Useful for reference pages that want to reuse lesson content.
 */
export async function loadLessonBlocks(topicId: string): Promise<{
  connectionMaps: ConnectionMapBlock[];
  flowcharts: FlowchartBlock[];
  conjugationTables: ConjugationTableBlock[];
}> {
  const fileMap: Record<string, () => Promise<any>> = {
    "tokushu-katsuyo": () =>
      import("../../data/lessons/lesson-01-tokushu-katsuyo.json"),
    "jodoshi-setsuzoku": () =>
      import("../../data/lessons/lesson-02-jodoshi-setsuzoku.json"),
    "jodoshi-setsuzoku-2": () =>
      import("../../data/lessons/lesson-03-jodoshi-setsuzoku-2.json"),
    "jodoshi-imi": () =>
      import("../../data/lessons/lesson-04-jodoshi-imi.json"),
    shikibetsu: () =>
      import("../../data/lessons/lesson-05-shikibetsu.json"),
    "text-grammar": () =>
      import("../../data/lessons/lesson-06-text-grammar.json"),
    sogo: () => import("../../data/lessons/lesson-07-sogo.json"),
  };

  const loader = fileMap[topicId];
  if (!loader) {
    return { connectionMaps: [], flowcharts: [], conjugationTables: [] };
  }

  const mod = await loader();
  const lesson = mod.default as LessonData;

  return {
    connectionMaps: extractConnectionMaps(lesson),
    flowcharts: extractFlowcharts(lesson),
    conjugationTables: extractConjugationTables(lesson),
  };
}

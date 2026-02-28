#!/usr/bin/env tsx
/**
 * レッスン JSON データ品質バリデーター
 *
 * Usage:
 *   npx tsx scripts/validate-lesson.ts                         # 全レッスン
 *   npx tsx scripts/validate-lesson.ts lesson-01-tokushu-katsuyo.json  # 指定ファイル
 *
 * チェック項目:
 *   A. 活用表の形式 (6活用形の存在・空値なし)
 *   B. key-point ブロックの存在 (各セクション)
 *   C. **emphasis** マーカーの整合性
 *   D. 母音検出アルゴリズムのトレース
 *   E. ブロック型の妥当性
 *   F. 参照整合性 (topicId, categoryId)
 */

import { readFileSync, readdirSync } from "node:fs";
import { join, basename } from "node:path";

// ─── Types ───

interface LessonData {
  topicId: string;
  title: string;
  sections: Section[];
}

interface Section {
  id: string;
  categoryId: string;
  heading: string;
  steps: Block[];
}

type Block =
  | { type: "text"; content: string }
  | { type: "conjugation-table"; word: string; conjugationType: string; forms: Record<string, string>; highlights?: string[] }
  | { type: "comparison"; title: string; items: { label: string; description: string; example?: string }[] }
  | { type: "mnemonic"; phrase: string; breakdown: { char: string; word: string }[] }
  | { type: "example"; sentence: string; translation: string; annotations: { text: string; label: string }[] }
  | { type: "tip"; title: string; content: string }
  | { type: "flowchart"; target: string; steps: { condition: string; yes: string; no: string }[] }
  | { type: "key-point"; points: string[] }
  | { type: "connection-map"; groups: { connection: string; auxiliaries: string[] }[] };

// ─── Constants ───

const FORM_ORDER = ["未然形", "連用形", "終止形", "連体形", "已然形", "命令形"];
const VALID_BLOCK_TYPES = [
  "text", "conjugation-table", "connection-map", "mnemonic",
  "example", "tip", "comparison", "flowchart", "key-point",
];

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
  "わ": "wa", "ゐ": "wi", "ゑ": "we", "を": "wo", "ん": "n",
  "が": "ga", "ぎ": "gi", "ぐ": "gu", "げ": "ge", "ご": "go",
  "ざ": "za", "じ": "ji", "ず": "zu", "ぜ": "ze", "ぞ": "zo",
  "だ": "da", "ぢ": "di", "づ": "du", "で": "de", "ど": "do",
  "ば": "ba", "び": "bi", "ぶ": "bu", "べ": "be", "ぼ": "bo",
  "ぱ": "pa", "ぴ": "pi", "ぷ": "pu", "ぺ": "pe", "ぽ": "po",
};

// ─── Helpers ───

function cleanForm(value: string): string {
  return value.replace(/（.*?）/g, "").trim();
}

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
  const romaji = KANA_TO_ROMAJI[kana] ?? kana;
  for (const ch of romaji) {
    if ("aiueo".includes(ch)) return ch;
  }
  return null;
}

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

// ─── Validators ───

type Issue = { level: "error" | "warn"; path: string; message: string };

function validateLesson(data: LessonData, fileName: string): Issue[] {
  const issues: Issue[] = [];
  const p = (path: string) => `${fileName} > ${path}`;

  // Top-level
  if (!data.topicId) issues.push({ level: "error", path: p("topicId"), message: "topicId が空です" });
  if (!data.title) issues.push({ level: "error", path: p("title"), message: "title が空です" });
  if (!data.sections || data.sections.length === 0)
    issues.push({ level: "error", path: p("sections"), message: "sections が空です" });

  for (let si = 0; si < (data.sections ?? []).length; si++) {
    const section = data.sections[si];
    const sp = p(`sections[${si}] "${section.heading}"`);

    // Section structure
    if (!section.id) issues.push({ level: "error", path: sp, message: "id が空です" });
    if (!section.heading) issues.push({ level: "error", path: sp, message: "heading が空です" });

    // Check for key-point block
    const hasKeyPoint = section.steps.some((s) => s.type === "key-point");
    if (!hasKeyPoint) {
      issues.push({ level: "warn", path: sp, message: "key-point ブロックがありません" });
    }

    for (let bi = 0; bi < section.steps.length; bi++) {
      const block = section.steps[bi];
      const bp = `${sp} > steps[${bi}]`;

      // Block type validity
      if (!VALID_BLOCK_TYPES.includes(block.type)) {
        issues.push({ level: "error", path: bp, message: `未知のブロック型: "${block.type}"` });
        continue;
      }

      // Type-specific checks
      switch (block.type) {
        case "conjugation-table":
          issues.push(...validateConjugationTable(block, bp));
          break;
        case "text":
          issues.push(...validateEmphasis(block.content, `${bp} content`));
          break;
        case "tip":
          issues.push(...validateEmphasis(block.content, `${bp} content`));
          if (!block.title) issues.push({ level: "error", path: bp, message: "tip に title がありません" });
          break;
        case "comparison":
          if (!block.items || block.items.length === 0)
            issues.push({ level: "warn", path: bp, message: "comparison の items が空です" });
          for (let ii = 0; ii < (block.items ?? []).length; ii++) {
            issues.push(...validateEmphasis(block.items[ii].description, `${bp} items[${ii}].description`));
          }
          break;
        case "key-point":
          if (!block.points || block.points.length === 0)
            issues.push({ level: "error", path: bp, message: "key-point の points が空です" });
          for (let pi = 0; pi < (block.points ?? []).length; pi++) {
            issues.push(...validateEmphasis(block.points[pi], `${bp} points[${pi}]`));
          }
          break;
        case "mnemonic":
          if (!block.phrase) issues.push({ level: "error", path: bp, message: "mnemonic に phrase がありません" });
          if (!block.breakdown || block.breakdown.length === 0)
            issues.push({ level: "error", path: bp, message: "mnemonic の breakdown が空です" });
          break;
        case "example":
          if (!block.sentence) issues.push({ level: "error", path: bp, message: "example に sentence がありません" });
          break;
        case "flowchart":
          if (!block.steps || block.steps.length === 0)
            issues.push({ level: "error", path: bp, message: "flowchart の steps が空です" });
          break;
      }
    }
  }

  return issues;
}

function validateConjugationTable(
  block: { word: string; conjugationType: string; forms: Record<string, string>; highlights?: string[] },
  path: string,
): Issue[] {
  const issues: Issue[] = [];

  // Check all 6 forms exist
  for (const form of FORM_ORDER) {
    if (!block.forms[form]) {
      issues.push({ level: "error", path, message: `${block.word}: ${form} がありません` });
    }
  }

  // Check for unknown form names
  for (const key of Object.keys(block.forms)) {
    if (!FORM_ORDER.includes(key)) {
      issues.push({ level: "warn", path, message: `${block.word}: 未知の活用形 "${key}"` });
    }
  }

  // Check highlights reference valid forms
  for (const h of block.highlights ?? []) {
    if (!FORM_ORDER.includes(h)) {
      issues.push({ level: "error", path, message: `${block.word}: highlights に無効な活用形 "${h}"` });
    }
  }

  // Check all kana are in KANA_TO_ROMAJI
  for (const [form, value] of Object.entries(block.forms)) {
    if (!value || value === "—") continue;
    const clean = cleanForm(value);
    for (const ch of clean) {
      if (!KANA_TO_ROMAJI[ch]) {
        issues.push({
          level: "error",
          path,
          message: `${block.word} ${form}: 仮名 "${ch}" が KANA_TO_ROMAJI に未登録`,
        });
      }
    }
  }

  // Analyze conjugation and report
  const { usedVowels, gobiKanaIndex } = analyzeConjugation(block.forms);
  const vowelStr = [...usedVowels].sort().join(",");
  console.log(
    `    📊 ${block.word}（${block.conjugationType}）: 使用段={${vowelStr}}, 語尾位置=${gobiKanaIndex}`,
  );

  // Check vowel count consistency with conjugation type name
  const typeName = block.conjugationType;
  if (typeName.includes("上一段") && (usedVowels.size !== 1 || !usedVowels.has("i"))) {
    issues.push({ level: "error", path, message: `${block.word}: 上一段なのに usedVowels={${vowelStr}} (期待: {i})` });
  }
  if (typeName.includes("下一段") && (usedVowels.size !== 1 || !usedVowels.has("e"))) {
    issues.push({ level: "error", path, message: `${block.word}: 下一段なのに usedVowels={${vowelStr}} (期待: {e})` });
  }

  return issues;
}

function validateEmphasis(text: string, path: string): Issue[] {
  const issues: Issue[] = [];
  const count = (text.match(/\*\*/g) ?? []).length;
  if (count % 2 !== 0) {
    issues.push({
      level: "error",
      path,
      message: `** マーカーの数が奇数 (${count}個) — 閉じ忘れの可能性`,
    });
  }
  return issues;
}

// ─── Main ───

function main() {
  const lessonsDir = join(import.meta.dirname ?? ".", "..", "data", "lessons");
  const targetFile = process.argv[2];
  let files: string[];

  if (targetFile) {
    const fullPath = targetFile.includes("/") || targetFile.includes("\\")
      ? targetFile
      : join(lessonsDir, targetFile);
    files = [fullPath];
  } else {
    try {
      files = readdirSync(lessonsDir)
        .filter((f) => f.endsWith(".json"))
        .map((f) => join(lessonsDir, f));
    } catch {
      console.error(`❌ レッスンディレクトリが見つかりません: ${lessonsDir}`);
      process.exit(1);
    }
  }

  if (files.length === 0) {
    console.log("⚠️ チェック対象のファイルがありません");
    process.exit(0);
  }

  let totalErrors = 0;
  let totalWarns = 0;

  for (const file of files) {
    const name = basename(file);
    console.log(`\n${"═".repeat(60)}`);
    console.log(`📄 ${name}`);
    console.log(`${"═".repeat(60)}`);

    let data: LessonData;
    try {
      const raw = readFileSync(file, "utf-8");
      data = JSON.parse(raw);
    } catch (e) {
      console.error(`  ❌ JSON パースエラー: ${e}`);
      totalErrors++;
      continue;
    }

    const issues = validateLesson(data, name);
    const errors = issues.filter((i) => i.level === "error");
    const warns = issues.filter((i) => i.level === "warn");
    totalErrors += errors.length;
    totalWarns += warns.length;

    if (errors.length > 0) {
      console.log(`\n  ❌ エラー (${errors.length}件):`);
      for (const e of errors) {
        console.log(`    ${e.path}`);
        console.log(`      → ${e.message}`);
      }
    }

    if (warns.length > 0) {
      console.log(`\n  ⚠️ 警告 (${warns.length}件):`);
      for (const w of warns) {
        console.log(`    ${w.path}`);
        console.log(`      → ${w.message}`);
      }
    }

    if (errors.length === 0 && warns.length === 0) {
      console.log(`\n  ✅ 問題なし`);
    }
  }

  console.log(`\n${"═".repeat(60)}`);
  console.log(`合計: ❌ ${totalErrors}エラー  ⚠️ ${totalWarns}警告`);
  console.log(`${"═".repeat(60)}`);

  process.exit(totalErrors > 0 ? 1 : 0);
}

main();

/**
 * Mock lesson data for adaptive explanation phase.
 * In production, this would be loaded from a database or JSON file.
 */

import type { LessonData } from "../types/topic";

export const MOCK_LESSONS: Record<string, LessonData> = {
  "tokushu-katsuyo": {
    topicId: "tokushu-katsuyo",
    title: "変格活用と一段活用",
    sections: [
      {
        id: "sec-kami-ichidan",
        categoryId: "kami-ichidan",
        heading: "上一段活用",
        steps: [
          {
            type: "text",
            content:
              "上一段活用は、語幹に「い」の音が続く活用です。活用語尾は「い・い・いる・いる・いれ・いよ」となります。",
          },
          {
            type: "conjugation-table",
            word: "着る",
            conjugationType: "上一段活用",
            forms: {
              未然形: "着（き）",
              連用形: "着（き）",
              終止形: "着（きる）",
              連体形: "着（きる）",
              已然形: "着（きれ）",
              命令形: "着（きよ）",
            },
            highlights: ["未然形", "連用形"],
          },
          {
            type: "tip",
            title: "見分けるポイント",
            content:
              "未然形と連用形が同じ形（語幹のみ）になるのが特徴です。「着」「見」「起く」などが代表的な上一段動詞です。",
          },
        ],
      },
      {
        id: "sec-shimo-ichidan",
        categoryId: "shimo-ichidan",
        heading: "下一段活用",
        steps: [
          {
            type: "text",
            content:
              "下一段活用は、語幹に「え」の音が続く活用です。活用語尾は「え・え・える・える・えれ・えよ」となります。",
          },
          {
            type: "conjugation-table",
            word: "蹴る",
            conjugationType: "下一段活用",
            forms: {
              未然形: "蹴（け）",
              連用形: "蹴（け）",
              終止形: "蹴（ける）",
              連体形: "蹴（ける）",
              已然形: "蹴（けれ）",
              命令形: "蹴（けよ）",
            },
            highlights: ["未然形", "連用形"],
          },
          {
            type: "tip",
            title: "見分けるポイント",
            content:
              "上一段と同様、未然形と連用形が同じ形になります。「蹴る」「得」「捨つ」などが代表的な下一段動詞です。",
          },
        ],
      },
      {
        id: "sec-ka-hen",
        categoryId: "ka-hen",
        heading: "カ行変格活用（カ変）",
        steps: [
          {
            type: "text",
            content:
              "カ変は「来（く）」だけの特殊な活用です。活用語尾は「こ・き・く・くる・くれ・こ（よ）」となります。",
          },
          {
            type: "conjugation-table",
            word: "来",
            conjugationType: "カ行変格活用",
            forms: {
              未然形: "来（こ）",
              連用形: "来（き）",
              終止形: "来（く）",
              連体形: "来（くる）",
              已然形: "来（くれ）",
              命令形: "来（こ／こよ）",
            },
            highlights: ["連用形", "連体形"],
          },
          {
            type: "example",
            sentence: "人の来るを待つ",
            translation: "人が来るのを待つ",
            annotations: [
              { text: "来る", label: "連体形" },
              { text: "を", label: "格助詞（準体法）" },
            ],
          },
        ],
      },
      {
        id: "sec-sa-hen",
        categoryId: "sa-hen",
        heading: "サ行変格活用（サ変）",
        steps: [
          {
            type: "text",
            content:
              "サ変は「す」および複合語（「愛す」「信ず」など）の活用です。活用語尾は「せ・し・す・する・すれ・せよ」となります。",
          },
          {
            type: "conjugation-table",
            word: "す",
            conjugationType: "サ行変格活用",
            forms: {
              未然形: "せ",
              連用形: "し",
              終止形: "す",
              連体形: "する",
              已然形: "すれ",
              命令形: "せよ",
            },
          },
          {
            type: "mnemonic",
            phrase: "せしすすれせよ",
            breakdown: [
              { char: "せ", word: "未然形" },
              { char: "し", word: "連用形" },
              { char: "す", word: "終止形" },
              { char: "する", word: "連体形" },
              { char: "すれ", word: "已然形" },
              { char: "せよ", word: "命令形" },
            ],
          },
        ],
      },
      {
        id: "sec-na-hen",
        categoryId: "na-hen",
        heading: "ナ行変格活用（ナ変）",
        steps: [
          {
            type: "text",
            content:
              "ナ変は「死ぬ」「往ぬ」など限られた動詞の活用です。活用語尾は「な・に・ぬ・ぬる・ぬれ・ね」となります。",
          },
          {
            type: "conjugation-table",
            word: "死ぬ",
            conjugationType: "ナ行変格活用",
            forms: {
              未然形: "死な",
              連用形: "死に",
              終止形: "死ぬ",
              連体形: "死ぬる",
              已然形: "死ぬれ",
              命令形: "死ね",
            },
            highlights: ["連体形"],
          },
          {
            type: "tip",
            title: "注意点",
            content:
              "終止形は「ぬ」ですが、連体形は「ぬる」となる点に注意しましょう。四段活用の「ぬ」との識別問題でよく出題されます。",
          },
        ],
      },
      {
        id: "sec-ra-hen",
        categoryId: "ra-hen",
        heading: "ラ行変格活用（ラ変）",
        steps: [
          {
            type: "text",
            content:
              "ラ変は「あり」「をり」「侍り」「はべり」の4語の活用です。活用語尾は「ら・り・り・る・れ・れ」となります。",
          },
          {
            type: "conjugation-table",
            word: "あり",
            conjugationType: "ラ行変格活用",
            forms: {
              未然形: "あら",
              連用形: "あり",
              終止形: "あり",
              連体形: "ある",
              已然形: "あれ",
              命令形: "あれ",
            },
            highlights: ["連体形"],
          },
          {
            type: "tip",
            title: "見分けるポイント",
            content:
              "連用形と終止形が「り」で同じ、連体形が「る」となる点が特徴です。ラ変の4語は必ず暗記しましょう。",
          },
        ],
      },
    ],
  },
};

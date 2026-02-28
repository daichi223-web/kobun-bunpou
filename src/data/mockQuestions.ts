/**
 * Mock question bank for testing Challenge mode.
 * In production, this would be loaded from a database or JSON file.
 */

import type { Question } from "../types/quiz";

export const MOCK_QUESTIONS: Question[] = [
  // Tokushu-katsuyo topic - Kami-ichidan category
  {
    id: "q-tk-ki-001",
    topicId: "tokushu-katsuyo",
    categoryId: "kami-ichidan",
    text: "「着る」の未然形はどれか。",
    choices: [
      { text: "き" },
      { text: "きる" },
      { text: "きれ" },
      { text: "きよ" },
    ],
    correctIndex: 0,
    explanation: "上一段活用「着る」の活用は「き・き・きる・きる・きれ・きよ」。未然形は「き」。四段活用のように「着ら」とはならない点に注意。",
    hint: "上一段活用の活用語尾は「i・i・iru・iru・ire・iyo」です。",
  },
  {
    id: "q-tk-ki-002",
    topicId: "tokushu-katsuyo",
    categoryId: "kami-ichidan",
    text: "「見る」の連体形はどれか。",
    choices: [
      { text: "見る" },
      { text: "見れ" },
      { text: "見よ" },
      { text: "見り" },
    ],
    correctIndex: 0,
    explanation: "上一段活用の連体形は終止形と同じ形。「見る」の連体形は「見る」。",
    hint: "上一段活用では、終止形と連体形が同じ形になります。",
  },

  // Tokushu-katsuyo topic - Shimo-ichidan category
  {
    id: "q-tk-si-001",
    topicId: "tokushu-katsuyo",
    categoryId: "shimo-ichidan",
    text: "「蹴る」の活用の種類を答えよ。",
    choices: [
      { text: "上一段活用" },
      { text: "下一段活用" },
      { text: "四段活用" },
      { text: "ラ行変格活用" },
    ],
    correctIndex: 1,
    explanation: "「蹴る」は下一段活用の動詞。活用語尾は「え・え・える・える・えれ・えよ」。",
    hint: "下一段活用の動詞は「-e」の音で活用します。",
  },
  {
    id: "q-tk-si-002",
    topicId: "tokushu-katsuyo",
    categoryId: "shimo-ichidan",
    text: "「蹴る」の連用形はどれか。",
    choices: [
      { text: "け" },
      { text: "ける" },
      { text: "けれ" },
      { text: "けよ" },
    ],
    correctIndex: 0,
    explanation: "下一段活用「蹴る」の活用は「け・け・ける・ける・けれ・けよ」。連用形は「け」。古文で下一段活用は「蹴る」一語のみ。",
    hint: "下一段活用の活用語尾は「e・e・eru・eru・ere・eyo」です。",
  },

  // Tokushu-katsuyo topic - Ka-hen category
  {
    id: "q-tk-kh-001",
    topicId: "tokushu-katsuyo",
    categoryId: "ka-hen",
    text: "「来（く）」の連用形はどれか。",
    choices: [
      { text: "来（こ）" },
      { text: "来（き）" },
      { text: "来（け）" },
      { text: "来（か）" },
    ],
    correctIndex: 1,
    explanation: "カ変の連用形は「き」。「来（き）たり」のように使う。",
    hint: "カ変の活用は「こ・き・く・くる・くれ・こ（よ）」です。",
  },
  {
    id: "q-tk-kh-002",
    topicId: "tokushu-katsuyo",
    categoryId: "ka-hen",
    text: "次の文の「来」の活用形を答えよ。「人の来るを待つ」",
    choices: [
      { text: "未然形" },
      { text: "連用形" },
      { text: "終止形" },
      { text: "連体形" },
    ],
    correctIndex: 3,
    explanation: "「来る」は連体形。後ろに「を」という格助詞が続いているので、連体形と判断できる。",
    hint: "連体形は体言（名詞）を修飾する形です。準体法では格助詞に接続します。",
  },

  // Tokushu-katsuyo topic - Sa-hen category
  {
    id: "q-tk-sh-001",
    topicId: "tokushu-katsuyo",
    categoryId: "sa-hen",
    text: "「す」（サ変）の未然形はどれか。",
    choices: [
      { text: "さ" },
      { text: "せ" },
      { text: "し" },
      { text: "する" },
    ],
    correctIndex: 1,
    explanation: "サ変の未然形は「せ」。「せず」「せむ」のように使う。",
    hint: "サ変の活用は「せ・し・す・する・すれ・せよ」です。",
  },
  {
    id: "q-tk-sh-002",
    topicId: "tokushu-katsuyo",
    categoryId: "sa-hen",
    text: "「愛す」の已然形はどれか。",
    choices: [
      { text: "愛し" },
      { text: "愛す" },
      { text: "愛すれ" },
      { text: "愛せ" },
    ],
    correctIndex: 2,
    explanation: "サ変の活用は「せ・し・す・する・すれ・せよ」。已然形は「すれ」で「愛すれば」（愛するので）のように使う。サ変動詞は「す」の複合語（愛す・奏す・啓す等）が多い。",
    hint: "已然形は「ば」「ども」などに接続する形です。",
  },

  // Tokushu-katsuyo topic - Na-hen category
  {
    id: "q-tk-nh-001",
    topicId: "tokushu-katsuyo",
    categoryId: "na-hen",
    text: "「死ぬ」（ナ変）の連用形はどれか。",
    choices: [
      { text: "死に" },
      { text: "死ぬ" },
      { text: "死ね" },
      { text: "死な" },
    ],
    correctIndex: 0,
    explanation: "ナ変「死ぬ」の活用は「な・に・ぬ・ぬる・ぬれ・ね」。連用形は「に」で「死に」となる。この「に」は助動詞ではなく動詞の活用語尾。「死にけり」の「に」＝ナ変連用形と、「咲きにけり」の「に」＝完了「ぬ」連用形を区別することが識別問題の定番。",
    hint: "ナ変の活用は「な・に・ぬ・ぬる・ぬれ・ね」です。",
  },
  {
    id: "q-tk-nh-002",
    topicId: "tokushu-katsuyo",
    categoryId: "na-hen",
    text: "「往ぬ」の終止形はどれか。",
    choices: [
      { text: "往な" },
      { text: "往に" },
      { text: "往ぬ" },
      { text: "往ぬる" },
    ],
    correctIndex: 2,
    explanation: "ナ変「往ぬ」の活用は「な・に・ぬ・ぬる・ぬれ・ね」。終止形は「ぬ」で文を終止する。この「ぬ」は完了の助動詞「ぬ」と同形だが、ナ変動詞「死ぬ」「往ぬ」の場合は動詞の活用語尾。見分け方：直前が「死」「往」なら動詞、連用形に接続していれば完了の助動詞。",
    hint: "終止形は文を終止する形です。",
  },

  // Tokushu-katsuyo topic - Ra-hen category
  {
    id: "q-tk-rh-001",
    topicId: "tokushu-katsuyo",
    categoryId: "ra-hen",
    text: "「あり」の連体形はどれか。",
    choices: [
      { text: "あり" },
      { text: "ある" },
      { text: "あれ" },
      { text: "あら" },
    ],
    correctIndex: 1,
    explanation: "ラ変の活用は「ら・り・り・る・れ・れ」。連体形は「る」なので「あり」→「ある」。ラ変は終止形「り」と連体形「る」が異なるのが最大の特徴。終止形接続の助動詞（べし・らむ等）がラ変に付くと連体形「る」に接続する例外ルールの根拠がここにある。",
    hint: "ラ変の活用は「ら・り・り・る・れ・れ」です。",
  },
  {
    id: "q-tk-rh-002",
    topicId: "tokushu-katsuyo",
    categoryId: "ra-hen",
    text: "「をり」の已然形はどれか。",
    choices: [
      { text: "をら" },
      { text: "をり" },
      { text: "をる" },
      { text: "をれ" },
    ],
    correctIndex: 3,
    explanation: "ラ変の活用は「ら・り・り・る・れ・れ」。已然形は「れ」なので「をり」→「をれ」。已然形＋「ば」で確定条件（〜ので/〜したところ）を表す。ラ変では已然形と命令形がどちらも「れ」で同形。",
    hint: "已然形は仮定条件や確定条件を表すときに使います。",
  },

  // Additional questions for practice phase
  {
    id: "q-tk-ki-003",
    topicId: "tokushu-katsuyo",
    categoryId: "kami-ichidan",
    text: "次のうち、上一段活用の動詞はどれか。",
    choices: [
      { text: "思ふ" },
      { text: "似る" },
      { text: "起く" },
      { text: "落つ" },
    ],
    correctIndex: 1,
    explanation: "「似る」は上一段活用（ひいきにみゐる の「に」）。「起く」は上二段活用、「落つ」は上二段活用、「思ふ」は四段活用。現代語で「〜いる」となる動詞でも古文では上二段の場合があるので注意。",
    hint: "「ひいきにみゐる」の語呂合わせを思い出しましょう。",
  },
  {
    id: "q-tk-si-003",
    topicId: "tokushu-katsuyo",
    categoryId: "shimo-ichidan",
    text: "古文で下一段活用の動詞はいくつあるか。",
    choices: [
      { text: "1語（蹴る）" },
      { text: "2語（蹴る・得る）" },
      { text: "5語" },
      { text: "10語以上" },
    ],
    correctIndex: 0,
    explanation: "古文で下一段活用は「蹴る」ただ一語。「得る」「捨つ」「出づ」などは下二段活用であり、下一段ではない。現代語との混同に注意。",
    hint: "この活用型は非常に特殊です。",
  },
  {
    id: "q-tk-kh-003",
    topicId: "tokushu-katsuyo",
    categoryId: "ka-hen",
    text: "「来（く）」の命令形はどれか。",
    choices: [
      { text: "来（こ）" },
      { text: "来（き）" },
      { text: "来（け）" },
      { text: "来（こよ）" },
    ],
    correctIndex: 3,
    explanation: "カ変の命令形は「こ（よ）」。通常は「よ」を添える。",
    hint: "命令形は相手に動作を促す形です。",
  },
  {
    id: "q-tk-sh-003",
    topicId: "tokushu-katsuyo",
    categoryId: "sa-hen",
    text: "「旅をしけり」の「し」の活用形を答えよ。",
    choices: [
      { text: "未然形" },
      { text: "連用形" },
      { text: "終止形" },
      { text: "連体形" },
    ],
    correctIndex: 1,
    explanation: "「けり」は連用形接続の助動詞（過去）。よって直前の「し」はサ変動詞「す」の連用形。サ変の活用は「せ・し・す・する・すれ・せよ」。",
    hint: "「けり」はどの活用形に接続しますか？",
  },
  {
    id: "q-tk-nh-003",
    topicId: "tokushu-katsuyo",
    categoryId: "na-hen",
    text: "「去ぬ」の未然形はどれか。",
    choices: [
      { text: "去な" },
      { text: "去に" },
      { text: "去ね" },
      { text: "去の" },
    ],
    correctIndex: 0,
    explanation: "ナ変の活用は「な・に・ぬ・ぬる・ぬれ・ね」。未然形は「な」なので「去な」＋「ず」→「去なず」（去らない）。「死なむ」の「なむ」は「死ぬ」のナ変未然形「な」＋推量「む」であり、係助詞「なむ」ではない点に注意。",
    hint: "未然形には「ず」「む」などが接続します。",
  },
  {
    id: "q-tk-rh-003",
    topicId: "tokushu-katsuyo",
    categoryId: "ra-hen",
    text: "「侍り」の連用形はどれか。",
    choices: [
      { text: "侍ら" },
      { text: "侍り" },
      { text: "侍る" },
      { text: "侍れ" },
    ],
    correctIndex: 1,
    explanation: "ラ変の連用形は「り」。終止形と同じ形。",
    hint: "ラ変では、連用形と終止形が同じ「り」です。",
  },

  // ============================================================
  // Topic: jodoshi-setsuzoku (助動詞の接続) — 15 questions
  // ============================================================

  // --- mizen-group (未然形接続グループ) ---
  {
    id: "q-js-mg-001",
    topicId: "jodoshi-setsuzoku",
    categoryId: "mizen-group",
    text: "助動詞「む」はどの活用形に接続するか。",
    choices: [
      { text: "未然形" },
      { text: "連用形" },
      { text: "終止形" },
      { text: "連体形" },
    ],
    correctIndex: 0,
    explanation:
      "「む」は未然形接続の助動詞。「行かむ」（行こう）のように、動詞の未然形に付く。",
    hint: "推量・意志の「む」は「〜ず」と同じ接続です。",
  },
  {
    id: "q-js-mg-002",
    topicId: "jodoshi-setsuzoku",
    categoryId: "mizen-group",
    text: "助動詞「ず」はどの活用形に接続するか。",
    choices: [
      { text: "連用形" },
      { text: "終止形" },
      { text: "未然形" },
      { text: "已然形" },
    ],
    correctIndex: 2,
    explanation:
      "「ず」は未然形接続の打消助動詞。「知らず」（知らない）のように未然形に付く。",
    hint: "「〜ない」に相当する助動詞の接続を考えましょう。",
  },
  {
    id: "q-js-mg-003",
    topicId: "jodoshi-setsuzoku",
    categoryId: "mizen-group",
    text: "次のうち、未然形に接続する助動詞はどれか。",
    choices: [
      { text: "けり" },
      { text: "たり（完了）" },
      { text: "まし" },
      { text: "べし" },
    ],
    correctIndex: 2,
    explanation:
      "「まし」は未然形接続の助動詞（反実仮想）。「けり」「たり（完了）」は連用形接続、「べし」は終止形接続。",
    hint: "反実仮想「ましかば…まし」の接続を考えましょう。",
  },

  // --- renyou-group (連用形接続グループ) ---
  {
    id: "q-js-rg-001",
    topicId: "jodoshi-setsuzoku",
    categoryId: "renyou-group",
    text: "助動詞「けり」はどの活用形に接続するか。",
    choices: [
      { text: "未然形" },
      { text: "連用形" },
      { text: "終止形" },
      { text: "連体形" },
    ],
    correctIndex: 1,
    explanation:
      "「けり」は連用形接続の助動詞。「咲きけり」（咲いたことだ）のように連用形に付く。",
    hint: "過去・詠嘆の助動詞の接続です。",
  },
  {
    id: "q-js-rg-002",
    topicId: "jodoshi-setsuzoku",
    categoryId: "renyou-group",
    text: "次のうち、連用形に接続する助動詞の組み合わせはどれか。",
    choices: [
      { text: "き・けり・つ・ぬ・たり" },
      { text: "む・むず・じ・まし" },
      { text: "べし・らむ・めり・なり（伝聞）" },
      { text: "る・らる・す・さす" },
    ],
    correctIndex: 0,
    explanation:
      "連用形接続の助動詞は「き・けり・つ・ぬ・たり（完了）・けむ」など。いずれも過去・完了に関わる助動詞が多い。",
    hint: "過去・完了系の助動詞は連用形接続が多いです。",
  },
  {
    id: "q-js-rg-003",
    topicId: "jodoshi-setsuzoku",
    categoryId: "renyou-group",
    text: "「花散りぬ」の「ぬ」は完了の助動詞であるが、なぜ「散り」の形になっているか。",
    kobunSentence: "花散り≪ぬ≫。",
    choices: [
      { text: "「ぬ」が未然形接続だから" },
      { text: "「ぬ」が連用形接続だから" },
      { text: "「ぬ」が終止形接続だから" },
      { text: "「散り」が終止形だから" },
    ],
    correctIndex: 1,
    explanation:
      "完了の助動詞「ぬ」は連用形接続。四段動詞「散る」の連用形「散り」に接続している。",
    hint: "完了の助動詞の接続を確認しましょう。",
  },

  // --- shushi-group (終止形接続グループ) → 後編 ---
  {
    id: "q-js-sg-001",
    topicId: "jodoshi-setsuzoku-2",
    categoryId: "shushi-group",
    text: "助動詞「べし」はどの活用形に接続するか。",
    choices: [
      { text: "未然形" },
      { text: "連用形" },
      { text: "終止形" },
      { text: "已然形" },
    ],
    correctIndex: 2,
    explanation:
      "「べし」は終止形接続の助動詞。「行くべし」（行くべきだ）のように終止形に付く。ただしラ変型には連体形に接続する。",
    hint: "推量・当然系の助動詞です。終止形接続が基本。",
  },
  {
    id: "q-js-sg-002",
    topicId: "jodoshi-setsuzoku-2",
    categoryId: "shushi-group",
    text: "次のうち、終止形に接続する助動詞はどれか。",
    choices: [
      { text: "つ（完了）" },
      { text: "む（推量）" },
      { text: "らむ（現在推量）" },
      { text: "き（過去）" },
    ],
    correctIndex: 2,
    explanation:
      "「らむ」は終止形接続の助動詞。「つ」は連用形接続、「む」は未然形接続、「き」は連用形接続。",
    hint: "「らむ」「めり」「べし」「まじ」「らし」「なり（伝聞）」は終止形接続です。",
  },
  {
    id: "q-js-sg-003",
    topicId: "jodoshi-setsuzoku-2",
    categoryId: "shushi-group",
    text: "「雨降るらし」の「らし」が「降る」に接続しているのはなぜか。",
    kobunSentence: "雨≪降る≫らし。",
    choices: [
      { text: "「降る」が連体形だから" },
      { text: "「降る」が終止形だから" },
      { text: "「降る」が已然形だから" },
      { text: "「降る」が命令形だから" },
    ],
    correctIndex: 1,
    explanation:
      "推定の「らし」は終止形接続。四段動詞「降る」の終止形「降る」に接続している。",
    hint: "「らし」は終止形接続の助動詞です。",
  },

  // --- rentai-group (連体形接続グループ) → 後編 ---
  {
    id: "q-js-tg-001",
    topicId: "jodoshi-setsuzoku-2",
    categoryId: "rentai-group",
    text: "助動詞「なり」（断定）はどの活用形に接続するか。",
    choices: [
      { text: "未然形" },
      { text: "連用形" },
      { text: "終止形" },
      { text: "連体形（体言）" },
    ],
    correctIndex: 3,
    explanation:
      "断定の「なり」は連体形（体言）接続。「花なり」（花である）のように体言や連体形に付く。",
    hint: "断定の「なり」と伝聞推定の「なり」は接続が異なります。",
  },
  {
    id: "q-js-tg-002",
    topicId: "jodoshi-setsuzoku-2",
    categoryId: "rentai-group",
    text: "次のうち、連体形（体言）に接続する助動詞はどれか。",
    choices: [
      { text: "めり" },
      { text: "たり（断定）" },
      { text: "らむ" },
      { text: "べし" },
    ],
    correctIndex: 1,
    explanation:
      "断定の「たり」は連体形（体言）接続。「学生たり」のように体言に付く。「めり」「らむ」「べし」はいずれも終止形接続。",
    hint: "断定を表す助動詞の接続を考えましょう。",
  },
  {
    id: "q-js-tg-003",
    topicId: "jodoshi-setsuzoku-2",
    categoryId: "rentai-group",
    text: "「ごとし」（比況の助動詞）はどの活用形に接続するか。",
    choices: [
      { text: "未然形" },
      { text: "連用形" },
      { text: "終止形" },
      { text: "連体形（体言）" },
    ],
    correctIndex: 3,
    explanation:
      "「ごとし」は連体形（体言）接続の助動詞。「花の散るがごとし」のように連体形に、「雪のごとし」のように体言に付く。",
    hint: "「〜のごとし」「〜がごとし」の形で使われます。",
  },

  // --- tokushu-group (特殊接続グループ) → 後編 ---
  {
    id: "q-js-xg-001",
    topicId: "jodoshi-setsuzoku-2",
    categoryId: "tokushu-group",
    text: "助動詞「り」（完了・存続）はどの活用形に接続するか。",
    choices: [
      { text: "四段の未然形・サ変の未然形" },
      { text: "四段の已然形・サ変の未然形" },
      { text: "連用形" },
      { text: "終止形" },
    ],
    correctIndex: 1,
    explanation:
      "「り」は特殊接続の助動詞。四段活用の已然形（「咲けり」）とサ変の未然形（「せり」）に接続する。覚え方は「サ未四已（さみしい）」。",
    hint: "「サ未四已（さみしい）」で覚えましょう。",
  },
  {
    id: "q-js-xg-002",
    topicId: "jodoshi-setsuzoku-2",
    categoryId: "tokushu-group",
    text: "「咲けり」の「り」はなぜ「咲け」に接続しているか。",
    kobunSentence: "花≪咲けり≫。",
    choices: [
      { text: "「咲け」が命令形だから" },
      { text: "「咲け」が已然形で、「り」は四段の已然形に接続するから" },
      { text: "「咲け」が未然形だから" },
      { text: "「咲け」が連用形だから" },
    ],
    correctIndex: 1,
    explanation:
      "完了・存続の「り」は四段の已然形に接続する。「咲く」は四段活用で、已然形は「咲け」。よって「咲けり」となる。",
    hint: "「り」の接続は「サ未四已」です。四段動詞の場合は已然形。",
  },
  {
    id: "q-js-xg-003",
    topicId: "jodoshi-setsuzoku-2",
    categoryId: "tokushu-group",
    text: "助動詞「き」（過去）の接続について正しいものはどれか。",
    choices: [
      { text: "未然形に接続する" },
      { text: "連用形に接続するが、カ変・サ変には特殊な接続をする" },
      { text: "終止形に接続する" },
      { text: "已然形に接続する" },
    ],
    correctIndex: 1,
    explanation:
      "「き」は基本的に連用形接続だが、カ変では「来（き）し」（連用形）のほか「来（こ）し」（未然形）にも接続し、サ変では「せし」（未然形）にも接続する特殊な助動詞。",
    hint: "「き」は連用形接続が基本ですが、カ変・サ変には例外があります。",
  },

  // ============================================================
  // Topic: jodoshi-imi (助動詞の意味判別) — 20 questions
  // ============================================================

  // --- mu-meanings (「む」の意味判別) ---
  {
    id: "q-ji-mm-001",
    topicId: "jodoshi-imi",
    categoryId: "mu-meanings",
    text: "「われこそ行かむ」の「む」の意味はどれか。",
    kobunSentence: "われこそ≪行かむ≫。",
    choices: [
      { text: "推量" },
      { text: "意志" },
      { text: "勧誘" },
      { text: "婉曲" },
    ],
    correctIndex: 1,
    explanation:
      "主語が一人称（われ）の場合、「む」は意志を表す。「私こそ行こう」の意味。",
    hint: "主語が一人称のとき、「む」は何を表すか考えましょう。",
  },
  {
    id: "q-ji-mm-002",
    topicId: "jodoshi-imi",
    categoryId: "mu-meanings",
    text: "「雨降らむ」の「む」の意味はどれか。（主語は「雨」）",
    kobunSentence: "雨≪降らむ≫。",
    choices: [
      { text: "意志" },
      { text: "推量" },
      { text: "勧誘" },
      { text: "適当" },
    ],
    correctIndex: 1,
    explanation:
      "主語が三人称（雨）の場合、「む」は推量を表す。「雨が降るだろう」の意味。",
    hint: "主語が三人称（人以外・他者）のとき、「む」は推量になりやすいです。",
  },
  {
    id: "q-ji-mm-003",
    topicId: "jodoshi-imi",
    categoryId: "mu-meanings",
    text: "「ともに行かむ」の「む」の意味はどれか。",
    kobunSentence: "ともに≪行かむ≫。",
    choices: [
      { text: "推量" },
      { text: "婉曲" },
      { text: "勧誘" },
      { text: "仮定" },
    ],
    correctIndex: 2,
    explanation:
      "「ともに」（一緒に）があり、相手を誘っている文脈なので、「む」は勧誘を表す。「一緒に行こう」の意味。",
    hint: "二人称に対して「〜しよう」と誘う場合の意味です。",
  },
  {
    id: "q-ji-mm-004",
    topicId: "jodoshi-imi",
    categoryId: "mu-meanings",
    text: "「思はむ子を法師になしたらむこそ心苦しけれ」の「思はむ子」の「む」の意味はどれか。",
    kobunSentence: "≪思はむ≫子を法師になしたらむこそ心苦しけれ。",
    kobunSource: "徒然草",
    choices: [
      { text: "推量" },
      { text: "意志" },
      { text: "仮定" },
      { text: "婉曲" },
    ],
    correctIndex: 2,
    explanation:
      "「思はむ子」は「（もし）かわいいと思うような子を」の意味で、仮定を表す。「む」が連体形で「もし〜ならば」の意味になる場合は仮定。",
    hint: "「む」＋体言で「もし〜するような」となる場合を考えましょう。",
  },
  {
    id: "q-ji-mm-005",
    topicId: "jodoshi-imi",
    categoryId: "mu-meanings",
    text: "「花見む人はここに来たれ」の「む」の意味はどれか。",
    kobunSentence: "花見≪む≫人はここに来たれ。",
    choices: [
      { text: "推量" },
      { text: "意志" },
      { text: "適当" },
      { text: "婉曲" },
    ],
    correctIndex: 3,
    explanation:
      "「見む人」は「見ようとする人」→「見るような人」で、連体形で体言を修飾している。直接的な仮定ではなく、やわらかく表現する婉曲の用法。",
    hint: "連体形で体言を修飾し、「〜するような」と穏やかに表す用法です。",
  },

  // --- beshi-meanings (「べし」の意味判別) ---
  {
    id: "q-ji-bm-001",
    topicId: "jodoshi-imi",
    categoryId: "beshi-meanings",
    text: "「この道行くべし」の「べし」の意味はどれか。",
    kobunSentence: "この道≪行くべし≫。",
    choices: [
      { text: "推量" },
      { text: "当然" },
      { text: "命令" },
      { text: "可能" },
    ],
    correctIndex: 2,
    explanation:
      "聞き手に対して「この道を行け」と指示しているので、命令の意味。命令の「べし」は「〜せよ」と訳す。",
    hint: "相手に動作を指示する文脈で使われる「べし」の意味です。",
  },
  {
    id: "q-ji-bm-002",
    topicId: "jodoshi-imi",
    categoryId: "beshi-meanings",
    text: "「人は誠あるべし」の「べし」の意味はどれか。",
    kobunSentence: "人は誠≪あるべし≫。",
    choices: [
      { text: "推量" },
      { text: "意志" },
      { text: "当然" },
      { text: "可能" },
    ],
    correctIndex: 2,
    explanation:
      "「人は誠実であるべきだ」の意味で、当然・義務を表す。「〜するのが当然だ」「〜すべきだ」と訳す。",
    hint: "道理として「〜すべきだ」という意味を表す用法です。",
  },
  {
    id: "q-ji-bm-003",
    topicId: "jodoshi-imi",
    categoryId: "beshi-meanings",
    text: "「明日は雨降るべし」の「べし」の意味はどれか。",
    kobunSentence: "明日は雨≪降るべし≫。",
    choices: [
      { text: "推量" },
      { text: "当然" },
      { text: "意志" },
      { text: "適当" },
    ],
    correctIndex: 0,
    explanation:
      "「明日は雨が降るだろう」の意味で、推量を表す。根拠に基づく確信度の高い推量。",
    hint: "「〜だろう」「〜にちがいない」と訳す場合の意味です。",
  },
  {
    id: "q-ji-bm-004",
    topicId: "jodoshi-imi",
    categoryId: "beshi-meanings",
    text: "「われ行くべし」の「べし」の意味はどれか。（主語は一人称）",
    kobunSentence: "われ≪行くべし≫。",
    choices: [
      { text: "推量" },
      { text: "可能" },
      { text: "意志" },
      { text: "適当" },
    ],
    correctIndex: 2,
    explanation:
      "主語が一人称で「私は行くつもりだ」の意味。「べし」が一人称主語の場合は意志になりやすい。",
    hint: "「む」と同様、一人称主語の場合の「べし」の意味を考えましょう。",
  },
  {
    id: "q-ji-bm-005",
    topicId: "jodoshi-imi",
    categoryId: "beshi-meanings",
    text: "「この川渡るべからず」の「べから」の意味はどれか。",
    kobunSentence: "この川≪渡るべから≫ず。",
    choices: [
      { text: "推量" },
      { text: "当然" },
      { text: "可能" },
      { text: "命令" },
    ],
    correctIndex: 2,
    explanation:
      "「べからず」は「べし」＋打消「ず」で不可能を表す。「この川を渡ることはできない」の意味。「べし」＋打消は可能の打消になりやすい。",
    hint: "「べし」＋打消の組み合わせは不可能を表すことが多いです。",
  },

  // --- nari-meanings (「なり」の意味判別) ---
  {
    id: "q-ji-nm-001",
    topicId: "jodoshi-imi",
    categoryId: "nari-meanings",
    text: "「これは花なり」の「なり」の意味はどれか。",
    kobunSentence: "これは花≪なり≫。",
    choices: [
      { text: "伝聞" },
      { text: "推定" },
      { text: "断定" },
      { text: "存在" },
    ],
    correctIndex: 2,
    explanation:
      "体言「花」に直接接続しているので、断定の「なり」。「これは花である」の意味。断定の「なり」は体言・連体形に接続する。",
    hint: "体言に接続する「なり」は断定・伝聞のどちらでしょうか。",
  },
  {
    id: "q-ji-nm-002",
    topicId: "jodoshi-imi",
    categoryId: "nari-meanings",
    text: "「笛吹くなり」の「なり」の意味はどれか。",
    kobunSentence: "笛≪吹くなり≫。",
    choices: [
      { text: "断定" },
      { text: "伝聞推定" },
      { text: "存在" },
      { text: "様態" },
    ],
    correctIndex: 1,
    explanation:
      "終止形「吹く」に接続しているので、伝聞推定の「なり」。「笛を吹いているようだ／吹いているそうだ」の意味。",
    hint: "終止形に接続する「なり」は何を表しますか。",
  },
  {
    id: "q-ji-nm-003",
    topicId: "jodoshi-imi",
    categoryId: "nari-meanings",
    text: "「男もすなる日記」の「なる」の意味はどれか。",
    kobunSentence: "男もす≪なる≫日記。",
    kobunSource: "土佐日記",
    choices: [
      { text: "断定" },
      { text: "伝聞推定" },
      { text: "存在" },
      { text: "形容動詞" },
    ],
    correctIndex: 1,
    explanation:
      "「す」はサ変動詞の終止形。終止形に接続する「なり」は伝聞推定。「男もするという日記」の意味。",
    hint: "「す」の活用形を考え、それに接続する「なり」を判断しましょう。",
  },
  {
    id: "q-ji-nm-004",
    topicId: "jodoshi-imi",
    categoryId: "nari-meanings",
    text: "「京には見えぬ鳥なれば」の「なれ」はどの「なり」の活用形か。",
    kobunSentence: "京には見えぬ鳥≪なれ≫ば。",
    kobunSource: "伊勢物語",
    choices: [
      { text: "伝聞推定「なり」の已然形" },
      { text: "断定「なり」の已然形" },
      { text: "伝聞推定「なり」の命令形" },
      { text: "断定「なり」の連用形" },
    ],
    correctIndex: 1,
    explanation:
      "「鳥」（体言）に接続しているので断定の「なり」。已然形「なれ」＋「ば」で確定条件を表す。「京では見かけない鳥なので」の意味。",
    hint: "直前の語の品詞を確認し、接続から判断しましょう。",
  },
  {
    id: "q-ji-nm-005",
    topicId: "jodoshi-imi",
    categoryId: "nari-meanings",
    text: "「雨降るなり」の「なり」は断定と伝聞推定のどちらにもなりうる。最も確実な判別ポイントはどれか。",
    kobunSentence: "雨≪降るなり≫。",
    choices: [
      { text: "主語の人称" },
      { text: "「降る」が終止形か連体形か" },
      { text: "「なり」の後ろの語" },
      { text: "文末かどうか" },
    ],
    correctIndex: 1,
    explanation:
      "四段動詞「降る」は終止形＝連体形で同形「降る」。終止形なら伝聞推定、連体形なら断定。四段動詞の場合は形からは判別できないため、文脈（聴覚情報の有無など）で判断する必要がある。",
    hint: "終止形接続＝伝聞推定、連体形接続＝断定。四段動詞は同形のため文脈判断。",
  },

  // --- other-meanings (その他の助動詞の意味) ---
  {
    id: "q-ji-om-001",
    topicId: "jodoshi-imi",
    categoryId: "other-meanings",
    text: "「世の中にたへて桜のなかりせば春の心はのどけからまし」の「まし」の意味はどれか。",
    kobunSentence: "世の中にたへて桜のなかりせば春の心はのどけから≪まし≫。",
    kobunSource: "古今和歌集（在原業平）",
    choices: [
      { text: "推量" },
      { text: "意志" },
      { text: "反実仮想" },
      { text: "適当" },
    ],
    correctIndex: 2,
    explanation:
      "「〜せば…まし」は反実仮想の構文。「もし桜がなかったならば、春の心はのどかであろうに（実際にはある）」。",
    hint: "「せば…まし」は定番の構文です。",
  },
  {
    id: "q-ji-om-002",
    topicId: "jodoshi-imi",
    categoryId: "other-meanings",
    text: "「花の色は移りにけりないたづらに」の「けり」の意味はどれか。",
    kobunSentence: "花の色は移りに≪けり≫ないたづらに。",
    kobunSource: "古今和歌集（小野小町）",
    choices: [
      { text: "過去" },
      { text: "詠嘆" },
      { text: "伝聞" },
      { text: "推量" },
    ],
    correctIndex: 1,
    explanation:
      "和歌中の「けり」は詠嘆の意味になることが多い。「色あせてしまったのだなあ」という感慨を表す。",
    hint: "和歌の中の「けり」は特別な意味になることがあります。",
  },
  {
    id: "q-ji-om-003",
    topicId: "jodoshi-imi",
    categoryId: "other-meanings",
    text: "「今ごろ都にて月を見るらむ」の「らむ」の意味はどれか。",
    kobunSentence: "今ごろ都にて月を見る≪らむ≫。",
    choices: [
      { text: "現在推量" },
      { text: "原因推量" },
      { text: "過去推量" },
      { text: "伝聞" },
    ],
    correctIndex: 0,
    explanation:
      "「今ごろ」という現在の時を示す語があり、目の前にいない人について推量しているので、現在推量。「今ごろ都で月を見ているだろう」の意味。",
    hint: "「今ごろ」「今」などの語があれば現在推量です。",
  },
  {
    id: "q-ji-om-004",
    topicId: "jodoshi-imi",
    categoryId: "other-meanings",
    text: "「花の散りけむ後に来たれり」の「けむ」の意味はどれか。",
    kobunSentence: "花の散り≪けむ≫後に来たれり。",
    choices: [
      { text: "現在推量" },
      { text: "原因推量" },
      { text: "過去推量" },
      { text: "反実仮想" },
    ],
    correctIndex: 2,
    explanation:
      "「けむ」（けん）は過去推量の助動詞。「花が散っただろう後に来た」の意味。過去の事柄についての推量を表す。",
    hint: "「けむ」は「き」（過去）＋「む」（推量）が縮まったものです。",
  },
  {
    id: "q-ji-om-005",
    topicId: "jodoshi-imi",
    categoryId: "other-meanings",
    text: "「春過ぎて夏来たるらし白妙の衣干したり天の香具山」の「らし」の意味はどれか。",
    kobunSentence: "春過ぎて夏来たる≪らし≫白妙の衣干したり天の香具山。",
    kobunSource: "万葉集（持統天皇）",
    choices: [
      { text: "伝聞" },
      { text: "推定（根拠あり）" },
      { text: "断定" },
      { text: "反実仮想" },
    ],
    correctIndex: 1,
    explanation:
      "「らし」は根拠のある推定を表す助動詞。白い衣が干してあるという根拠に基づき「夏が来たらしい」と推定している。",
    hint: "目に見える根拠から判断する推定の助動詞です。",
  },

  // ============================================================
  // Topic: shikibetsu (識別) — 25 questions
  // ============================================================

  // --- ni-id (「に」の識別) — 8 questions ---
  {
    id: "q-sk-ni-001",
    topicId: "shikibetsu",
    categoryId: "ni-id",
    text: "「死にけり」の「に」は何か。",
    kobunSentence: "≪死に≫けり。",
    choices: [
      { text: "完了「ぬ」の連用形" },
      { text: "ナ変動詞「死ぬ」の連用形語尾" },
      { text: "断定「なり」の連用形" },
      { text: "格助詞「に」" },
    ],
    correctIndex: 1,
    explanation:
      "「死ぬ」はナ変動詞。連用形は「死に」で、「に」はナ変の活用語尾の一部。「死にけり」＝ナ変連用形＋「けり」。「咲きにけり」の「に」（完了「ぬ」連用形）とは区別が必要。",
    hint: "「死ぬ」「往ぬ」はナ行変格活用動詞です。「に」は語尾の一部。",
  },
  {
    id: "q-sk-ni-002",
    topicId: "shikibetsu",
    categoryId: "ni-id",
    text: "「咲きにけり」の「に」は何か。",
    kobunSentence: "咲き≪に≫けり。",
    choices: [
      { text: "ナ変動詞の連用形語尾" },
      { text: "格助詞「に」" },
      { text: "完了「ぬ」の連用形" },
      { text: "断定「なり」の連用形" },
    ],
    correctIndex: 2,
    explanation:
      "「咲く」は四段動詞で、ナ変ではない。「咲き」（連用形）＋「に」＋「けり」の「に」は完了の助動詞「ぬ」の連用形。「すっかり咲いてしまった」の意味。",
    hint: "「咲く」はナ変動詞ではありません。四段動詞の連用形の後の「に」は何でしょうか。",
  },
  {
    id: "q-sk-ni-003",
    topicId: "shikibetsu",
    categoryId: "ni-id",
    text: "「都にて月を見る」の「に」は何か。",
    kobunSentence: "都≪に≫て月を見る。",
    choices: [
      { text: "完了「ぬ」の連用形" },
      { text: "断定「なり」の連用形" },
      { text: "格助詞「に」" },
      { text: "接続助詞「に」" },
    ],
    correctIndex: 2,
    explanation:
      "「都に」の「に」は場所を表す格助詞。「都で」の意味。体言「都」の後に付いて場所を示す。「にて」全体で「〜で」の意味。",
    hint: "「にて」は場所を示す表現です。「に」の後ろに何が来ているか確認しましょう。",
  },
  {
    id: "q-sk-ni-004",
    topicId: "shikibetsu",
    categoryId: "ni-id",
    text: "「男にやあらむ」の「に」は何か。",
    kobunSentence: "男≪に≫やあらむ。",
    choices: [
      { text: "格助詞「に」" },
      { text: "完了「ぬ」の連用形" },
      { text: "断定「なり」の連用形" },
      { text: "接続助詞「に」" },
    ],
    correctIndex: 2,
    explanation:
      "「にやあらむ」は断定の「なり」の連用形「に」＋係助詞「や」＋「あらむ」の形。「男であろうか」の意味。「に＋やあり」「に＋こそあれ」は断定「なり」の連用形の定番パターン。",
    hint: "「にや（あり）」「にこそ（あれ）」は断定「なり」連用形の典型的な形です。",
  },
  {
    id: "q-sk-ni-005",
    topicId: "shikibetsu",
    categoryId: "ni-id",
    text: "「寝たるに門を叩く音す」の「に」は何か。",
    kobunSentence: "寝たる≪に≫門を叩く音す。",
    choices: [
      { text: "格助詞「に」" },
      { text: "断定「なり」の連用形" },
      { text: "接続助詞「に」" },
      { text: "完了「ぬ」の連用形" },
    ],
    correctIndex: 2,
    explanation:
      "連体形「寝たる」の後に付く「に」は接続助詞。「寝ていたところ、門を叩く音がした」の意味。接続助詞「に」は連体形に接続し、「〜したところ」「〜すると」の意味を表す。",
    hint: "活用語の連体形に接続する「に」は接続助詞の可能性があります。",
  },
  {
    id: "q-sk-ni-006",
    topicId: "shikibetsu",
    categoryId: "ni-id",
    text: "「あはれに思ふ」の「に」は何か。",
    kobunSentence: "≪あはれに≫思ふ。",
    choices: [
      { text: "格助詞「に」" },
      { text: "断定「なり」の連用形" },
      { text: "形容動詞の連用形活用語尾" },
      { text: "完了「ぬ」の連用形" },
    ],
    correctIndex: 2,
    explanation:
      "「あはれに」は形容動詞「あはれなり」の連用形。「に」は形容動詞のナリ活用の連用形語尾。「しみじみと思う」の意味。",
    hint: "「あはれなり」「静かなり」のような語の活用を考えましょう。",
  },
  {
    id: "q-sk-ni-007",
    topicId: "shikibetsu",
    categoryId: "ni-id",
    text: "「げにさることなり」の「に」は何か。",
    kobunSentence: "≪げに≫さることなり。",
    choices: [
      { text: "格助詞「に」" },
      { text: "断定「なり」の連用形" },
      { text: "副詞「げに」の一部" },
      { text: "接続助詞「に」" },
    ],
    correctIndex: 2,
    explanation:
      "「げに」は「実に」「なるほど」を意味する副詞。「に」は副詞の一部であり、助詞・助動詞ではない。",
    hint: "「げに」「つひに」などの「に」は独立した助詞ではありません。",
  },
  {
    id: "q-sk-ni-008",
    topicId: "shikibetsu",
    categoryId: "ni-id",
    text: "「春日にこそあれ」の「に」は何か。",
    kobunSentence: "春日≪に≫こそあれ。",
    choices: [
      { text: "格助詞「に」" },
      { text: "断定「なり」の連用形" },
      { text: "完了「ぬ」の連用形" },
      { text: "形容動詞語尾" },
    ],
    correctIndex: 1,
    explanation:
      "「にこそあれ」は断定の「なり」の連用形「に」＋係助詞「こそ」＋「あれ」の形。「春日であるよ」の意味。「にこそ（あれ）」は断定「なり」連用形の典型的パターン。",
    hint: "「にこそあれ」は「にやあらむ」と同じ断定の「なり」のパターンです。",
  },

  // --- nu-id (「ぬ」の識別) — 4 questions ---
  {
    id: "q-sk-nu-001",
    topicId: "shikibetsu",
    categoryId: "nu-id",
    text: "「花咲かぬ野辺」の「ぬ」は何か。",
    kobunSentence: "花咲か≪ぬ≫野辺。",
    choices: [
      { text: "完了「ぬ」の終止形" },
      { text: "打消「ず」の連体形" },
      { text: "ナ変動詞の終止形" },
      { text: "完了「ぬ」の連体形" },
    ],
    correctIndex: 1,
    explanation:
      "「咲か」は四段動詞「咲く」の未然形。未然形に接続し、後ろに体言「野辺」があるので、打消「ず」の連体形「ぬ」。「花が咲かない野辺」の意味。",
    hint: "直前の活用形（未然形 or 連用形）と後ろの語を確認しましょう。",
  },
  {
    id: "q-sk-nu-002",
    topicId: "shikibetsu",
    categoryId: "nu-id",
    text: "「花散りぬ」の「ぬ」は何か。",
    kobunSentence: "花散り≪ぬ≫。",
    choices: [
      { text: "打消「ず」の連体形" },
      { text: "完了「ぬ」の終止形" },
      { text: "ナ変動詞の終止形" },
      { text: "打消「ず」の終止形" },
    ],
    correctIndex: 1,
    explanation:
      "「散り」は四段動詞「散る」の連用形。連用形に接続しているので、完了の「ぬ」。文末なので終止形。「花が散ってしまった」の意味。",
    hint: "直前が連用形か未然形かで判断できます。",
  },
  {
    id: "q-sk-nu-003",
    topicId: "shikibetsu",
    categoryId: "nu-id",
    text: "「往ぬ」の「ぬ」は何か。",
    kobunSentence: "≪往ぬ≫。",
    choices: [
      { text: "完了「ぬ」の終止形" },
      { text: "打消「ず」の連体形" },
      { text: "ナ変動詞「往ぬ」の終止形語尾" },
      { text: "完了「ぬ」の連体形" },
    ],
    correctIndex: 2,
    explanation:
      "「往ぬ」はナ行変格活用動詞。「ぬ」は活用語尾の一部で、助動詞ではない。「往（い）ぬ」＝「去る」の意味。",
    hint: "「往ぬ」「死ぬ」はナ変動詞です。",
  },
  {
    id: "q-sk-nu-004",
    topicId: "shikibetsu",
    categoryId: "nu-id",
    text: "「知らぬ人」の「ぬ」は何か。",
    kobunSentence: "≪知らぬ≫人。",
    choices: [
      { text: "完了「ぬ」の連体形" },
      { text: "ナ変動詞の連体形" },
      { text: "打消「ず」の連体形" },
      { text: "完了「ぬ」の終止形" },
    ],
    correctIndex: 2,
    explanation:
      "「知ら」は四段動詞「知る」の未然形。未然形に接続し、体言「人」を修飾しているので、打消「ず」の連体形「ぬ」。「知らない人」の意味。",
    hint: "「知ら」は未然形です。未然形に接続する「ぬ」は何でしょうか。",
  },

  // --- namu-id (「なむ」の識別) — 4 questions ---
  {
    id: "q-sk-nm-001",
    topicId: "shikibetsu",
    categoryId: "namu-id",
    text: "「花咲かなむ」の「なむ」は何か。",
    kobunSentence: "花咲か≪なむ≫。",
    choices: [
      { text: "係助詞「なむ」" },
      { text: "終助詞「なむ」（願望）" },
      { text: "強意「ぬ」＋推量「む」" },
      { text: "ナ変未然形＋推量「む」" },
    ],
    correctIndex: 1,
    explanation:
      "未然形「咲か」に接続し、文末で願望を表すので、終助詞「なむ」。「花が咲いてほしい」の意味。終助詞「なむ」は未然形に接続して願望を表す。",
    hint: "未然形＋「なむ」で文末に来る場合、願望を表す終助詞の可能性が高いです。",
  },
  {
    id: "q-sk-nm-002",
    topicId: "shikibetsu",
    categoryId: "namu-id",
    text: "「花なむ咲きたる」の「なむ」は何か。",
    kobunSentence: "花≪なむ≫咲きたる。",
    choices: [
      { text: "終助詞「なむ」（願望）" },
      { text: "係助詞「なむ」" },
      { text: "強意「ぬ」＋推量「む」" },
      { text: "ナ変未然形＋推量「む」" },
    ],
    correctIndex: 1,
    explanation:
      "体言「花」の後に付き、文末が連体形「咲きたる」で結んでいるので、係助詞「なむ」。係り結びの法則で文末が連体形になる。",
    hint: "体言の後に付き、文末が連体形になっていれば係助詞です。",
  },
  {
    id: "q-sk-nm-003",
    topicId: "shikibetsu",
    categoryId: "namu-id",
    text: "「散りなむ後に来たれり」の「なむ」は何か。",
    kobunSentence: "散り≪なむ≫後に来たれり。",
    choices: [
      { text: "係助詞「なむ」" },
      { text: "終助詞「なむ」（願望）" },
      { text: "強意「ぬ」未然形＋推量「む」" },
      { text: "ナ変未然形＋推量「む」" },
    ],
    correctIndex: 2,
    explanation:
      "「散り」（連用形）＋「な」（完了「ぬ」の未然形）＋「む」（推量）。連用形に接続しているので完了「ぬ」の未然形「な」＋推量「む」で「きっと散ってしまうだろう」。",
    hint: "連用形の後の「なむ」は「ぬ」の未然形＋「む」の可能性があります。",
  },
  {
    id: "q-sk-nm-004",
    topicId: "shikibetsu",
    categoryId: "namu-id",
    text: "「死なむ命」の「なむ」は何か。",
    kobunSentence: "死≪なむ≫命。",
    choices: [
      { text: "係助詞「なむ」" },
      { text: "終助詞「なむ」（願望）" },
      { text: "強意「ぬ」＋推量「む」" },
      { text: "ナ変動詞「死ぬ」未然形「死な」＋推量「む」" },
    ],
    correctIndex: 3,
    explanation:
      "「死ぬ」はナ変動詞。未然形「死な」＋推量「む」で「死なむ」。「死ぬであろう命」の意味。ナ変動詞の後の「なむ」はこの分解になる。",
    hint: "「死ぬ」の活用の種類を確認しましょう。",
  },

  // --- ru-re-id (「る」「れ」の識別) — 4 questions ---
  {
    id: "q-sk-rr-001",
    topicId: "shikibetsu",
    categoryId: "ru-re-id",
    text: "「花を見れば、昔のこと思ひ出でらる」の「らる」の意味はどれか。",
    kobunSentence: "花を見れば、昔のこと思ひ出で≪らる≫。",
    choices: [
      { text: "受身" },
      { text: "尊敬" },
      { text: "自発" },
      { text: "可能" },
    ],
    correctIndex: 2,
    explanation:
      "「思ひ出でらる」は「自然と思い出される」の意味で、自発。心情・感覚を表す動詞（思ふ・偲ぶ・泣く等）に付く「る」「らる」は自発になりやすい。",
    hint: "「思ふ」「偲ぶ」など心の動きを表す動詞に付く場合は何の意味でしょうか。",
  },
  {
    id: "q-sk-rr-002",
    topicId: "shikibetsu",
    categoryId: "ru-re-id",
    text: "「帝、歌を詠まれけり」の「れ」の意味はどれか。",
    kobunSentence: "帝、歌を詠ま≪れ≫けり。",
    choices: [
      { text: "受身" },
      { text: "自発" },
      { text: "可能" },
      { text: "尊敬" },
    ],
    correctIndex: 3,
    explanation:
      "主語が「帝」（天皇）という高貴な人物なので、「る」は尊敬を表す。「帝が歌をお詠みになった」の意味。身分の高い人が主語の場合は尊敬。",
    hint: "主語の身分に注目しましょう。",
  },
  {
    id: "q-sk-rr-003",
    topicId: "shikibetsu",
    categoryId: "ru-re-id",
    text: "「人に笑はれて恥づかし」の「れ」の意味はどれか。",
    kobunSentence: "人に笑は≪れ≫て恥づかし。",
    choices: [
      { text: "尊敬" },
      { text: "可能" },
      { text: "受身" },
      { text: "自発" },
    ],
    correctIndex: 2,
    explanation:
      "「人に〜れ」の形で、「人に笑われて恥ずかしい」の意味。「〜に…る（らる）」は受身の典型的な形。",
    hint: "「〜に…る」の形は何を表す定番パターンでしょうか。",
  },
  {
    id: "q-sk-rr-004",
    topicId: "shikibetsu",
    categoryId: "ru-re-id",
    text: "「夜深き鶏の声は、あはれにこそ聞こゆれ」の「聞こゆれ」について、「る」「らる」は含まれているか。",
    kobunSentence: "夜深き鶏の声は、あはれにこそ≪聞こゆれ≫。",
    kobunSource: "枕草子",
    choices: [
      { text: "「る」（受身）が含まれている" },
      { text: "「る」（自発）が含まれている" },
      { text: "「聞こゆ」は下二段動詞で「る」「らる」は含まれていない" },
      { text: "「る」（尊敬）が含まれている" },
    ],
    correctIndex: 2,
    explanation:
      "「聞こゆ」自体が「聞こえる」を意味する下二段動詞（ヤ行）。「聞こゆれ」は已然形で、「こそ」の係り結び。「る」「らる」は含まれていない。",
    hint: "「聞こゆ」の品詞を確認しましょう。動詞自体が「聞こえる」の意味を持っていませんか。",
  },

  // --- shi-id (「し」の識別) — 3 questions ---
  {
    id: "q-sk-si-001",
    topicId: "shikibetsu",
    categoryId: "shi-id",
    text: "「昔見し人」の「し」は何か。",
    kobunSentence: "昔見≪し≫人。",
    choices: [
      { text: "副助詞「し」（強調）" },
      { text: "過去「き」の連体形" },
      { text: "形容詞シク活用の語尾" },
      { text: "サ変動詞「す」の連用形" },
    ],
    correctIndex: 1,
    explanation:
      "「見」（上一段動詞の連用形）＋「し」＋体言「人」。体言を修飾しているので連体形。過去の助動詞「き」の連体形は「し」。「昔見た人」の意味。",
    hint: "体言の前に来る「し」は過去「き」の連体形の可能性があります。",
  },
  {
    id: "q-sk-si-002",
    topicId: "shikibetsu",
    categoryId: "shi-id",
    text: "「風のみし吹く」の「し」は何か。",
    kobunSentence: "風のみ≪し≫吹く。",
    choices: [
      { text: "過去「き」の連体形" },
      { text: "副助詞「し」（強調）" },
      { text: "サ変動詞「す」の連用形" },
      { text: "形容詞語尾" },
    ],
    correctIndex: 1,
    explanation:
      "「のみし」の「し」は副助詞で、強調を表す。「風ばかりが吹く」の意味。副助詞「し」は助詞の後に付いて強調する。",
    hint: "助詞「のみ」の後の「し」は何でしょうか。",
  },
  {
    id: "q-sk-si-003",
    topicId: "shikibetsu",
    categoryId: "shi-id",
    text: "「うつくしきもの」の「し」は何か。",
    kobunSentence: "うつく≪し≫きもの。",
    kobunSource: "枕草子",
    choices: [
      { text: "過去「き」の連体形" },
      { text: "副助詞「し」" },
      { text: "形容詞シク活用の語幹の一部" },
      { text: "サ変動詞の連用形" },
    ],
    correctIndex: 2,
    explanation:
      "「うつくし」はシク活用の形容詞。「うつくし」の「し」は語幹末尾の一部。連体形は「うつくしき」。助動詞や助詞ではない。",
    hint: "「うつくし」という形容詞の活用の種類を考えましょう。",
  },

  // --- nari-id (「なり」の識別) — 2 questions ---
  {
    id: "q-sk-nr-001",
    topicId: "shikibetsu",
    categoryId: "nari-id",
    text: "「鳴る神のすこし遠くなりたるに」の「なり」は何か。",
    kobunSentence: "鳴る神のすこし遠く≪なり≫たるに。",
    kobunSource: "枕草子",
    choices: [
      { text: "断定「なり」の終止形" },
      { text: "伝聞推定「なり」の終止形" },
      { text: "動詞「なる」（成る）の連用形" },
      { text: "形容動詞の活用語尾" },
    ],
    correctIndex: 2,
    explanation:
      "「遠くなり」は形容詞「遠し」の連用形「遠く」＋動詞「なる」（四段）の連用形「なり」。「遠くなった」の意味で、助動詞ではなく動詞。",
    hint: "「〜くなる」の「なる」は動詞です。助動詞ではありません。",
  },
  {
    id: "q-sk-nr-002",
    topicId: "shikibetsu",
    categoryId: "nari-id",
    text: "「その沢にかきつばたいとおもしろく咲きたり」の後文「在五中将のなりけるなり」の最後の「なり」は何か。",
    kobunSentence: "在五中将の≪なりけるなり≫。",
    choices: [
      { text: "断定「なり」" },
      { text: "伝聞推定「なり」" },
      { text: "動詞「なる」" },
      { text: "形容動詞語尾" },
    ],
    correctIndex: 0,
    explanation:
      "「なりける」の「ける」は過去「けり」のラ変型活用の連体形。ラ変型活用語の連体形（〜る）に接続する「なり」は断定。「在五中将であったのだ」の意味。ラ変型では終止形「けり」＋なり＝伝聞推定、連体形「ける」＋なり＝断定と明確に区別できる。",
    hint: "「けり」はラ変型活用。終止形「けり」（〜り）接続なら伝聞推定、連体形「ける」（〜る）接続なら断定。",
  },
  {
    id: "q-sk-nr-003",
    topicId: "shikibetsu",
    categoryId: "nari-id",
    text: "「静かなる海」の「なる」は何か。",
    kobunSentence: "静か≪なる≫海。",
    choices: [
      { text: "伝聞推定「なり」の連体形" },
      { text: "断定「なり」の連体形" },
      { text: "動詞「なる」の連体形" },
      { text: "形容動詞ナリ活用の連体形活用語尾" },
    ],
    correctIndex: 3,
    explanation:
      "「静かなり」は形容動詞（ナリ活用）。「静かなる」は連体形で、体言「海」を修飾している。断定の「なり」ではなく、形容動詞の活用語尾。",
    hint: "「静かなり」は一語の形容動詞です。",
  },

  // ============================================================
  // Topic: text-grammar (テキスト内文法) — 12 questions
  // ============================================================

  // --- text-conjugation (活用の特定) ---
  {
    id: "q-tg-tc-001",
    topicId: "text-grammar",
    categoryId: "text-conjugation",
    text: "次の文中の「なり」の活用の種類と活用形を答えよ。",
    kobunSentence: "やうやう白く≪なり≫ゆく山ぎは、すこしあかりて",
    kobunSource: "枕草子",
    choices: [
      { text: "ラ行四段活用・連用形" },
      { text: "ナリ活用形容動詞・連用形" },
      { text: "ラ行変格活用・連用形" },
      { text: "ラ行下二段活用・連用形" },
    ],
    correctIndex: 0,
    explanation:
      "「なり」は動詞「なる」（成る）の連用形。ラ行四段活用で、下に「ゆく」が続くため連用形。「白くなりゆく」で「だんだん白くなっていく」の意味。形容動詞のナリ活用とは別語。",
    hint: "「白く＋なる」という構造に注目。「なる」は何かに変化する意味の動詞。",
  },
  {
    id: "q-tg-tc-002",
    topicId: "text-grammar",
    categoryId: "text-conjugation",
    text: "次の文中の「つれづれなる」の「なる」の品詞と活用形を答えよ。",
    kobunSentence: "≪つれづれなる≫ままに、日暮らし硯にむかひて",
    kobunSource: "徒然草",
    choices: [
      { text: "ナリ活用形容動詞「つれづれなり」の連体形語尾" },
      { text: "ラ行四段活用動詞「なる」の連体形" },
      { text: "断定の助動詞「なり」の連体形" },
      { text: "伝聞推定の助動詞「なり」の連体形" },
    ],
    correctIndex: 0,
    explanation:
      "「つれづれなり」はナリ活用の形容動詞で「所在なく退屈だ」の意味。「なる」はその連体形で、下に体言「まま」が続くため連体形。",
    hint: "「つれづれなり」で一語の形容動詞。下の「まま」は体言。",
  },
  {
    id: "q-tg-tc-003",
    topicId: "text-grammar",
    categoryId: "text-conjugation",
    text: "次の文中の「惑ふ」の活用の種類を答えよ。",
    kobunSentence: "行きたき所にて思ひ≪惑ふ≫",
    kobunSource: "土佐日記",
    choices: [
      { text: "ハ行四段活用" },
      { text: "ハ行下二段活用" },
      { text: "ハ行上二段活用" },
      { text: "ワ行下二段活用" },
    ],
    correctIndex: 0,
    explanation:
      "「惑ふ」はハ行四段活用の動詞（惑は・惑ひ・惑ふ・惑ふ・惑へ・惑へ）。「思ひ惑ふ」で「思い悩む」の意味。文末にあるため終止形。",
    hint: "「惑ふ」の活用を「は・ひ・ふ・ふ・へ・へ」と考えてみよう。",
  },
  {
    id: "q-tg-tc-004",
    topicId: "text-grammar",
    categoryId: "text-conjugation",
    text: "次の文中の「落ち」の活用の種類と活用形を答えよ。",
    kobunSentence: "木の葉の≪落ち≫かかるに",
    kobunSource: "宇治拾遺物語",
    choices: [
      { text: "タ行上二段活用・連用形" },
      { text: "タ行四段活用・連用形" },
      { text: "タ行下二段活用・連用形" },
      { text: "タ行上一段活用・連用形" },
    ],
    correctIndex: 0,
    explanation:
      "「落つ」はタ行上二段活用の動詞（落ち・落ち・落つ・落つる・落つれ・落ちよ）。下に「かかる」が続く複合動詞の前項として連用形「落ち」。",
    hint: "「落つ」の未然形・連用形はイ段。終止形はウ段。これは上二段活用。",
  },

  // --- text-auxiliary (助動詞の特定) ---
  {
    id: "q-tg-ta-001",
    topicId: "text-grammar",
    categoryId: "text-auxiliary",
    text: "次の文中の「ぬべし」の「ぬ」の文法的意味を答えよ。",
    kobunSentence: "散り≪ぬべき≫花のなごりをしさに",
    choices: [
      { text: "完了（〜てしまった）" },
      { text: "強意・確述（きっと〜）" },
      { text: "打消（〜ない）" },
      { text: "断定（〜である）" },
    ],
    correctIndex: 1,
    explanation:
      "「ぬべし」は確述用法で、強意の「ぬ」＋推量の「べし」の組み合わせ。「きっと散ってしまうであろう花」の意味。完了「ぬ」の直後に推量系「べし」が来ると強意に変化する。",
    hint: "「ぬ＋べし」「つ＋べし」のパターンは確述用法（強意＋推量）の定型。",
  },
  {
    id: "q-tg-ta-002",
    topicId: "text-grammar",
    categoryId: "text-auxiliary",
    text: "「書きつべし」を分解したとき、「つ」の文法的意味を答えよ。",
    kobunSentence: "この歌、≪書きつべし≫と覚えて",
    choices: [
      { text: "完了（〜てしまった）" },
      { text: "強意・確述（きっと〜）" },
      { text: "過去（〜した）" },
      { text: "存続（〜ている）" },
    ],
    correctIndex: 1,
    explanation:
      "「書きつべし」は「書く」＋強意「つ」＋推量「べし」。「つべし」は「ぬべし」と同様の確述用法。「きっと書くことができるだろう」の意味。",
    hint: "「つ＋べし」は「ぬ＋べし」と同じ確述用法のパターン。",
  },
  {
    id: "q-tg-ta-003",
    topicId: "text-grammar",
    categoryId: "text-auxiliary",
    text: "「おどろかさむずらむ」を右から分解したとき、正しい分析はどれか。",
    kobunSentence: "この児、さだめて≪おどろかさむずらむ≫と待ちゐたるに",
    kobunSource: "宇治拾遺物語",
    choices: [
      { text: "おどろかす＋む（意志）＋ず（打消）＋らむ（現在推量）" },
      { text: "おどろかす＋むず（推量）＋らむ（現在推量）" },
      { text: "おどろかす＋む（推量）＋ず（打消）＋らむ（原因推量）" },
      { text: "おどろく＋さむ＋ず＋らむ" },
    ],
    correctIndex: 1,
    explanation:
      "右から分解：「らむ」は現在推量（終止形接続）、「むず」は「む」の強調形で推量・意志を表す一語の助動詞（未然形接続）。「おどろかす」の未然形に接続。「む＋ず」ではなく「むず」で一語。",
    hint: "「むず」（「むとす」の縮約）は一語の助動詞。打消「ず」ではない。",
  },
  {
    id: "q-tg-ta-004",
    topicId: "text-grammar",
    categoryId: "text-auxiliary",
    text: "「咲きたらむ」を分解したとき、各助動詞の意味を正しく説明したものはどれか。",
    kobunSentence: "春になりて≪咲きたらむ≫花をこそ見め",
    choices: [
      { text: "咲く＋完了「たり」連用形＋婉曲「む」連体形" },
      { text: "咲く＋存続「たり」未然形＋推量「む」連体形" },
      { text: "咲く＋過去「た」＋推量「らむ」" },
      { text: "咲く＋願望「たり」未然形＋意志「む」終止形" },
    ],
    correctIndex: 1,
    explanation:
      "「咲きたらむ」＝「咲く」連用形＋存続「たり」未然形「たら」＋推量「む」連体形。「たり」は「咲いている」存続の意味。「む」は下に「花」があるので連体形。「咲いているであろう花を」。",
    hint: "「たり」の未然形は「たら」。「む」が連体形になるのは下に体言があるから。",
  },

  // --- text-identification (識別の実践) ---
  {
    id: "q-tg-ti-001",
    topicId: "text-grammar",
    categoryId: "text-identification",
    text: "次の文中の「中に」の「に」の文法的意味として正しいものはどれか。",
    kobunSentence: "女御更衣あまた候ひ給ひける≪中に≫、いとやむごとなき際にはあらぬが",
    kobunSource: "源氏物語・桐壺",
    choices: [
      { text: "場所を表す格助詞" },
      { text: "断定の助動詞「なり」の連用形" },
      { text: "完了の助動詞「ぬ」の連用形" },
      { text: "接続助詞（原因・理由）" },
    ],
    correctIndex: 0,
    explanation:
      "「中に」の「に」は格助詞で場所を表す。「多くの女御更衣がお仕えしていた中で」の意味。「中」は体言であり、断定「なり」ではない。",
    hint: "「中」は体言。「中に」で「〜の中で」という場所を表す。",
  },
  {
    id: "q-tg-ti-002",
    topicId: "text-grammar",
    categoryId: "text-identification",
    text: "次の文中の「つれづれなる」の「なる」の品詞として正しいものはどれか。",
    kobunSentence: "≪つれづれなる≫ままに、日暮らし硯にむかひて",
    kobunSource: "徒然草",
    choices: [
      { text: "伝聞推定の助動詞「なり」の連体形" },
      { text: "断定の助動詞「なり」の連体形" },
      { text: "ナリ活用形容動詞「つれづれなり」の連体形活用語尾" },
      { text: "ラ行四段活用動詞「なる」の連体形" },
    ],
    correctIndex: 2,
    explanation:
      "「つれづれなり」は一語のナリ活用形容動詞。「なる」はその連体形活用語尾で、下の「まま」を修飾。断定の助動詞「なり」とは切り離さず、一語と見る。",
    hint: "「つれづれなり」を辞書で引くと一語の形容動詞として載っている。",
  },
  {
    id: "q-tg-ti-003",
    topicId: "text-grammar",
    categoryId: "text-identification",
    text: "「今は昔、竹取の翁といふ者ありけり」の「けり」の活用形を答えよ。",
    kobunSentence: "竹取の翁といふ者あり≪けり≫",
    kobunSource: "竹取物語",
    choices: [
      { text: "過去「けり」の連体形" },
      { text: "過去「けり」の終止形" },
      { text: "詠嘆「けり」の連体形" },
      { text: "過去「き」の已然形" },
    ],
    correctIndex: 1,
    explanation:
      "文末の「けり」は終止形。物語冒頭の「〜ありけり」は伝聞過去（〜であったそうだ）の典型的用法。「けり」の終止形は「けり」、連体形は「ける」。",
    hint: "文末（句点の前）にあるなら終止形。連体形は「ける」。",
  },
  {
    id: "q-tg-ti-004",
    topicId: "text-grammar",
    categoryId: "text-identification",
    text: "「花は盛りに、月は隈なきをのみ見るものかは」の「かは」の文法的役割は何か。",
    kobunSentence: "花は盛りに、月は隈なきをのみ見るもの≪かは≫",
    kobunSource: "徒然草",
    choices: [
      { text: "係助詞「か」＋係助詞「は」で反語を表す" },
      { text: "格助詞「か」＋格助詞「は」で主題を表す" },
      { text: "終助詞「かは」で感動を表す" },
      { text: "接続助詞「かは」で原因を表す" },
    ],
    correctIndex: 0,
    explanation:
      "「ものかは」の「かは」は係助詞「か」＋「は」で反語を表す。「見るものであろうか、いやそうではない」の意味。反語の「かは」は文末で用いられ、否定の意を強調する。",
    hint: "「〜ものかは」は反語の定型表現。「〜だろうか、いやそうではない」。",
  },

  // ============================================================
  // Topic: sogo (総合) — 8 questions
  // ============================================================

  // --- sogo-basic (基本) ---
  {
    id: "q-so-sb-001",
    topicId: "sogo",
    categoryId: "sogo-basic",
    text: "「書かざりけり」に含まれる助動詞の接続関係を正しく説明したものはどれか。",
    kobunSentence: "≪書かざりけり≫",
    choices: [
      { text: "「書く」未然形＋打消「ず」連用形「ざり」＋過去「けり」終止形" },
      { text: "「書く」已然形＋打消「ず」連体形「ざる」＋過去「けり」終止形" },
      { text: "「書く」連用形＋打消「ず」連用形「ざり」＋過去「けり」連体形" },
      { text: "「書く」未然形＋打消「ず」終止形＋完了「あり」＋過去「けり」" },
    ],
    correctIndex: 0,
    explanation:
      "「書かざりけり」＝「書く」未然形「書か」＋打消「ず」連用形「ざり」＋過去「けり」終止形。打消「ず」は未然形接続。「けり」は連用形接続なので「ず」のラ変型連用形「ざり」が必要。",
    hint: "「けり」は連用形接続。「ず」のラ変型の連用形は「ざり」。",
  },
  {
    id: "q-so-sb-002",
    topicId: "sogo",
    categoryId: "sogo-basic",
    text: "次の文の「なむ」の文法的説明として正しいものはどれか。",
    kobunSentence: "花もみな散り≪なむ≫と思ふ",
    choices: [
      { text: "係助詞「なむ」（係り結びで連体形を要求）" },
      { text: "強意「ぬ」未然形＋推量「む」終止形（確述用法）" },
      { text: "完了「ぬ」未然形＋意志「む」終止形" },
      { text: "終助詞「なむ」（願望）" },
    ],
    correctIndex: 1,
    explanation:
      "「散りなむ」＝「散る」連用形＋強意「ぬ」未然形「な」＋推量「む」終止形。確述用法で「きっと散ってしまうだろう」の意味。連用形に接続する「ぬ」の未然形に推量「む」が付く。",
    hint: "「散り」は連用形。連用形に接続する「ぬ」の未然形は「な」。",
  },
  {
    id: "q-so-sb-003",
    topicId: "sogo",
    categoryId: "sogo-basic",
    text: "次の文の「る」の文法的意味として正しいものはどれか。",
    kobunSentence: "昔のことが思ひ出で≪らるる≫秋の夕暮",
    choices: [
      { text: "受身（〜される）" },
      { text: "自発（自然と〜される）" },
      { text: "可能（〜できる）" },
      { text: "尊敬（〜なさる）" },
    ],
    correctIndex: 1,
    explanation:
      "「思ひ出でらるる」の「らるる」は自発の助動詞「らる」の連体形。心情動詞（思ふ、偲ぶ等）に「る・らる」が付くと自発になることが多い。「自然と思い出される秋の夕暮」の意味。",
    hint: "心情動詞＋「る・らる」は自発の用法が多い。「自然と〜してしまう」。",
  },
  {
    id: "q-so-sb-004",
    topicId: "sogo",
    categoryId: "sogo-basic",
    text: "「行かざらましかば」の助動詞を正しく分解したものはどれか。",
    kobunSentence: "≪行かざらましかば≫",
    choices: [
      { text: "行く未然形＋打消「ず」未然形「ざら」＋反実仮想「まし」未然形「ましか」＋接続助詞「ば」" },
      { text: "行く未然形＋打消「ず」連用形「ざり」＋反実仮想「まし」已然形＋接続助詞「ば」" },
      { text: "行く連用形＋完了「ぬ」＋過去「き」＋反実仮想「まし」＋「ば」" },
      { text: "行く未然形＋打消「ず」終止形＋「あらまし」＋「かば」" },
    ],
    correctIndex: 0,
    explanation:
      "「行かざらましかば」＝「行く」未然形＋打消「ず」未然形「ざら」＋反実仮想「まし」未然形「ましか」＋接続助詞「ば」。「もし行かなかったならば」。「まし」は未然形接続なので「ず」の未然形「ざら」が必要。",
    hint: "「まし」は未然形接続。「ず」の未然形は「ざら」。",
  },

  // --- sogo-applied (応用) ---
  {
    id: "q-so-sa-001",
    topicId: "sogo",
    categoryId: "sogo-applied",
    text: "次の文中には助動詞がいくつ含まれているか。すべて数えよ。",
    kobunSentence: "去年の春、花の散り≪ける≫を見て詠み≪ける≫となむ聞き≪たり≫≪し≫",
    choices: [
      { text: "3つ（けり・けり・たり）" },
      { text: "4つ（ける・ける・なむ・たりし）" },
      { text: "4つ（ける・ける・たり・き）" },
      { text: "5つ（ける・ける・なむ・たり・し）" },
    ],
    correctIndex: 2,
    explanation:
      "助動詞は4つ：(1)「散りける」の「ける」＝過去「けり」連体形、(2)「詠みける」の「ける」＝過去「けり」連体形、(3)「聞きたり」の「たり」＝完了「たり」、(4)「し」＝過去「き」連体形。「なむ」は係助詞であり助動詞ではない。",
    hint: "「なむ」は係助詞で助動詞ではない点に注意。「し」は「き」の連体形。",
  },
  {
    id: "q-so-sa-002",
    topicId: "sogo",
    categoryId: "sogo-applied",
    text: "次の文中に「に」が3か所ある。それぞれの文法的意味の組み合わせとして正しいものはどれか。",
    kobunSentence: "①秋の夕暮≪に≫、②鈴虫の鳴くを聞く≪に≫、③あはれ≪に≫思ほゆ",
    choices: [
      { text: "①格助詞（時）②接続助詞（原因）③形容動詞語尾" },
      { text: "①断定助動詞②格助詞（場所）③副詞の一部" },
      { text: "①格助詞（時）②格助詞（場所）③断定助動詞連用形" },
      { text: "①格助詞（時）②接続助詞③形容動詞連用形活用語尾" },
    ],
    correctIndex: 3,
    explanation:
      "①「夕暮に」＝格助詞（時）。②「聞くに」＝接続助詞（「聞く」は終止形/連体形、「聞いたところ」）。③「あはれに」＝形容動詞「あはれなり」の連用形語尾。",
    hint: "②の「聞く」の直後の「に」は、文と文をつなぐ接続助詞。",
  },
  {
    id: "q-so-sa-003",
    topicId: "sogo",
    categoryId: "sogo-applied",
    text: "次の和歌の文法的分析として正しいものはどれか。",
    kobunSentence: "世の中にたえて桜のなかりせば春の心はのどけからまし",
    kobunSource: "古今和歌集・在原業平",
    choices: [
      { text: "「なかりせば」＝形容詞「なし」連用形＋過去「き」未然形「せ」＋「ば」で反実仮想の条件、「まし」は反実仮想の帰結" },
      { text: "「なかりせば」＝動詞「なかる」連用形＋使役「す」已然形＋「ば」で確定条件" },
      { text: "「なかりせば」＝形容詞「なし」終止形＋過去「き」連体形＋「ば」で確定条件" },
      { text: "「なかりせば」＝打消「ず」連用形＋動詞「あり」未然形＋「せば」" },
    ],
    correctIndex: 0,
    explanation:
      "「なかりせば…まし」は反実仮想の典型構文。形容詞「なし」連用形＋過去「き」未然形「せ」＋「ば」（仮定条件）。「もし桜がなかったならば、春の心はのどかであろうに」。",
    hint: "「せば…まし」は反実仮想の定型パターン。「もし〜だったなら…だろうに」。",
  },
  {
    id: "q-so-sa-004",
    topicId: "sogo",
    categoryId: "sogo-applied",
    text: "次の文を文法的に正しく品詞分解したものはどれか。",
    kobunSentence: "つれづれなるままに、日暮らし硯にむかひて",
    kobunSource: "徒然草",
    choices: [
      { text: "つれづれなる(形容動詞連体形)／まま(名詞)／に(格助詞)／日暮らし(名詞)／硯(名詞)／に(格助詞)／むかひ(ハ行四段連用形)／て(接続助詞)" },
      { text: "つれづれ(名詞)／なる(断定助動詞連体形)／まま(名詞)／に(断定連用形)／日暮らし(動詞)／硯(名詞)／に(格助詞)／むかひて(一語)" },
      { text: "つれづれなる(形容動詞連体形)／まま(名詞)／に(断定連用形)／日暮らし(名詞)／硯(名詞)／に(断定連用形)／むかひ(下二段連用形)／て(接続助詞)" },
      { text: "つれづれ(形容詞語幹)／なる(助動詞)／まま(助詞)／に(助動詞)／日暮らし(副詞)／硯(名詞)／に(助詞)／むかひて(一語)" },
    ],
    correctIndex: 0,
    explanation:
      "正しい品詞分解：「つれづれなる」はナリ活用形容動詞の連体形。「まま」は名詞。「に」は格助詞。「日暮らし」は名詞（一日中の意で副詞的用法）。「硯」は名詞。「に」は格助詞。「むかひ」はハ行四段活用連用形。「て」は接続助詞。",
    hint: "「つれづれなり」は一語の形容動詞。「むかふ」はハ行四段活用。",
  },

  // ============================================================
  // P3: Additional questions for coverage improvement
  // ============================================================

  // --- Topic 1: Application questions (活用型の応用) ---
  {
    id: "q-tk-rh-004",
    topicId: "tokushu-katsuyo",
    categoryId: "ra-hen",
    text: "ラ変動詞に終止形接続の助動詞「べし」が付くとき、どの形に接続するか。",
    choices: [
      { text: "終止形「り」に接続" },
      { text: "連体形「る」に接続" },
      { text: "已然形「れ」に接続" },
      { text: "未然形「ら」に接続" },
    ],
    correctIndex: 1,
    explanation:
      "終止形接続の助動詞（べし・らむ・まじ・めり・なり等）はラ変型活用語に付くとき、終止形「り」ではなく連体形「る」に接続する。例：「あるべし」（○）「ありべし」（×）。この例外ルールは助動詞の接続・識別で最頻出。",
    hint: "ラ変は終止形「り」と連体形「る」が異なることを思い出しましょう。",
  },
  {
    id: "q-tk-kh-004",
    topicId: "tokushu-katsuyo",
    categoryId: "ka-hen",
    text: "次の文中の「こ」はカ変動詞「来」のどの活用形か。「こずなりにけり」",
    kobunSentence: "≪こ≫ずなりにけり。",
    choices: [
      { text: "未然形" },
      { text: "連用形" },
      { text: "命令形" },
      { text: "終止形" },
    ],
    correctIndex: 0,
    explanation:
      "カ変の活用は「こ・き・く・くる・くれ・こよ」。「ず」は未然形接続の打消助動詞なので、直前の「こ」は未然形。「来なくなってしまった」の意味。",
    hint: "「ず」はどの活用形に接続する助動詞ですか？",
  },

  // --- Topic 2: る/らる接続ルール + 応用 ---
  {
    id: "q-js-mg-004",
    topicId: "jodoshi-setsuzoku",
    categoryId: "mizen-group",
    text: "「見る」に受身の助動詞を接続させるとき、「る」と「らる」のどちらが正しいか。",
    choices: [
      { text: "見る（上一段）→「る」を使い「見る」" },
      { text: "見る（上一段）→「らる」を使い「見らる」" },
      { text: "見る（上一段）→「る」を使い「見ゆ」" },
      { text: "どちらも可" },
    ],
    correctIndex: 1,
    explanation:
      "「る」は四段・ナ変・ラ変の未然形（ア段で終わる）に接続。それ以外は「らる」を使う。「見る」は上一段で未然形「み」（イ段）なので「らる」→「見らる」が正しい。",
    hint: "「る」「す」は未然形がア段の動詞に、「らる」「さす」はそれ以外に付きます。",
  },

  // --- Topic 4: nari-id 追加 (3→5問) ---
  {
    id: "q-sk-nr-004",
    topicId: "shikibetsu",
    categoryId: "nari-id",
    text: "「あなり」（＝「あるなり」の撥音便）の「なり」は何か。",
    kobunSentence: "雨降る≪あなり≫。",
    choices: [
      { text: "断定「なり」" },
      { text: "伝聞推定「なり」" },
      { text: "動詞「なる」" },
      { text: "形容動詞語尾" },
    ],
    correctIndex: 1,
    explanation:
      "「あなり」は「あるなり」の撥音便（「る」が「ん」になり脱落）。元の形は「あり」の終止形「あり」＋「なり」。ラ変の終止形接続なので伝聞推定。撥音便で連体形「ある」に見えるが、実は終止形「あり」の変化形。入試頻出トラップ。",
    hint: "撥音便（「あんなり」→「あなり」）は伝聞推定の目印です。",
  },
  {
    id: "q-sk-nr-005",
    topicId: "shikibetsu",
    categoryId: "nari-id",
    text: "「男にこそありけれ」の文中に助動詞「なり」は含まれているか。",
    kobunSentence: "男≪に≫こそありけれ。",
    choices: [
      { text: "「に」＝断定「なり」連用形。含まれている" },
      { text: "「に」＝格助詞。含まれていない" },
      { text: "「に」＝伝聞推定「なり」連用形。含まれている" },
      { text: "「に」＝接続助詞。含まれていない" },
    ],
    correctIndex: 0,
    explanation:
      "「にこそあれ」「にこそありけれ」は断定「なり」の連用形「に」＋係助詞「こそ」＋「あり」の形。「男であった」の意味。「にやあらむ」「にこそあれ」は断定「なり」連用形の決まったパターンとして暗記すべき。",
    hint: "「にこそ（あれ）」「にや（あらむ）」は断定「なり」連用形の定番形。",
  },

  // --- Topic 5: text-grammar 追加 ---
  {
    id: "q-tg-ta-005",
    topicId: "text-grammar",
    categoryId: "text-auxiliary",
    text: "「散りなむ」の「なむ」は何か。",
    kobunSentence: "花≪散りなむ≫とす。",
    choices: [
      { text: "係助詞「なむ」" },
      { text: "終助詞「なむ」（願望）" },
      { text: "強意「ぬ」未然形＋推量「む」（確述用法）" },
      { text: "ナ変動詞未然形＋推量「む」" },
    ],
    correctIndex: 2,
    explanation:
      "「散り」（連用形）＋「な」（完了「ぬ」未然形）＋「む」（推量）。連用形の後の「なむ」は確述用法（強意＋推量）で「きっと散ってしまうだろう」。係助詞「なむ」は体言の後に付く、終助詞は未然形に付く、ナ変は「死ぬ」「往ぬ」のみ。",
    hint: "「散る」は四段動詞。連用形「散り」の後の「なむ」を分解してみましょう。",
  },
  {
    id: "q-tg-ti-005",
    topicId: "text-grammar",
    categoryId: "text-identification",
    text: "「あんなり」は何の撥音便か。正しい分析を選べ。",
    kobunSentence: "人≪あんなり≫。",
    choices: [
      { text: "「あるなり」の撥音便 → 連体形＋断定「なり」" },
      { text: "「あるなり」の撥音便 → 終止形「あり」＋伝聞推定「なり」" },
      { text: "「あらぬなり」の縮約 → 打消＋断定" },
      { text: "「あにはからんや」の略 → 感動詞" },
    ],
    correctIndex: 1,
    explanation:
      "「あんなり」＝「あるなり」の撥音便。ラ変「あり」の終止形が撥音便化して「ん」になり脱落。元は終止形接続なので伝聞推定「なり」。連体形「ある」に見えるが断定ではない点が入試の定番トラップ。",
    hint: "撥音便は「る」→「ん」の変化。元の形を復元してから接続を判断します。",
  },

  // --- Topic 6: sogo 追加 (8→14問) ---
  {
    id: "q-so-sb-005",
    topicId: "sogo",
    categoryId: "sogo-basic",
    text: "「あるべし」の「べし」はなぜ「あり」ではなく「ある」に接続しているか。",
    kobunSentence: "人は誠≪あるべし≫。",
    choices: [
      { text: "「べし」は連体形接続だから" },
      { text: "「べし」は終止形接続だが、ラ変型には連体形「る」に接続する例外があるから" },
      { text: "「ある」が特殊な終止形だから" },
      { text: "「べし」は已然形接続だから" },
    ],
    correctIndex: 1,
    explanation:
      "「べし」は通常は終止形接続。しかしラ変型活用語（あり・をり等）には連体形に接続するという重要な例外がある。ラ変の終止形は「り」、連体形は「る」なので、「あるべし」（○）「ありべし」（×）。",
    hint: "ラ変動詞の終止形と連体形の違いを確認しましょう。",
  },
  {
    id: "q-so-sb-006",
    topicId: "sogo",
    categoryId: "sogo-basic",
    text: "「見えざりき」の助動詞を正しく分解したものはどれか。",
    kobunSentence: "その人≪見えざりき≫。",
    choices: [
      { text: "「見ゆ」連用形＋打消「ず」連用形「ざり」＋過去「き」終止形" },
      { text: "「見る」未然形＋打消「ず」已然形「ざれ」＋過去「き」" },
      { text: "「見ゆ」未然形＋打消「ず」連体形「ざる」＋過去「き」" },
      { text: "「見える」連用形＋打消「ざり」＋完了「き」" },
    ],
    correctIndex: 0,
    explanation:
      "「見えざりき」＝「見ゆ」（下二段）連用形「見え」＋打消「ず」ラ変型連用形「ざり」＋過去「き」終止形。「き」は連用形接続なので「ず」のラ変型連用形「ざり」が必要。「その人は見えなかった」の意味。",
    hint: "「き」は連用形接続。「ず」の連用形は「ず」と「ざり」の2系統。",
  },
  {
    id: "q-so-sa-005",
    topicId: "sogo",
    categoryId: "sogo-applied",
    text: "「帝、花をご覧ぜられけり」の「られ」の意味はどれか。",
    kobunSentence: "帝、花をご覧ぜ≪られ≫けり。",
    choices: [
      { text: "受身" },
      { text: "自発" },
      { text: "可能" },
      { text: "尊敬" },
    ],
    correctIndex: 3,
    explanation:
      "主語が「帝」（天皇）で、敬語文脈。「ご覧ず」自体が尊敬語で、さらに「られ」が付いて二重尊敬。「帝が花をご覧になった」の意味。高貴な人物が主語の場合、「る・らる」は尊敬になるのが最も多いパターン。",
    hint: "主語の身分と文脈に注目。「帝」が主語の場合、尊敬の可能性が最も高い。",
  },
  {
    id: "q-so-sa-006",
    topicId: "sogo",
    categoryId: "sogo-applied",
    text: "「ざんなり」は何の撥音便か。正しい分析を選べ。",
    kobunSentence: "人≪ざんなり≫。",
    choices: [
      { text: "「ざるなり」→ 打消「ず」連体形＋断定「なり」" },
      { text: "「ざるなり」→ 打消「ず」連体形＋伝聞推定「なり」" },
      { text: "「ざりなり」→ 打消「ず」連用形＋断定「なり」" },
      { text: "「ざらなり」→ 打消「ず」未然形＋断定「なり」" },
    ],
    correctIndex: 0,
    explanation:
      "「ざんなり」＝「ざるなり」の撥音便。打消「ず」のラ変型連体形「ざる」＋断定「なり」。「ず」はラ変型活用なので連体形は「ざる」。連体形接続なので断定「なり」。「あんなり」（伝聞推定）との対比で理解する：「あんなり」は終止形「あり」の撥音便「あん」＋「なり」で伝聞推定だが、「ざんなり」は連体形「ざる」の撥音便「ざん」＋「なり」なので断定。",
    hint: "「ず」のラ変型活用を確認。「ざる」は連体形。連体形＋「なり」は断定。",
  },
  {
    id: "q-so-sa-007",
    topicId: "sogo",
    categoryId: "sogo-applied",
    text: "次の文中の「ぬべき」を文法的に正しく説明したものはどれか。",
    kobunSentence: "命も絶え≪ぬべき≫心地す。",
    kobunSource: "源氏物語",
    choices: [
      { text: "打消「ず」連体形「ぬ」＋推量「べし」連体形「べき」" },
      { text: "完了「ぬ」終止形＋当然「べし」連体形「べき」" },
      { text: "強意「ぬ」終止形＋推量「べし」連体形「べき」（確述用法）" },
      { text: "ナ変「死ぬ」連体形＋「べき」" },
    ],
    correctIndex: 2,
    explanation:
      "「ぬべき」は確述用法。強意の「ぬ」＋推量「べし」の連体形「べき」。「きっと命も絶えてしまいそうな心地がする」の意味。「ぬべし」「つべし」は完了＋推量→強意（確述用法）になるのが古文文法の重要ルール。",
    hint: "「ぬ＋べし」のセットは確述用法（強意＋推量）。完了ではなく強意の意。",
  },
  {
    id: "q-so-sa-008",
    topicId: "sogo",
    categoryId: "sogo-applied",
    text: "次の文の「に」2つをすべて正しく識別したものはどれか。",
    kobunSentence: "昔、男あり≪けり≫。東の京≪に≫住む人≪に≫なむ通ひ≪ける≫。",
    kobunSource: "伊勢物語",
    choices: [
      { text: "①格助詞（場所）②格助詞（対象）" },
      { text: "①断定「なり」連用形 ②格助詞（場所）" },
      { text: "①格助詞（場所）②断定「なり」連用形" },
      { text: "①接続助詞 ②格助詞（対象）" },
    ],
    correctIndex: 0,
    explanation:
      "①「東の京に」の「に」は場所を表す格助詞（「東の都に住む」）。②「人に」の「に」は対象を表す格助詞（「人のもとに通った」）。「なむ」は係助詞で「ける」（連体形）と係り結び。どちらの「に」も体言の直後で格助詞。",
    hint: "体言の直後の「に」は格助詞の可能性が最も高い（約60%）。",
  },
];

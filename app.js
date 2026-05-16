const STORAGE_KEY = "circuit-homework3-study-state";

const topics = [
  {
    id: "all",
    label: "全部题目"
  },
  {
    id: "representation",
    label: "16-bit 表示",
    summary: "先把十进制数变成正数二进制，再分别判断 sign bit、按位取反和 +1。",
    anchors: [
      "正数时，S&M、1's、2's 三种表示完全相同。",
      "负数时，1's complement = 正数 16-bit 版本逐位取反。",
      "2's complement = 1's complement + 1。"
    ]
  },
  {
    id: "kmap-basic",
    label: "基础 K-map",
    summary: "把 minterms 放进 K-map，优先找 4-cell 或 8-cell grouping，让变动的变量消掉。",
    anchors: [
      "只保留 group 里不变的变量。",
      "group 大小必须是 1, 2, 4, 8。",
      "跨边界相邻也算相邻。"
    ]
  },
  {
    id: "kmap-dontcare",
    label: "Don't care",
    summary: "don't-care 可以帮你扩大 grouping，但不是必须用；只有用它能让式子更短时才拿来合并。",
    anchors: [
      "d-cells 可以当 1 用，也可以完全不管。",
      "优先让大的 group 出现。",
      "看完大 group，再处理剩下的真实 1。"
    ]
  },
  {
    id: "parity",
    label: "Parity / XOR",
    summary: "奇数个 1 输出 1 的逻辑，本质上就是 odd parity。K-map 很难简化，但 XOR 很自然。",
    anchors: [
      "XOR 在输入中有奇数个 1 时输出 1。",
      "Parity function 的 K-map 往往出现棋盘格样式。",
      "棋盘格通常意味着普通 SOP 很难压缩。"
    ]
  }
];

const referenceCards = {
  positiveCodes: {
    title: "正数三码规则",
    bullets: [
      "先写出十进制的普通二进制。",
      "补成 16 位，最高位保持 0。",
      "对非负数，S&M = 1's = 2's。"
    ]
  },
  negativeCodes: {
    title: "负数三码规则",
    bullets: [
      "S&M: 只把 sign bit 设成 1，后面保留正数 magnitude。",
      "1's: 把正数的 16-bit 形式逐位取反。",
      "2's: 在 1's 的基础上再加 1。"
    ]
  },
  widthCheck: {
    title: "位宽自查",
    bullets: [
      "题目要 16-bit，不是最短写法。",
      "不要漏前导 0，也不要多写 17 位。",
      "每次都从正数版本开始会更稳。"
    ]
  },
  kmapCore: {
    title: "K-map grouping",
    bullets: [
      "最大的 group 优先。",
      "group 里变化的变量要消掉。",
      "只留下整个 group 内保持不变的 literal。"
    ]
  },
  dontCare: {
    title: "Don't-care 用法",
    bullets: [
      "只有当它能帮你扩大 group 时才把它当 1。",
      "don't-care 不是必须覆盖。",
      "别为了用 d 而让式子反而更复杂。"
    ]
  },
  parity: {
    title: "Parity 识别",
    bullets: [
      "odd number of 1s -> odd parity。",
      "四个变量的 odd parity 可以看成四个输入的 XOR 链。",
      "如果 K-map 上全是孤立点，普通 SOP 往往压不下去。"
    ]
  }
};

const problems = [
  {
    id: "Q1.1",
    title: "+36 的 16-bit 三种表示",
    section: "Q1 Problem 1",
    topic: "representation",
    referenceBadge: "正数表示",
    referenceCards: ["positiveCodes", "widthCheck"],
    prompt:
      "Select the correct 16-bit representations of the decimal number +36 (Sign & Magnitude / One's Complement / Two's Complement).",
    promptZh:
      "这题要你选出 +36 在 sign & magnitude、one's complement、two's complement 下对应的 16-bit 表示。",
    bridge:
      "这是最适合拿来建立信心的一题。因为它是正数，所以三种表示其实不会分家，关键只在于你有没有把 36 写对、补满 16 位。",
    quick: [
      "先把 36 写成普通二进制。",
      "再补成完整 16 位。",
      "记住正数时三种表示相同。"
    ],
    extract: [
      "题目要的是 16-bit，不是最短位数。",
      "这是正数，不需要做取反或加 1。",
      "选项里通常会混进 35、37 或少一位的干扰项。"
    ],
    concept:
      "对非负数，S&M、1's complement、2's complement 都等于普通的二进制补零版本，所以最核心的是普通二进制转写不要错。",
    formulas: [
      "36 = 32 + 4",
      "36 in binary = 100100",
      "16-bit form = 0000 0000 0010 0100"
    ],
    plan: [
      "先把 36 拆成 32 + 4，写成二进制 100100。",
      "左边补零直到一共 16 位。",
      "检查最高位仍然是 0，所以它也同时是 S&M、1's、2's 的答案。"
    ],
    hints: [
      "如果你发现自己在做取反，那你已经把正数题做复杂了。",
      "补零后可以按 4-bit 一组重新数，避免位数不够。",
      "选项里若只有一个是三码完全相同，通常优先重点检查它。"
    ],
    selfCheck: [
      "你写的是 16 位吗？",
      "你有没有把 36 误写成 34、35 或 40？",
      "三种表示在你这题里是不是完全一致？"
    ],
    pitfalls: [
      "把正数也去做 complement。",
      "只写了 6 位或 8 位，没有补到 16 位。",
      "把十进制 36 的二进制本体写错。"
    ],
    referenceSummary:
      "正数题先看懂一条铁律：对非负数，三码一致。不要被选项的复杂外观吓到。",
    referenceChecklist: [
      "先写正数普通二进制。",
      "补到 16 位。",
      "确认三码相同。"
    ]
  },
  {
    id: "Q1.2",
    title: "-70 的 16-bit 三种表示",
    section: "Q1 Problem 1",
    topic: "representation",
    referenceBadge: "负数表示",
    referenceCards: ["negativeCodes", "widthCheck"],
    prompt:
      "Select the correct 16-bit representations of the decimal number -70 (Sign & Magnitude / One's Complement / Two's Complement).",
    promptZh:
      "这题要你选出 -70 在 sign & magnitude、one's complement、two's complement 下对应的 16-bit 表示。",
    bridge:
      "这类题真正考的是你能不能把三种负数表示严格分开。S&M 只改 sign bit，1's 要逐位取反，2's 还要再加 1。",
    quick: [
      "先写 +70 的 16-bit 版本。",
      "S&M、1's、2's 三条线分别做。",
      "最后重点比较 1's 和 2's 是否只差最低位进位。"
    ],
    extract: [
      "先求正数版本，别一开始就直接乱改。",
      "S&M 不等于 1's complement。",
      "2's complement 一定是从 1's complement 再加 1 来的。"
    ],
    concept:
      "对负数，三种表示第一次真正分家。最稳的方法永远是先写 +70，再逐个推，而不是靠脑补一口气选。",
    formulas: [
      "70 = 64 + 4 + 2",
      "S&M: sign bit = 1, magnitude keeps +70",
      "2's complement = invert(+70 16-bit) + 1"
    ],
    plan: [
      "先写出 +70 的 16-bit 普通二进制。",
      "S&M: 只把最左边 sign bit 设成 1。",
      "1's: 对 +70 的 16-bit 版本逐位取反。",
      "2's: 在 1's 的结果上加 1。",
      "对照选项，看三列有没有严格满足这三条规则。"
    ],
    hints: [
      "如果 S&M 和 1's complement 被你写成一样，基本就是混了。",
      "2's complement 比 1's complement 大 1。",
      "做完后可以把 2's 结果反推一次，看看能不能回到 +70。"
    ],
    selfCheck: [
      "S&M 那一列是不是只有 sign bit 的角色不同？",
      "1's 和 2's 之间是不是确实只差 +1？",
      "你从头到尾都是在 16 位宽下操作吗？"
    ],
    pitfalls: [
      "直接把 sign bit 设 1 就以为是 two's complement。",
      "取反时忘了前导 0 也要一起翻。",
      "1's complement 后忘了再加 1。"
    ],
    referenceSummary:
      "负数题一定从正数版本开始。别试图跳步骤，越省步越容易把 S&M、1's、2's 混成一团。",
    referenceChecklist: [
      "先写 +70 的 16-bit 形式。",
      "S&M / 1's / 2's 分开算。",
      "最后比较 1's 和 2's 是否相差 1。"
    ]
  },
  {
    id: "Q1.3",
    title: "-3 的 16-bit 三种表示",
    section: "Q1 Problem 1",
    topic: "representation",
    referenceBadge: "小数值负数",
    referenceCards: ["negativeCodes", "widthCheck"],
    prompt:
      "Select the correct 16-bit representations of the decimal number -3 (Sign & Magnitude / One's Complement / Two's Complement).",
    promptZh:
      "这题要你选出 -3 在 sign & magnitude、one's complement、two's complement 下对应的 16-bit 表示。",
    bridge:
      "小数字最容易让人偷懒，但也最容易在最后几位上翻车。尤其 -3 的 1's 和 2's complement 只差最后一位。",
    quick: [
      "先写 +3 的 16-bit 版本。",
      "1's complement 只做逐位取反。",
      "2's complement 再多一步 +1。"
    ],
    extract: [
      "正数底稿其实很短，但位宽仍然必须补到 16 位。",
      "对小数字，尾部 bit pattern 更容易看出 1's 和 2's 的差别。",
      "选项里常见陷阱是把 1's 和 2's 对调。"
    ],
    concept:
      "像 -3 这种小数值，规律看得最清楚：two's complement 的最低位尾巴通常会比 one's complement 多推进一位。",
    formulas: [
      "3 in binary = 11",
      "1's complement = invert(0000 0000 0000 0011)",
      "2's complement = 1's complement + 1"
    ],
    plan: [
      "把 +3 写成 0000 0000 0000 0011。",
      "S&M: 最高位设成 1，其余保持 magnitude。",
      "1's: 所有位取反。",
      "2's: 在 1's 的结果上加 1。",
      "专门检查最后 4 位有没有被你算反。"
    ],
    hints: [
      "S&M 对 -3 的尾巴还是 0011，不会自己变成 1101。",
      "1's complement 与 2's complement 的关系一定是 +1，不是别的变化。",
      "负 3 的 two's complement 很适合用反推验证。"
    ],
    selfCheck: [
      "你是否把 16 位都参与了取反？",
      "S&M 的尾部是不是仍然对应正 3 的 magnitude？",
      "1's 和 2's 是否只差 1？"
    ],
    pitfalls: [
      "把 S&M 写成补码形式。",
      "位宽太短，只写成 4-bit 思维。",
      "1's 和 2's 最后一位差异没看清。"
    ],
    referenceSummary:
      "小数值负数最适合练手：每一步都看得见，所以也最能暴露你是不是把三码规则真的分清了。",
    referenceChecklist: [
      "先写 +3 的 16-bit。",
      "分清 S&M 和 complement。",
      "盯住最后几位核对。"
    ]
  },
  {
    id: "Q1.4",
    title: "-117 的 16-bit 三种表示",
    section: "Q1 Problem 1",
    topic: "representation",
    referenceBadge: "较大负数",
    referenceCards: ["negativeCodes", "widthCheck"],
    prompt:
      "Select the correct 16-bit representations of the decimal number -117 (Sign & Magnitude / One's Complement / Two's Complement).",
    promptZh:
      "这题要你选出 -117 在 sign & magnitude、one's complement、two's complement 下对应的 16-bit 表示。",
    bridge:
      "这里比 -3 难的不是规则，而是你更容易在正数底稿阶段就写错二进制，所以一定先稳稳把 +117 写出来。",
    quick: [
      "先把 117 分成 64 + 32 + 16 + 4 + 1。",
      "先写对 +117，再做三种负数表示。",
      "算完后再做一次 2's complement 反推。"
    ],
    extract: [
      "先确认十进制拆分有没有错。",
      "S&M 仍然只是 sign bit + magnitude。",
      "1's 与 2's 的关系依旧是 +1。"
    ],
    concept:
      "难点不在概念，而在算得够不够稳。只要正数底稿对了，后面的 complement 步骤就和前面几题是同一套机械流程。",
    formulas: [
      "117 = 64 + 32 + 16 + 4 + 1",
      "positive template first, then transform",
      "2's complement verifies best by reversing"
    ],
    plan: [
      "写出 +117 的二进制并补满 16 位。",
      "S&M: 单独设置 sign bit。",
      "1's: 对全部 16 位取反。",
      "2's: 从 1's 的结果加 1。",
      "检查选项中是否存在把 1's 与 2's 互换的陷阱。"
    ],
    hints: [
      "117 的普通二进制如果底稿错了，后面三列会全错。",
      "越是数字大，越建议按 4-bit 一组去看。",
      "反推 two's complement 通常能最快排掉伪装选项。"
    ],
    selfCheck: [
      "你拆 117 的方式对吗？",
      "你有没有在取反时忘记某个前导位？",
      "2's complement 反推回去还是 117 吗？"
    ],
    pitfalls: [
      "正数底稿阶段出错。",
      "1's 和 2's complement 顺序弄反。",
      "把 sign magnitude 也当成全位取反。"
    ],
    referenceSummary:
      "这题的价值在于练稳定性。规则没变，但数字一大，人最容易在第一步就摔跤。",
    referenceChecklist: [
      "先拆对 117。",
      "补满 16 位。",
      "再做三码转换。"
    ]
  },
  {
    id: "Q2",
    title: "Minimum SOP from Σm(0, 2, 4, 6)",
    section: "Q2 Problem 2",
    topic: "kmap-basic",
    referenceBadge: "基础 K-map",
    referenceCards: ["kmapCore"],
    prompt:
      "Given f(A, B, C, D) = Σm(0, 2, 4, 6), select the minimum sum-of-products expression.",
    promptZh:
      "这题给你 minterms Σm(0, 2, 4, 6)，要你从选项中选出 minimum sum-of-products expression。",
    bridge:
      "这是一道很干净的入门 K-map 题。重点不是背答案，而是看出这四个 minterms 恰好能组成一个完整的 4-cell group，所以中间会有两个变量被消掉。",
    quick: [
      "先把 0, 2, 4, 6 画进 K-map。",
      "找能一次覆盖四格的 group。",
      "只保留 group 内不变的变量。"
    ],
    extract: [
      "这是 SOP，不是 POS。",
      "四个 minterms 是否刚好形成一个 4-cell rectangle。",
      "哪个变量在四个 minterms 中始终不变。"
    ],
    concept:
      "如果一个 4-cell group 跨过了所有 B/C 组合，那么 B、C 都会消掉，只剩始终固定的变量。你要训练的是这种“变量留下谁、消掉谁”的感觉。",
    formulas: [
      "Group size 4 -> two variables disappear",
      "Only literals constant across the group remain",
      "Check row/column bits before writing the term"
    ],
    plan: [
      "把 minterms 0, 2, 4, 6 标到 4-variable K-map 上。",
      "观察它们是否连成一个 4-cell group。",
      "找出这四格中保持不变的输入位。",
      "把变化的变量消掉，只写不变的 literal。",
      "再回头对照选项，排除带多余变量的式子。"
    ],
    hints: [
      "四个偶数 minterms 在这里有明显规律：最低位 D 一直相同。",
      "如果一个选项仍然带三个变量，它大概率不是 minimum。",
      "别忘了 A 是最高位。"
    ],
    selfCheck: [
      "你的 group 真的是 4 格吗？",
      "你保留下来的变量在四个 minterms 中都不变吗？",
      "你的最终式子是不是比原始四个 minterms 短很多？"
    ],
    pitfalls: [
      "把 Gray code 顺序放错，导致相邻判断错。",
      "group 成功了却还保留了变化的变量。",
      "把 SOP 和单个 minterm 写法混在一起。"
    ],
    referenceSummary:
      "Q2 最值得练的是：group 一大，变量就会消。你要学会看出哪些位在整个 group 里根本没变过。",
    referenceChecklist: [
      "画 K-map。",
      "找 4-cell group。",
      "只留下不变的位。"
    ]
  },
  {
    id: "Q3",
    title: "Minimum SOP with don't-cares",
    section: "Q3",
    topic: "kmap-dontcare",
    referenceBadge: "Don't-care simplification",
    referenceCards: ["kmapCore", "dontCare"],
    prompt:
      "Given f(A, B, C, D) = Σm(2, 3, 4, 6, 7, 8, 10, 12, 14) + Σd(0, 11), select the minimum sum-of-products expression.",
    promptZh:
      "这题除了真实的 minterms，还额外给了 don't-cares Σd(0, 11)。重点是看这些 d 能不能帮你把 grouping 做得更大。",
    bridge:
      "don't-care 的价值就在这里：它不一定是答案的一部分，但它可能帮你从 4-cell 直接扩成 8-cell。Q3 的核心不是多算，而是更大胆地组。",
    quick: [
      "先标出所有真实 1，再标 don't-care。",
      "优先看 d 能不能把一大片 D=0 或某个面整块连起来。",
      "最后只补覆盖剩余真实 1 所需的最小 group。"
    ],
    extract: [
      "don't-care 只能帮你简化，不能被当成必须输出 1。",
      "先找大 group，再想剩下的零散 1。",
      "别忘了 11 是 d，不是普通 1。"
    ],
    concept:
      "这题最容易犯的错是把 don't-care 当成必选项，或者明明能扩成更大的 group 却没敢用。正确思路是：只在能缩短式子时把 d 借过来。",
    formulas: [
      "Use don't-care cells only when they enlarge a group",
      "8-cell group removes three variables",
      "Cover all real 1s; covering d-cells is optional"
    ],
    plan: [
      "在 K-map 上标出全部真实 1 和 don't-care。",
      "先尝试利用 d 把最大的 group 组出来。",
      "记录该大 group 保留下来的变量。",
      "再看哪些真实 1 还没覆盖，补一个尽量大的 group。",
      "把两项或少数几项合起来，与选项比对。"
    ],
    hints: [
      "如果一个 don't-care 能帮你把 4 格扩大成 8 格，通常值得用。",
      "真实 1 必须覆盖，don't-care 不必单独覆盖。",
      "Q3 的 minimum 不会靠很多小项堆出来。"
    ],
    selfCheck: [
      "你有没有让 don't-care 真正帮你变大 group？",
      "你是不是只覆盖了真实 1，没有被迫把 d 当成必须项？",
      "最后的式子项数是不是明显比逐个 minterm 少？"
    ],
    pitfalls: [
      "把 don't-care 当成普通 1 必须覆盖。",
      "怕出错而不敢用 d 扩 group，导致答案太长。",
      "用了 d 之后却保留了本该消掉的变量。"
    ],
    referenceSummary:
      "Q3 的赢法不是算得更多，而是敢用 don't-care 扩组。先让大 group 出来，再处理剩下的真实 1。",
    referenceChecklist: [
      "先标 1 和 d。",
      "优先拿大 group。",
      "只补剩余真实 1。"
    ]
  },
  {
    id: "Q4.1",
    title: "Odd parity 的 K-map-only 结论",
    section: "Q4.1",
    topic: "parity",
    referenceBadge: "Parity by K-map",
    referenceCards: ["parity", "kmapCore"],
    prompt:
      "A function f(A, B, C, D) outputs 1 exactly when an odd number of inputs are equal to 1. Select the correct minimum sum-of-products expression obtained from the K-map alone.",
    promptZh:
      "这题考 odd parity function。它在输入中有奇数个 1 时输出 1，要你判断单靠 K-map 能不能把 SOP 压缩下来。",
    bridge:
      "这是 parity 的经典现象：K-map 上通常呈棋盘格分布，很多 1 彼此不能形成更大的合法 group。所以这题真正考的是你能不能识别“没法用普通 SOP 再压”的情况。",
    quick: [
      "先想 odd parity 会落在哪些 minterms。",
      "把这些 1 放到 K-map 上看图案。",
      "如果都是孤立点，就接受 K-map-only 很难简化。"
    ],
    extract: [
      "题目特别强调 from the K-map alone。",
      "奇数个 1 的模式通常是交错分布。",
      "看有没有 2-cell、4-cell 的合法 grouping。"
    ],
    concept:
      "Q4.1 的关键不是凑公式，而是承认普通 SOP 这条路不漂亮。Parity 函数对 XOR 很友好，但对 K-map 的块状合并并不友好。",
    formulas: [
      "Odd parity -> 1 when number of input 1s is odd",
      "Isolated K-map 1s imply poor SOP simplification",
      "K-map-only answer may remain a full sum of minterms"
    ],
    plan: [
      "列出所有 odd parity 对应的输入组合。",
      "把这些组合标进 4-variable K-map。",
      "检查能否形成 2-cell、4-cell 或更大的 group。",
      "如果图形像棋盘格且无法合并，就判断 K-map-only 无法有效简化。",
      "对照选项，排除那些看起来太短但与 parity 图案不符的式子。"
    ],
    hints: [
      "如果你一眼看到 XOR，那说明你认出本质了；但 Q4.1 还在问 K-map-only。",
      "不要被 'minimum' 这个词误导成一定能压成很短。",
      "孤立的 1 越多，越说明普通 SOP 不会好看。"
    ],
    selfCheck: [
      "你真的在用 K-map 视角，而不是提前偷用 XOR 性质吗？",
      "图上是否存在合法的大 group？",
      "如果没有大 group，你能接受答案并不短吗？"
    ],
    pitfalls: [
      "把 XOR 的最终直觉直接当成 K-map-only 结论。",
      "明明不能合并，却硬凑出简短 SOP。",
      "漏掉奇数个 1 的某些 minterms。"
    ],
    referenceSummary:
      "Parity 最容易教会人的一件事就是：不是每个函数都适合靠普通 K-map 压成短 SOP。识别这一点本身就是题目在考的内容。",
    referenceChecklist: [
      "先列 odd-parity minterms。",
      "看 K-map 是否像棋盘格。",
      "判断是否真的无法大合并。"
    ]
  },
  {
    id: "Q4.2",
    title: "Odd parity 的 XOR 表达式",
    section: "Q4.2",
    topic: "parity",
    referenceBadge: "XOR expression",
    referenceCards: ["parity"],
    prompt:
      "For the same odd-parity function, select the simplest expression for f using XOR gates.",
    promptZh:
      "这题已经不再限制 K-map，而是直接问：如果允许你用 XOR gates，odd parity 的最简单表达式是什么。",
    bridge:
      "这里就应该从 '奇数个 1 输出 1' 直接联想到 XOR 链。Q4.2 的思路比 Q4.1 干净得多，因为 XOR 本来就是 parity 的天然语言。",
    quick: [
      "先回忆 2-input XOR 的含义。",
      "再把这种 odd/even 的判定扩展到 4 个输入。",
      "找那个最直接表达 odd parity 的 XOR 链。"
    ],
    extract: [
      "题目明确说 using XOR gates。",
      "目标是 simplest expression，不是普通 SOP。",
      "odd parity 与 XOR 的定义高度一致。"
    ],
    concept:
      "XOR 的输出恰好反映输入 1 的奇偶性，所以把四个输入串成 XOR 链，就是这题最自然也最短的表达方式。",
    formulas: [
      "x XOR y = 1 when inputs differ",
      "Cascaded XOR tracks odd/even count of 1s",
      "Odd parity of four inputs = A XOR B XOR C XOR D"
    ],
    plan: [
      "先回忆 2-input XOR 的 truth behavior。",
      "理解两个 XOR 再接一个 XOR，本质上是在持续更新奇偶性。",
      "把 A、B、C、D 依次串入 XOR 链。",
      "对照选项，排除把 XOR 和 AND/OR 混搭的干扰项。",
      "若不放心，可随手代一个奇数个 1 与一个偶数个 1 的例子验算。"
    ],
    hints: [
      "题目已经把你从 SOP 里放出来了，这时候就该拥抱 XOR。",
      "奇数个 1 是 1，偶数个 1 是 0，这正是 XOR 链在做的事。",
      "如果一个选项里突然出现 AND 或普通加号，它通常不是最自然的 parity 写法。"
    ],
    selfCheck: [
      "你的表达式是不是只用了 XOR？",
      "它对一个奇数个 1 的输入会输出 1 吗？",
      "它对一个偶数个 1 的输入会输出 0 吗？"
    ],
    pitfalls: [
      "把 XOR 和 OR 的直觉混在一起。",
      "以为必须分组乘起来才算多输入表达式。",
      "明明题目允许 XOR，却还执着走 SOP。"
    ],
    referenceSummary:
      "Q4.2 是这份作业里最值得记住的一句结论：odd parity function 最自然的写法就是四个输入的 XOR 链。",
    referenceChecklist: [
      "回忆 XOR 的定义。",
      "把奇偶性和 XOR 对上。",
      "选最直接的 XOR 链。"
    ]
  }
];

const state = loadState();

const nodes = {
  problemCount: document.getElementById("problemCount"),
  attemptedCount: document.getElementById("attemptedCount"),
  reviewCount: document.getElementById("reviewCount"),
  confidentCount: document.getElementById("confidentCount"),
  topicFilters: document.getElementById("topicFilters"),
  problemList: document.getElementById("problemList"),
  topicCards: document.getElementById("topicCards"),
  problemTitle: document.getElementById("problemTitle"),
  problemMeta: document.getElementById("problemMeta"),
  problemBridge: document.getElementById("problemBridge"),
  problemPromptZh: document.getElementById("problemPromptZh"),
  topicBadge: document.getElementById("topicBadge"),
  sectionBadge: document.getElementById("sectionBadge"),
  problemPrompt: document.getElementById("problemPrompt"),
  conceptText: document.getElementById("conceptText"),
  extractList: document.getElementById("extractList"),
  formulaList: document.getElementById("formulaList"),
  planList: document.getElementById("planList"),
  zhQuickList: document.getElementById("zhQuickList"),
  hintList: document.getElementById("hintList"),
  selfCheckList: document.getElementById("selfCheckList"),
  pitfallList: document.getElementById("pitfallList"),
  notesBox: document.getElementById("notesBox"),
  attemptedBtn: document.getElementById("attemptedBtn"),
  reviewBtn: document.getElementById("reviewBtn"),
  confidentBtn: document.getElementById("confidentBtn"),
  focusNextBtn: document.getElementById("focusNextBtn"),
  resetProgressBtn: document.getElementById("resetProgressBtn"),
  hintBtn: document.getElementById("hintBtn"),
  referenceBadge: document.getElementById("referenceBadge"),
  referenceSection: document.getElementById("referenceSection"),
  referenceTitle: document.getElementById("referenceTitle"),
  referenceSummary: document.getElementById("referenceSummary"),
  referenceChecklist: document.getElementById("referenceChecklist"),
  referenceCards: document.getElementById("referenceCards")
};

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      selectedId: parsed.selectedId || "Q1.1",
      topicFilter: parsed.topicFilter || "all",
      progress: parsed.progress || {}
    };
  } catch {
    return {
      selectedId: "Q1.1",
      topicFilter: "all",
      progress: {}
    };
  }
}

function saveState() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getProblemState(problemId) {
  if (!state.progress[problemId]) {
    state.progress[problemId] = {
      attempted: false,
      review: false,
      confident: false,
      hintsSeen: 0,
      notes: ""
    };
  }

  return state.progress[problemId];
}

function getVisibleProblems() {
  if (state.topicFilter === "all") {
    return problems;
  }

  return problems.filter((problem) => problem.topic === state.topicFilter);
}

function fillList(node, items) {
  node.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function renderTopicFilters() {
  nodes.topicFilters.innerHTML = "";

  topics.forEach((topic) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-btn";
    button.textContent = topic.label;

    if (topic.id === state.topicFilter) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      state.topicFilter = topic.id;
      const visibleProblems = getVisibleProblems();

      if (!visibleProblems.some((problem) => problem.id === state.selectedId)) {
        state.selectedId = visibleProblems[0]?.id || "Q1.1";
      }

      saveState();
      render();
    });

    nodes.topicFilters.appendChild(button);
  });
}

function renderProblemList() {
  nodes.problemList.innerHTML = "";

  getVisibleProblems().forEach((problem) => {
    const progress = getProblemState(problem.id);
    const topicLabel = topics.find((topic) => topic.id === problem.topic)?.label || "Topic";
    const card = document.createElement("button");
    card.type = "button";
    card.className = "problem-card";

    if (problem.id === state.selectedId) {
      card.classList.add("active");
    }

    card.innerHTML = `
      <div class="problem-card-header">
        <span class="problem-code">${problem.id}</span>
        <span class="problem-topic">${problem.section}</span>
      </div>
      <h3>${problem.title}</h3>
      <p>${topicLabel}</p>
      <p>${problem.bridge}</p>
      <div class="status-dots" aria-hidden="true">
        <span class="status-dot ${progress.attempted ? "on attempted" : ""}"></span>
        <span class="status-dot ${progress.review ? "on review" : ""}"></span>
        <span class="status-dot ${progress.confident ? "on confident" : ""}"></span>
      </div>
    `;

    card.addEventListener("click", () => {
      state.selectedId = problem.id;
      saveState();
      render();
    });

    nodes.problemList.appendChild(card);
  });
}

function renderTopicCards() {
  nodes.topicCards.innerHTML = "";

  topics
    .filter((topic) => topic.id !== "all")
    .forEach((topic) => {
      const card = document.createElement("article");
      card.className = "topic-card";
      card.innerHTML = `
        <h3>${topic.label}</h3>
        <p>${topic.summary}</p>
        <ul class="clean-list">
          ${topic.anchors.map((anchor) => `<li>${anchor}</li>`).join("")}
        </ul>
      `;
      nodes.topicCards.appendChild(card);
    });
}

function renderStats() {
  const progressEntries = problems.map((problem) => getProblemState(problem.id));
  nodes.problemCount.textContent = String(problems.length);
  nodes.attemptedCount.textContent = String(progressEntries.filter((entry) => entry.attempted).length);
  nodes.reviewCount.textContent = String(progressEntries.filter((entry) => entry.review).length);
  nodes.confidentCount.textContent = String(progressEntries.filter((entry) => entry.confident).length);
}

function syncFlagButton(button, isOn, label) {
  button.classList.toggle("is-on", isOn);
  button.textContent = isOn ? `${label}：已标记` : `标记为${label}`;
}

function renderReferencePanel(problem) {
  nodes.referenceBadge.textContent = problem.referenceBadge;
  nodes.referenceSection.textContent = problem.section;
  nodes.referenceTitle.textContent = problem.title;
  nodes.referenceSummary.textContent = problem.referenceSummary;
  fillList(nodes.referenceChecklist, problem.referenceChecklist);

  nodes.referenceCards.innerHTML = "";
  problem.referenceCards.forEach((cardId) => {
    const card = referenceCards[cardId];
    if (!card) {
      return;
    }

    const element = document.createElement("article");
    element.className = "reference-card";
    element.innerHTML = `
      <h4>${card.title}</h4>
      <ul class="clean-list">
        ${card.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
      </ul>
    `;
    nodes.referenceCards.appendChild(element);
  });
}

function renderCurrentProblem() {
  const problem = problems.find((item) => item.id === state.selectedId) || problems[0];
  const progress = getProblemState(problem.id);
  const topic = topics.find((item) => item.id === problem.topic);
  const hintsSeen = Math.max(progress.hintsSeen, 1);

  nodes.problemTitle.textContent = `${problem.id} - ${problem.title}`;
  nodes.problemMeta.textContent = "先用中文抓住这题的核心动作，再决定你是要自己推，还是最后再对照选项。";
  nodes.problemBridge.textContent = problem.bridge;
  nodes.problemPromptZh.textContent = problem.promptZh;
  nodes.topicBadge.textContent = topic?.label || "题型";
  nodes.sectionBadge.textContent = problem.section;
  nodes.problemPrompt.textContent = problem.prompt;
  nodes.conceptText.textContent = problem.concept;

  fillList(nodes.extractList, problem.extract);
  fillList(nodes.formulaList, problem.formulas);
  fillList(nodes.planList, problem.plan);
  fillList(nodes.zhQuickList, problem.quick);
  fillList(nodes.selfCheckList, problem.selfCheck);
  fillList(nodes.pitfallList, problem.pitfalls);

  nodes.hintList.innerHTML = "";
  problem.hints.slice(0, hintsSeen).forEach((hint, index) => {
    const hintCard = document.createElement("div");
    hintCard.className = "hint-card";
    hintCard.innerHTML = `<span class="hint-label">提示 ${index + 1}</span><div>${hint}</div>`;
    nodes.hintList.appendChild(hintCard);
  });

  nodes.notesBox.value = progress.notes || "";
  nodes.hintBtn.disabled = progress.hintsSeen >= problem.hints.length;
  syncFlagButton(nodes.attemptedBtn, progress.attempted, "已开始");
  syncFlagButton(nodes.reviewBtn, progress.review, "需复习");
  syncFlagButton(nodes.confidentBtn, progress.confident, "有把握");
  renderReferencePanel(problem);
}

function toggleFlag(flagName) {
  const progress = getProblemState(state.selectedId);
  progress[flagName] = !progress[flagName];
  saveState();
  render();
}

function revealHint() {
  const problem = problems.find((item) => item.id === state.selectedId) || problems[0];
  const progress = getProblemState(problem.id);
  progress.hintsSeen = Math.min(problem.hints.length, Math.max(progress.hintsSeen, 1) + 1);
  saveState();
  renderCurrentProblem();
}

function jumpToNextUnfinished() {
  const nextProblem = problems.find((problem) => !getProblemState(problem.id).confident) || problems[0];
  state.selectedId = nextProblem.id;

  if (state.topicFilter !== "all" && nextProblem.topic !== state.topicFilter) {
    state.topicFilter = "all";
  }

  saveState();
  render();
}

function resetProgress() {
  const confirmed = window.confirm("要清空这份 circuit homework 已保存的进度、提示展开状态和笔记吗？");
  if (!confirmed) {
    return;
  }

  state.progress = {};
  state.selectedId = "Q1.1";
  state.topicFilter = "all";
  saveState();
  render();
}

function wireEvents() {
  nodes.attemptedBtn.addEventListener("click", () => toggleFlag("attempted"));
  nodes.reviewBtn.addEventListener("click", () => toggleFlag("review"));
  nodes.confidentBtn.addEventListener("click", () => toggleFlag("confident"));
  nodes.hintBtn.addEventListener("click", revealHint);
  nodes.focusNextBtn.addEventListener("click", jumpToNextUnfinished);
  nodes.resetProgressBtn.addEventListener("click", resetProgress);
  nodes.notesBox.addEventListener("input", (event) => {
    const progress = getProblemState(state.selectedId);
    progress.notes = event.target.value;
    saveState();
  });
}

function render() {
  renderTopicFilters();
  renderProblemList();
  renderTopicCards();
  renderStats();
  renderCurrentProblem();
}

wireEvents();
render();

// ===== DRAFT translation (Simplified Chinese) of lessons/spotting-scams.js (cards + quiz) · NOT YET REVIEWED =====
// Machine-assisted draft written 6 Dec 2026 from the English level (facts checked against the Singapore Police Force
// Annual Scam and Cybercrime Brief 2025 and police advisories). The optional "Go deeper" card is not translated yet.
// Hidden: opens only at lesson.html?id=spotting-scams&lang=zh&draft.
// For the reviewer: ScamShield, Money Lock, Singpass and OTP are kept in English on purpose. Please replace scam-type
// names and "Add, Check, Tell" with the official Chinese wording used by SPF / ScamShield if it differs.
// Numbers are copied from the English level, not recalculated.

registerLesson({
  id: "spotting-scams",
  lang: "zh",
  title: "识别投资诈骗",

  cards: [
    {
      title: "诈骗在新加坡是个大问题",
      body: `
        <p>根据新加坡警察部队的数据，2025 年新加坡人因诈骗损失了约 <strong>9 亿 1300 万元</strong>。虽然比 2024 年的约 11 亿元少，但仍然是一笔巨款。</p>
        <p>骗子不只针对年长者。年轻人也常常成为目标，特别是通过求职、网购和投资。</p>`
    },
    {
      title: "最常见的诈骗",
      body: `
        <p>按案件数量计算，2025 年最常见的诈骗类型是：</p>
        <ul>
          <li><strong>电子商务诈骗：</strong>你付钱买东西，例如演唱会门票或收藏卡，但东西一直没到</li>
          <li><strong>网络钓鱼诈骗：</strong>假短信或假网站，偷取你的登录资料或卡号</li>
          <li><strong>求职诈骗：</strong>点赞或做简单任务就能“轻松赚钱”，但你得先付钱</li>
          <li><strong>投资诈骗：</strong>承诺高额、“保证”的回报</li>
          <li><strong>冒充政府官员诈骗：</strong>假警察、假金管局（MAS）或其他假官员，说你惹上了麻烦</li>
        </ul>`
    },
    {
      title: "危险信号",
      body: `
        <ul>
          <li><strong>制造紧迫感或恐惧：</strong>“马上行动，不然你会被逮捕”，或“只剩 2 个名额”</li>
          <li><strong>好得不像真的：</strong>零风险的高回报，或做简单任务就能轻松赚钱</li>
          <li><strong>索取机密资料：</strong>你的 OTP、Singpass 或银行登录资料</li>
          <li><strong>奇怪的付款要求：</strong>把钱转到“安全账户”、用加密货币或礼品卡付款，或先付钱才能得到工作</li>
          <li><strong>把你转到别的平台：</strong>转到 WhatsApp 或 Telegram，或叫你从链接安装应用程序</li>
        </ul>`
    },
    {
      title: "政府绝对不会做的事",
      body: `
        <p>新加坡政府官员，包括警察和金管局，<strong>绝对不会</strong>：</p>
        <ul>
          <li>要求你转账或交出钱、黄金或加密货币</li>
          <li>要求你透露银行登录资料</li>
          <li>要求你从非官方应用商店安装应用程序</li>
          <li>把你的电话转接给警察或其他政府官员</li>
        </ul>
        <p>如果自称官员的人做了以上任何一件事，那就是诈骗。马上挂电话。</p>`
    },
    {
      title: "添加、查证、告知（Add, Check, Tell）",
      body: `
        <ul>
          <li><strong>添加（ADD）</strong> ScamShield 应用程序和安全功能：双重认证、交易限额，以及银行的 <strong>Money Lock</strong>，把部分储蓄锁起来。</li>
          <li><strong>查证（CHECK）</strong>：通过官方渠道查看有没有诈骗迹象。拨打 24 小时 <strong>ScamShield 热线 1799</strong>，或问问你信任的人。</li>
          <li><strong>告知（TELL）</strong>当局、家人和朋友。如果钱已经转出去了，<strong>马上</strong>打电话给银行。</li>
        </ul>`
    }
  ],

  quiz: [
    {
      q: "有人打电话来，说自己是警察，要你把储蓄转到“安全账户”配合调查。这是什么？",
      options: [
        "正常的警方程序",
        "诈骗：警察绝对不会要求你转账",
        "如果对方知道你的名字就没问题",
        "如果号码看起来是本地的就没问题"
      ],
      answer: 1,
      explain: "政府官员，包括警察，绝对不会要求你转账。挂断电话，拨打 1799 查证。"
    },
    {
      q: "以下哪一项是典型的求职诈骗迹象？",
      options: [
        "和人事部进行正式面试",
        "做简单任务先拿到钱，接着被要求付钱来“解锁”更高收入",
        "一份书面雇佣合约",
        "一个有实体地址的公司网站"
      ],
      answer: 1,
      explain: "真正的工作是付钱给你。如果要先付钱才能赚钱，那就是诈骗。"
    },
    {
      q: "一条短信要你提供银行 OTP 来“验证户头”。你应该怎么做？",
      options: [
        "赶快发过去，免得户头被冻结",
        "绝对不要给：真正的银行或机构不会向你要 OTP",
        "如果短信有银行标志才给",
        "回复叫对方打电话给你"
      ],
      answer: 1,
      explain: "OTP 是打开你户头的钥匙。标志和来电显示都可以造假，所以绝对不要透露。"
    },
    {
      q: "新加坡 24 小时 ScamShield 热线号码是多少？",
      options: ["999", "1799", "1800 123 4567", "995"],
      answer: 1,
      explain: "拨打 1799 查证某件事是不是诈骗。需要警方紧急协助，请拨 999。"
    },
    {
      q: "你发现自己刚把钱转给了骗子。第一件要做的事是什么？",
      options: [
        "等几天，看对方会不会把钱还回来",
        "马上打电话给银行，然后报警",
        "再转钱去“解锁”退款",
        "删掉聊天记录，当作没发生"
      ],
      answer: 1,
      explain: "速度很重要。银行也许能拦截或追踪这笔转账。然后去报警。"
    }
  ],

  sources: [
    { title: "SPF: Annual Scam and Cybercrime Brief 2025", url: "https://www.police.gov.sg/-/media/SPF/Advisories/Scams/Annual-Scam-and-Cybercrime-Brief-2025.pdf" },
    { title: "SPF: Advisory on government officials impersonation scams (Jul 2026)", url: "https://www.police.gov.sg/media-hub/news/2026/07/20260719_police_advisory_on_government_officials_impersonation_scams_involving_telephone_numbers" },
    { title: "SPF & MAS: Joint advisory on impersonation scams (Money Lock)", url: "https://www.police.gov.sg/media-hub/news/2024/20241130_joint_advisory_on_rise_in_government_official_impersonation_scam" },
    { title: "ScamShield", url: "https://www.scamshield.gov.sg" }
  ]
});

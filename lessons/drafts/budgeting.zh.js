// ===== DRAFT translation (Simplified Chinese) of lessons/budgeting.js · NOT YET REVIEWED =====
// Machine-assisted draft written 6 Dec 2026 from the English level (facts checked against CPF Board 2026 rates and the
// National Youth Council budgeting guide). Hidden: opens only at lesson.html?id=budgeting&lang=zh&draft.
// For the reviewer: please check tone (plain, friendly, for 16–25-year-olds), Singapore usage, and these terms:
// 公积金 (CPF), 实得工资 (take-home pay), 总薪金 (gross salary), 长期指示 (standing instruction).
// Numbers are copied from the English level, not recalculated.

registerLesson({
  id: "budgeting",
  lang: "zh",
  title: "需要、想要与预算",

  cards: [
    {
      title: "预算就是你的金钱计划",
      body: `
        <p>预算就是在每个月开始<strong>之前</strong>，先决定钱要花在哪里。没有预算，钱往往会花在各种小东西上，到头来重要的事情反而没钱了。</p>
        <p>做预算不是叫你一分钱都不花，而是有目的地花钱，让你今天过得开心，<strong>明天</strong>也不用担心。</p>`
    },
    {
      title: "从实得工资算起",
      body: `
        <p>在新加坡，如果你是 55 岁或以下的公民，月薪超过 $750，你的工资在进入银行户头之前，会先扣除 <strong>20% 存入公积金</strong>。雇主还会另外再缴 17%。</p>
        <p>所以，做预算时要用真正进到户头的钱，而不是聘书上写的数字。</p>
        <ul>
          <li>总薪金：$3,000</li>
          <li>你的公积金（20%）：−$600</li>
          <li>实得工资：<strong>$2,400</strong></li>
        </ul>`
    },
    {
      title: "需要和想要",
      body: `
        <p><strong>需要</strong>是没有它就很难生活或工作的东西：食物、上班的交通费、手机账单、房租或住房开销、保险。</p>
        <p><strong>想要</strong>能让生活更好，但可以省掉：珍珠奶茶、不搭地铁改叫 Grab、新球鞋、串流订阅、出国旅行。</p>
        <p>简单测试一下：<em>“如果这个月不买这个，会有什么问题吗？”</em>如果不会，那就是想要。有些东西两者都是：吃饭是需要，但一顿 $40 的晚餐大多是想要。</p>`
    },
    {
      title: "50/30/20 法则",
      body: `
        <p>一个简单的起点，是把实得工资分成三份：</p>
        <ul>
          <li><strong>50% 用在需要</strong></li>
          <li><strong>30% 用在想要</strong></li>
          <li><strong>20% 存起来</strong>（先存紧急备用金，再存目标和投资）</li>
        </ul>
        <p>以 $2,400 来算，就是 $1,200 用在需要，$720 用在想要，$480 存起来。</p>
        <p>这只是参考，不是硬性规定。跟父母同住？你可能可以存超过 20%。生活有变化时，每几个月检讨一次。</p>`
    },
    {
      title: "先付钱给自己",
      body: `
        <p>最有用的习惯：<strong>发薪日</strong>一到，还没花钱之前，就先把储蓄转出去。很多银行可以设定长期指示，每个月自动转一笔固定的钱。</p>
        <p>如果等到月底才存“剩下的钱”，通常什么都不剩。</p>
        <p>接着，记录一个月的开销。大多数人都会惊讶，原来钱都花到这些地方去了。</p>`
    }
  ],

  quiz: [
    {
      q: "你 22 岁，每月总薪金是 $3,000。做预算时，大约应该用多少钱来算？",
      options: ["$3,000", "$2,400", "$3,510", "$1,500"],
      answer: 1,
      explain: "20%（$600）会先存入公积金，所以大约 $2,400 进到你的银行户头。做预算一定要用实得工资。"
    },
    {
      q: "以下哪一项是想要，而不是需要？",
      options: ["每月的手机账单", "上班的地铁车资", "因为不想等巴士而叫的 Grab", "一个星期的日常杂货"],
      answer: 2,
      explain: "上班是需要，但选择叫 Grab 而不搭巴士是想要。比较便宜的方式一样能让你到公司。"
    },
    {
      q: "按照 50/30/20 法则，$2,000 的实得工资中，有多少应该存起来？",
      options: ["$200", "$600", "$400", "$1,000"],
      answer: 2,
      explain: "$2,000 的 20% 是 $400。另外 $1,000（50%）用在需要，$600（30%）用在想要。"
    },
    {
      q: "“先付钱给自己”是什么意思？",
      options: [
        "发薪日买点好东西犒赏自己",
        "一拿到薪水，还没花钱之前就先把钱转去储蓄",
        "月底把剩下的钱存起来",
        "先还朋友的钱，再付账单"
      ],
      answer: 1,
      explain: "先存钱，最好是自动转账，储蓄才会真的发生。存“剩下的钱”通常等于没存。"
    },
    {
      q: "你的需要占了实得工资的 65%。最合理的做法是什么？",
      options: [
        "放弃做预算，反正对你没用",
        "借钱来满足想要",
        "完全停止储蓄",
        "调整比例：看看哪些需要可以省一点，并减少想要"
      ],
      answer: 3,
      explain: "50/30/20 只是起点。如果需要比较多，就调整其他部分并想办法省钱，但每个月还是要存一些。"
    }
  ],

  sources: [
    { title: "CPF Board: CPF contribution rates in 2026", url: "https://www.cpf.gov.sg/member/infohub/news/news-releases/cpf-related-changes-taking-place-in-2026-what-you-need-to-know" },
    { title: "National Youth Council: How to budget based on needs vs wants", url: "https://discover.nyc.gov.sg/finlit/Life-Hacks/Money-Management/How-to-budget-based-on-needs-vs-wants" }
  ]
});

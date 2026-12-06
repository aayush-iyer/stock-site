// ===== Level 12 · Protecting yourself: How much insurance do you need? =====
// Facts checked against the MAS / MoneySense Basic Financial Planning Guide (Oct 2023), MoneySense's fresh-entrant
// example and CPF Board. Coverage examples calculated in code.
// "Go deeper" card checked 6 Dec 2026 against MoneySense (Buying life insurance online: DPI, compareFIRST, honest
// disclosure, 14-day free look; Interpreting your insurance documents: free look starts on receipt, review every
// two to three years).

registerLesson({
  id: "insurance-how-much",

  cards: [
    {
      title: "Start with what you'd lose",
      body: `
        <p>The right amount of insurance depends on what would happen to your money, and the people who rely on you, if something went wrong.</p>
        <ul>
          <li>Who depends on your income? Parents, a partner, kids?</li>
          <li>What debts would be left? A home loan, for example?</li>
          <li>How long would your family need support?</li>
        </ul>
        <p>Someone supporting a family usually needs a lot more cover than a single person with no dependants.</p>`
    },
    {
      title: "Two rules of thumb",
      body: `
        <p>Singapore's Basic Financial Planning Guide, from MAS and the financial industry, suggests coverage of:</p>
        <ul>
          <li><strong>9× your annual income</strong> for death and total permanent disability (TPD)</li>
          <li><strong>4× your annual income</strong> for critical illness</li>
        </ul>
        <p>They're starting points, not exact targets. Your real needs may be higher or lower.</p>`
    },
    {
      title: "Working it out",
      body: `
        <p>Say you earn <strong>$2,500 a month</strong>, which is $30,000 a year:</p>
        <ul>
          <li>Death and TPD: 9 × $30,000 = <strong>$270,000</strong></li>
          <li>Critical illness: 4 × $30,000 = <strong>$120,000</strong></li>
        </ul>
        <p>Count what you <strong>already have</strong> towards these, such as the Dependants' Protection Scheme from CPF or insurance from your employer, and only fill the gap.</p>`
    },
    {
      title: "Don't over-insure either",
      body: `
        <p>Insurance protects you, but premiums that are too high leave nothing for savings and investing.</p>
        <p>The guide suggests spending <strong>at most 15% of your take-home pay</strong> on insurance protection. On $2,000 take-home pay, that's no more than <strong>$300 a month</strong>.</p>
        <p>Bundled products like whole life insurance can cost more than 15%, because part of what you pay goes into savings or investments, not just protection.</p>`
    },
    {
      title: "Review it as life changes",
      body: `
        <ul>
          <li>Check your cover at big life events: a new job, marriage, a home, children.</li>
          <li>Avoid paying twice for the same thing across overlapping policies.</li>
          <li>Never buy a policy you don't understand. Ask questions, and compare on <strong>compareFIRST</strong>.</li>
          <li>Your emergency fund still matters: it covers the smaller shocks insurance doesn't.</li>
        </ul>`
    }
  ],

  quiz: [
    {
      q: "What does the Basic Financial Planning Guide suggest for death and total permanent disability cover?",
      options: ["1× annual income", "4× annual income", "9× annual income", "20× annual income"],
      answer: 2,
      explain: "The guide suggests 9× annual income for death and TPD, and 4× annual income for critical illness."
    },
    {
      q: "You earn $40,000 a year. Roughly how much critical illness cover does the 4× rule suggest?",
      options: ["$40,000", "$160,000", "$360,000", "$4,000"],
      answer: 1,
      explain: "4 × $40,000 = $160,000. It's a starting point, so adjust it for your own situation."
    },
    {
      q: "Your take-home pay is $3,000 a month. What's the most the guide suggests spending on insurance protection?",
      options: ["$150 a month", "$300 a month", "$450 a month", "$1,000 a month"],
      answer: 2,
      explain: "At most 15% of take-home pay: 15% × $3,000 = $450 a month."
    },
    {
      q: "Who usually needs the MOST life insurance?",
      options: [
        "A single person with no debts and no dependants",
        "A parent supporting young children and paying a home loan",
        "A retiree with no dependants",
        "A student with no income"
      ],
      answer: 1,
      explain: "Life insurance replaces income for people who depend on you. More dependants and debts mean more cover is needed."
    },
    {
      q: "You already have $70,000 of cover from the Dependants' Protection Scheme. What's the smart way to use the 9× rule?",
      options: [
        "Ignore DPS and buy the full 9× amount on top",
        "Count DPS towards the target and only cover the gap",
        "Cancel DPS",
        "DPS means you need no other cover"
      ],
      answer: 1,
      explain: "Count existing cover, like DPS or employer insurance, towards your target so you only pay for the protection you're missing."
    }
  ],

  deeper: {
    checked: "2026-12-06",
    title: "How to compare insurance policies",
    teaser: "Using compareFIRST, buying with or without an adviser, the documents to read, and your 14-day free look. About 3 minutes.",
    body: `
      <p><strong>1. Compare on compareFIRST</strong></p>
      <p><strong>compareFIRST</strong> (comparefirst.sg) lists the life insurance products sold to the public in Singapore, so you can compare features and premiums side by side. It only gives information: it doesn't sell anything.</p>
      <p><strong>2. With an adviser, or without?</strong></p>
      <ul>
        <li><strong>With a financial adviser representative:</strong> they look at your goals, needs and situation before recommending a policy, and must check it suits you.</li>
        <li><strong>Direct Purchase Insurance (DPI):</strong> simpler term and whole life policies you buy yourself, often online, with no advice. They're priced without distribution costs, so premiums are lower than comparable policies. But you have to judge for yourself whether it suits you.</li>
      </ul>
      <p><strong>3. Read the documents before you sign</strong></p>
      <ul>
        <li>The <strong>product summary</strong> and <strong>policy illustration</strong>: what's covered, for how long, and what's <strong>excluded</strong>.</li>
        <li><strong>Sum assured:</strong> how much is paid out if the insured event happens.</li>
        <li><strong>Guaranteed or not?</strong> Some benefits and cash values aren't guaranteed.</li>
        <li><strong>Leaving early:</strong> you may get back less than you paid, or nothing, if you cancel later.</li>
        <li><strong>Answer health questions honestly.</strong> Hiding a condition could mean your policy is voided just when you need it.</li>
      </ul>
      <p><strong>4. Changed your mind? Use the free look</strong></p>
      <p>All life insurers give a <strong>14-day free-look period</strong>, starting from the day you receive your policy documents. If you cancel within it, you get your premiums back, minus any medical and other costs the insurer has paid.</p>
      <p><strong>5. Keep it up to date</strong></p>
      <p>MoneySense suggests reviewing your cover every two to three years, or when life changes, like marriage, a first home or a child. Keep a simple list of your policies, what they cover and when they end.</p>
      <p>This explains how to compare. It isn't advice on which policy or insurer to choose.</p>`,
    sources: [
      { title: "MoneySense: Buying life insurance online", url: "https://www.moneysense.gov.sg/buying-life-insurance-online/" },
      { title: "MoneySense: Interpreting your insurance documents", url: "https://www.moneysense.gov.sg/interpreting-your-insurance-documents/" },
      { title: "compareFIRST: compare life insurance products", url: "https://www.comparefirst.sg" }
    ]
  },

  sources: [
    { title: "MAS: Basic Financial Planning Guide (Oct 2023)", url: "https://www.mas.gov.sg/-/media/mas/news/media-releases/2023/basic-financial-planning-guide-7-oct-2023.pdf" },
    { title: "MoneySense: Basic Financial Planning Guide for fresh entrants", url: "https://www.moneysense.gov.sg/basic-financial-planning-guide-for-fresh-entrants-to-the-workforce/" },
    { title: "CPF Board: Guide to your healthcare insurance coverage", url: "https://www.cpf.gov.sg/member/infohub/educational-resources/guide-to-your-healthcare-insurance-coverage" },
    { title: "compareFIRST: compare life insurance products", url: "https://www.comparefirst.sg" }
  ]
});
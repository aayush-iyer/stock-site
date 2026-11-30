// ===== Level 30 · Singapore money: CPF for housing and retirement =====
// Facts checked against CPF Board (housing refunds with accrued interest; retirement sums and CPF LIFE payouts for
// members turning 55 in 2026; HDB concessionary rate). Example calculated in code.

registerLesson({
  id: "cpf-housing-retirement",

  cards: [
    {
      title: "Using CPF to buy a home",
      body: `
        <p>Most Singaporeans use their <strong>Ordinary Account (OA)</strong> to help pay for a home, for the downpayment and the monthly loan instalments.</p>
        <p>It makes buying a home much easier on your monthly cash. But the money doesn't disappear: it's effectively <strong>borrowed from your own retirement savings</strong>.</p>`
    },
    {
      title: "The catch: refund with accrued interest",
      body: `
        <p>When you sell your home, you must <strong>refund the CPF you used, plus accrued interest</strong> into your CPF account. Accrued interest is what that money would have earned if it had stayed in your OA.</p>
        <ul>
          <li>Use $100,000 of OA savings → sell 10 years later</li>
          <li>Refund about <strong>$128,000</strong> to your CPF, at 2.5% a year</li>
        </ul>
        <p>That comes out of your sale proceeds. It goes back into <strong>your</strong> CPF, but it means less cash in hand.</p>`
    },
    {
      title: "HDB loan or bank loan?",
      body: `
        <ul>
          <li><strong>HDB housing loan:</strong> currently <strong>2.6%</strong> a year (0.1% above the OA rate), and steady</li>
          <li><strong>Bank loan:</strong> can be cheaper or more expensive than HDB, depending on market rates, and the rate can change</li>
        </ul>
        <p>Whatever you choose, remember the more OA you use for housing, the less is left growing for retirement.</p>`
    },
    {
      title: "Retirement sums",
      body: `
        <p>At 55, CPF sets aside savings in your <strong>Retirement Account</strong>. For people turning 55 in 2026, the targets are:</p>
        <ul>
          <li><strong>Basic Retirement Sum:</strong> $110,200 → about <strong>$950</strong> a month from 65</li>
          <li><strong>Full Retirement Sum:</strong> $220,400 → about <strong>$1,780</strong> a month from 65</li>
          <li><strong>Enhanced Retirement Sum:</strong> $440,800 → about <strong>$3,440</strong> a month from 65</li>
        </ul>
        <p>These sums go up each year for later groups, to keep up with rising costs.</p>`
    },
    {
      title: "CPF LIFE: income for life",
      body: `
        <p>Your Retirement Account savings join <strong>CPF LIFE</strong>, which pays you a <strong>monthly income for as long as you live</strong>, however long that is. That protects you from outliving your savings.</p>
        <p>The more you have at 55 (and the longer it compounds), the higher your payouts. Starting work, saving steadily and not over-using your OA for housing all help your future self.</p>`
    }
  ],

  quiz: [
    {
      q: "You used $50,000 of CPF OA to buy a flat and sell it years later. What must you refund to your CPF?",
      options: [
        "Nothing",
        "Only the $50,000",
        "The $50,000 plus accrued interest",
        "Half of the $50,000"
      ],
      answer: 2,
      explain: "You refund the principal you used plus accrued interest, which is what it would have earned in your OA."
    },
    {
      q: "Where does your CPF housing refund go?",
      options: [
        "To the government",
        "Back into your own CPF account",
        "To the bank",
        "To HDB"
      ],
      answer: 1,
      explain: "It goes back into your CPF (mainly your OA if you're below 55). It's still your money, just not cash in hand."
    },
    {
      q: "What's the HDB concessionary loan interest rate currently?",
      options: ["0.1%", "2.6%", "4%", "8%"],
      answer: 1,
      explain: "The HDB loan rate is 0.1% above the CPF OA rate of 2.5%, so currently 2.6% a year."
    },
    {
      q: "For people turning 55 in 2026, what's the Full Retirement Sum?",
      options: ["$110,200", "$220,400", "$440,800", "$1,000,000"],
      answer: 1,
      explain: "The FRS is $220,400, which gives about $1,780 a month from 65 under CPF LIFE."
    },
    {
      q: "What's the main benefit of CPF LIFE?",
      options: [
        "A lump sum you must spend by 70",
        "Monthly payouts for as long as you live",
        "Free housing",
        "Guaranteed stock market returns"
      ],
      answer: 1,
      explain: "CPF LIFE pays a monthly income for life, so you can't outlive your retirement savings."
    }
  ],

  sources: [
    { title: "CPF Board: Sales proceeds after selling your home", url: "https://cpf.gov.sg/member/infohub/educational-resources/sales-proceeds-after-selling-your-home" },
    { title: "CPF Board: What is the CPF retirement sum?", url: "https://www.cpf.gov.sg/member/infohub/educational-resources/what-is-the-cpf-retirement-sum" },
    { title: "CPF Board: How much CPF payouts can I get every month?", url: "https://www.cpf.gov.sg/service/article/how-much-cpf-payouts-can-i-get-every-month" },
    { title: "CPF Board: Interest rates and HDB concessionary rate (2026)", url: "https://www.cpf.gov.sg/member/infohub/news/news-releases/cpf-interest-rates-from-1-january-to-31-march-2026-and-basic-healthcare-sum-for-2026" }
  ]
});
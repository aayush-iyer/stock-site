// ===== Level 29 · Singapore money: CPF basics =====
// Facts checked against CPF Board (2026 contribution and allocation rates; CPF interest rates 2026; 4% SMRA floor
// extended to 31 Dec 2027). Example calculated in code.
// "Go deeper" card checked 6 Dec 2026 against CPF Board (Top up to enjoy higher retirement payouts: irreversible,
// Retirement dashboard; cash top-up tax relief $8,000 + $8,000; Investing your CPF savings: $20,000 OA / $40,000 SA
// set aside, SAQ, "only invest if confident of earning more than the CPF interest").

registerLesson({
  id: "cpf-basics",

  cards: [
    {
      title: "What is CPF?",
      body: `
        <p>The <strong>Central Provident Fund (CPF)</strong> is Singapore's compulsory savings scheme. Part of your pay, plus extra from your employer, goes into your own CPF accounts every month.</p>
        <p>It's <strong>your money</strong>, set aside for three big needs: <strong>retirement</strong>, <strong>housing</strong> and <strong>healthcare</strong>.</p>`
    },
    {
      title: "How much goes in",
      body: `
        <p>If you're 55 or below and earn more than $750 a month, in 2026:</p>
        <ul>
          <li><strong>You</strong> contribute <strong>20%</strong> of your wage</li>
          <li><strong>Your employer</strong> adds <strong>17%</strong></li>
          <li>Total: <strong>37%</strong> of your wage each month</li>
        </ul>
        <p>On a $3,000 salary, that's <strong>$1,110</strong> a month into your CPF: $600 from you and $510 from your employer.</p>`
    },
    {
      title: "Your three accounts",
      body: `
        <ul>
          <li><strong>Ordinary Account (OA):</strong> housing, plus some education and investment uses</li>
          <li><strong>Special Account (SA):</strong> retirement</li>
          <li><strong>MediSave Account (MA):</strong> healthcare and approved medical insurance like MediShield Life</li>
        </ul>
        <p>If you're 35 or below, the 37% is split about <strong>23% to OA</strong>, <strong>6% to SA</strong> and <strong>8% to MediSave</strong>. More shifts towards SA and MediSave as you get older.</p>`
    },
    {
      title: "CPF earns safe interest",
      body: `
        <ul>
          <li><strong>OA:</strong> at least <strong>2.5%</strong> a year</li>
          <li><strong>SA and MediSave:</strong> at least <strong>4%</strong> a year (this floor has been extended to the end of 2027)</li>
          <li>If you're below 55, you get an <strong>extra 1%</strong> on the first $60,000 of your combined balances (up to $20,000 of it from your OA)</li>
        </ul>
        <p>These rates are set by the government and reviewed every quarter. With compounding over decades, they add up to a lot, with very little risk.</p>`
    },
    {
      title: "Later in life",
      body: `
        <p>At <strong>55</strong>, a <strong>Retirement Account</strong> is created and your SA closes, with savings moving into it to build your retirement sum.</p>
        <p>From <strong>65</strong>, <strong>CPF LIFE</strong> pays you a monthly income for as long as you live.</p>
        <p>You'll learn how CPF is used for housing and retirement in the next level.</p>`
    }
  ],

  quiz: [
    {
      q: "You're 24 and earn $2,500 a month. How much goes into your CPF each month in total?",
      options: ["$500", "$425", "$925", "$2,500"],
      answer: 2,
      explain: "37% of $2,500 = $925: $500 from you (20%) and $425 from your employer (17%)."
    },
    {
      q: "Which CPF account is mainly used for housing?",
      options: ["Ordinary Account", "Special Account", "MediSave Account", "Retirement Account"],
      answer: 0,
      explain: "The Ordinary Account is mainly for housing, plus some education and investment uses."
    },
    {
      q: "What does MediSave pay for?",
      options: [
        "Holidays",
        "Healthcare costs and approved medical insurance premiums",
        "Buying shares",
        "Your monthly phone bill"
      ],
      answer: 1,
      explain: "MediSave helps with healthcare costs and pays premiums for schemes like MediShield Life."
    },
    {
      q: "What's the minimum interest rate on Special Account and MediSave savings, which the government has extended to the end of 2027?",
      options: ["1%", "2.5%", "4%", "10%"],
      answer: 2,
      explain: "SA, MediSave and Retirement Account savings earn at least 4% a year. The OA earns at least 2.5%."
    },
    {
      q: "What does CPF LIFE do?",
      options: [
        "Gives you a one-time bonus at 21",
        "Pays you a monthly income for life from age 65",
        "Lets you withdraw everything at 30",
        "Covers your phone insurance"
      ],
      answer: 1,
      explain: "CPF LIFE turns your retirement savings into monthly payouts that last as long as you live."
    }
  ],

  deeper: {
    checked: "2026-12-06",
    title: "How to check your CPF, and what you can do with it",
    teaser: "Where to see your balances, how top-ups work, and the rules for investing CPF savings. About 3 minutes.",
    body: `
      <p><strong>1. Check your accounts</strong></p>
      <ul>
        <li>Log in to the <strong>CPF website</strong> (my cpf digital services) or the <strong>CPF Mobile app</strong> with your <strong>Singpass</strong>.</li>
        <li>See your OA, SA and MediSave balances, and check that your employer's contributions are coming in each month.</li>
        <li>Never share your Singpass details. CPF Board's real website ends in <strong>cpf.gov.sg</strong>.</li>
      </ul>
      <p><strong>2. Topping up for retirement</strong></p>
      <ul>
        <li>You can add your own cash to your <strong>Special Account</strong> (or Retirement Account from 55), or move money from your OA to your SA. Both then earn the higher SA interest (at least 4% a year for now).</li>
        <li><strong>Tax relief:</strong> cash top-ups to your own SA/RA can cut your taxable income by up to <strong>$8,000</strong> a year, plus up to another $8,000 for topping up your parents', grandparents', spouse's or siblings' accounts. CPF transfers from your OA don't get tax relief.</li>
        <li><strong>The catch:</strong> top-ups are <strong>irreversible</strong>. The money is kept for monthly payouts in retirement and can't be taken out for anything else, like a home or an emergency.</li>
        <li>Your <strong>Retirement dashboard</strong> on the CPF website shows how much you can top up and how much tax relief you have left.</li>
      </ul>
      <p><strong>3. Investing your CPF savings</strong></p>
      <ul>
        <li>Under the <strong>CPF Investment Scheme</strong>, you can invest OA savings above the first <strong>$20,000</strong>, and SA savings above the first <strong>$40,000</strong>, once you're 18 and have done a short self-awareness questionnaire.</li>
        <li>CPF Board's own advice: only invest your CPF savings if you're confident of earning <strong>more than the CPF interest</strong>, after fees, since CPF interest comes with very little risk.</li>
      </ul>
      <p>Before topping up or investing, CPF Board suggests thinking about your finances and goals first, such as whether you'll pay for a home with your OA savings or with cash. And keep your emergency fund in cash you can reach.</p>`,
    sources: [
      { title: "CPF Board: Top up to enjoy higher retirement payouts", url: "https://www.cpf.gov.sg/member/growing-your-savings/saving-more-with-cpf/top-up-to-enjoy-higher-retirement-payouts" },
      { title: "CPF Board: How much tax relief can I enjoy when I make cash top-ups?", url: "https://www.cpf.gov.sg/service/article/how-much-tax-relief-can-i-enjoy-when-i-make-cash-top-ups" },
      { title: "CPF Board: Investing your CPF savings", url: "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings" }
    ]
  },

  sources: [
    { title: "CPF Board: CPF-related changes in 2026", url: "https://www.cpf.gov.sg/member/infohub/news/news-releases/cpf-related-changes-taking-place-in-2026-what-you-need-to-know" },
    { title: "CPF Board: CPF allocation rates", url: "https://www.cpf.gov.sg/service/article/what-are-the-cpf-allocation-rates" },
    { title: "CPF Board: What are the CPF interest rates?", url: "https://www.cpf.gov.sg/interestrate" },
    { title: "CPF Board: 4% floor extended to 31 December 2027", url: "https://www.cpf.gov.sg/member/infohub/news/news-releases/government-extends-4-per-cent-interest-rate-floor-on-special-medisave-and-retirement-account-monies-until-31-december-2027" }
  ]
});
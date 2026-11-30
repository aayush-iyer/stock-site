// ===== Level 7 · Borrowing and credit: Credit cards =====
// Facts checked against MAS (Issuing credit cards; unsecured credit rules), MAS MoneySense (Managing debt)
// and a major Singapore bank's published card rates and fees (DBS, 2026). Payoff example simulated in code.

registerLesson({
  id: "credit-cards",

  cards: [
    {
      title: "A credit card is a short-term loan",
      body: `
        <p>When you pay by credit card, the bank pays the shop and you pay the bank back later. Each month you get a <strong>statement</strong> showing what you owe and a <strong>due date</strong>.</p>
        <p>Pay the <strong>full statement balance</strong> by the due date and you usually pay <strong>no interest at all</strong>. Used this way, a credit card is free and can even earn you rewards.</p>`
    },
    {
      title: "The minimum payment trap",
      body: `
        <p>Your statement shows a small <strong>minimum payment</strong>, often 3% of the balance or $50, whichever is higher. Paying only that keeps your account in good standing, but the rest is charged interest of around <strong>27–28% a year</strong>.</p>
        <p>Worse, once you don't pay in full, interest is usually charged on each purchase <strong>from the day you made it</strong>.</p>
        <ul>
          <li>$3,000 balance, paying only the minimum: more than <strong>10 years</strong> to clear and over <strong>$5,000 in interest</strong></li>
          <li>Same $3,000, paying $300 a month: cleared in about <strong>a year</strong>, around $450 in interest</li>
        </ul>`
    },
    {
      title: "Fees to avoid",
      body: `
        <ul>
          <li><strong>Late payment fee:</strong> often around $100 if you miss even the minimum payment, and your interest rate can go up too.</li>
          <li><strong>Cash advance:</strong> taking cash out with a credit card costs a fee (e.g. 8% of the amount) <strong>plus</strong> interest from day one. Avoid it.</li>
          <li><strong>Annual fee</strong> and <strong>overseas transaction fees</strong>: check them before you sign up.</li>
        </ul>
        <p>Easy fix: set up a <strong>GIRO</strong> or auto-payment for the <strong>full</strong> balance so you never miss a due date.</p>`
    },
    {
      title: "Rules that protect you in Singapore",
      body: `
        <p>MAS sets rules so people don't borrow beyond their means:</p>
        <ul>
          <li>You need an annual income of at least <strong>$30,000</strong> (if you're 55 or below) to get a credit card. Banks usually also require you to be at least 21.</li>
          <li>For incomes of $30,000 to under $120,000, your total card and unsecured credit limit is capped at <strong>4 months' income</strong>.</li>
          <li>If your unsecured debt is more than <strong>12 times</strong> your monthly income for 3 months in a row, you can't get more credit and your existing credit lines are suspended.</li>
        </ul>`
    },
    {
      title: "Use it like a debit card",
      body: `
        <p>The golden rule: <strong>only spend what you already have</strong> in your bank account, then pay the full balance every month.</p>
        <ul>
          <li>Rewards and cashback are nice, but tiny compared with 27% interest.</li>
          <li>Never spend more just to hit a rewards target.</li>
          <li>If you already carry a balance, pay off the card with the <strong>highest interest</strong> first and stop using it until it's cleared.</li>
        </ul>`
    }
  ],

  quiz: [
    {
      q: "How can you use a credit card without paying any interest?",
      options: [
        "Pay the minimum payment every month",
        "Pay the full statement balance by the due date",
        "Only use it overseas",
        "Pay half the balance each month"
      ],
      answer: 1,
      explain: "Paying the full statement balance on time usually means no interest. Anything less and interest kicks in, often from the date of each purchase."
    },
    {
      q: "Your statement balance is $2,000. The minimum payment is $60. You pay $60. What happens?",
      options: [
        "You're all done, no more charges",
        "The remaining balance is charged interest, often around 27% a year",
        "The bank cancels your card",
        "The rest is forgiven"
      ],
      answer: 1,
      explain: "Paying the minimum avoids a late fee, but interest is charged on what's left. That's how small balances grow into big debts."
    },
    {
      q: "Why is a credit card cash advance a bad idea?",
      options: [
        "It's illegal in Singapore",
        "You pay a fee plus interest starting immediately",
        "It lowers your salary",
        "ATMs don't accept credit cards"
      ],
      answer: 1,
      explain: "Cash advances charge a fee (often a % of the amount) and interest from day one, with no interest-free period."
    },
    {
      q: "What's the minimum annual income MAS requires for a credit card if you're 55 or below?",
      options: ["$10,000", "$20,000", "$30,000", "$60,000"],
      answer: 2,
      explain: "MAS sets the minimum at $30,000 a year for people aged 55 and below, so cards only go to people with enough income to repay."
    },
    {
      q: "What's the simplest habit to avoid late fees and interest?",
      options: [
        "Check your card balance once a year",
        "Set up GIRO or auto-payment for the full statement balance",
        "Get more credit cards so you have backups",
        "Only pay when you get a reminder letter"
      ],
      answer: 1,
      explain: "Automatic full payment means you never miss a due date and never pay interest, as long as you only spend what you have."
    }
  ],

  sources: [
    { title: "MAS: Issuing credit cards", url: "https://www.mas.gov.sg/regulation/explainers/issuing-credit-cards" },
    { title: "MAS: Minimum income requirement for credit cards", url: "https://www.mas.gov.sg/news/letters-to-editor/2016/response-to-review-minimum-salary-requirement-for-credit-cards" },
    { title: "MoneySense: Managing debt, what can you do?", url: "https://moneysense.gov.sg/managing-debt-what-can-you-do" },
    { title: "Example card fees: DBS credit card rates and fees", url: "https://www.dbs.com.sg/personal/support/card-charges-and-fees-finance-charge.html" }
  ]
});
// ===== Level 9 · Borrowing and credit: Understanding loan rates =====
// Facts checked against MAS MoneySense (Costs of borrowing: flat rate, monthly rest and EIR) and CPF Board
// (HDB concessionary rate, 2026). Loan examples calculated in code.

registerLesson({
  id: "loan-rates",

  cards: [
    {
      title: "Flat rate: cheaper than it really is",
      body: `
        <p>Car loans and personal loans are often advertised with a <strong>flat rate</strong>. Interest is worked out on the <strong>original</strong> amount for the whole loan, even though you're paying it down every month.</p>
        <ul>
          <li>Borrow $10,000 at 5% flat for 3 years</li>
          <li>Interest = $10,000 × 5% × 3 = <strong>$1,500</strong></li>
          <li>You repay $11,500, about $319 a month</li>
        </ul>
        <p>By the last year you owe very little, but you're still paying interest as if you owed the full $10,000.</p>`
    },
    {
      title: "EIR: the real cost",
      body: `
        <p>The <strong>Effective Interest Rate (EIR)</strong> shows what a loan actually costs per year, taking into account how you repay it and any fees. It's usually <strong>higher</strong> than the advertised rate.</p>
        <p>That $10,000 loan at "5% flat" has an EIR of roughly <strong>9 to 10%</strong>, almost double.</p>
        <p>Banks in Singapore show the EIR next to the advertised rate. <strong>Always compare loans using the EIR</strong>, not the headline number.</p>`
    },
    {
      title: "Monthly rest: how home loans work",
      body: `
        <p>Home loans usually use <strong>monthly rest</strong>: interest is charged only on what you <strong>still owe</strong>. As your balance falls, so does the interest part of each payment.</p>
        <p>Home loans can be:</p>
        <ul>
          <li><strong>Fixed rate:</strong> the rate stays the same for a set period, so payments are predictable</li>
          <li><strong>Floating rate:</strong> moves with market rates (in Singapore, often linked to <strong>SORA</strong>). Payments can go up as well as down.</li>
        </ul>
        <p>An <strong>HDB housing loan</strong> is set at 0.1% above the CPF Ordinary Account rate, currently <strong>2.6% a year</strong>.</p>`
    },
    {
      title: "Longer loan = smaller payment, bigger bill",
      body: `
        <p>Stretching a loan over more years lowers the monthly payment, but you pay interest for longer.</p>
        <ul>
          <li>$90,000 car loan at 2.5% flat over <strong>5 years</strong>: $11,250 interest</li>
          <li>Same loan over <strong>7 years</strong>: <strong>$15,750</strong> interest, $4,500 more</li>
        </ul>
        <p>Pick the shortest period you can comfortably afford.</p>`
    },
    {
      title: "Before you sign",
      body: `
        <ul>
          <li>Compare the <strong>EIR</strong>, not just the advertised rate</li>
          <li>Check the <strong>fees</strong>: processing fees, late fees, and penalties for paying off early</li>
          <li>For floating rates, ask yourself: <em>"Could I still afford this if rates rose?"</em></li>
          <li>Work out the <strong>total</strong> you'll repay, not just the monthly amount</li>
        </ul>`
    }
  ],

  quiz: [
    {
      q: "You borrow $5,000 at 4% flat for 2 years. How much interest do you pay?",
      options: ["$200", "$400", "$800", "$100"],
      answer: 1,
      explain: "Flat-rate interest = loan × rate × years = $5,000 × 4% × 2 = $400."
    },
    {
      q: "Why is a loan's EIR usually higher than its flat rate?",
      options: [
        "Because the bank adds a secret fee",
        "Because flat-rate interest is charged on the full original amount even as you repay it",
        "Because EIR includes inflation",
        "It isn't, they're always the same"
      ],
      answer: 1,
      explain: "With a flat rate you keep paying interest on money you've already repaid, so the true yearly cost, the EIR, is higher."
    },
    {
      q: "Two personal loans: Loan A is 3.5% flat (EIR 6.5%), Loan B is 3.8% flat (EIR 6.2%). Which is cheaper?",
      options: ["Loan A, lower flat rate", "Loan B, lower EIR", "They cost the same", "Can't tell"],
      answer: 1,
      explain: "Always compare using EIR. It reflects the real cost, including fees and how interest is charged."
    },
    {
      q: "What's a risk of a floating-rate home loan?",
      options: [
        "You can never pay it off early",
        "Your monthly payment can go up if interest rates rise",
        "It's not allowed in Singapore",
        "The rate is fixed forever"
      ],
      answer: 1,
      explain: "Floating rates move with the market. They can fall, but they can also rise, so make sure you could still afford higher payments."
    },
    {
      q: "Choosing a 7-year car loan instead of 5 years at the same rate means…",
      options: [
        "Lower monthly payments and less total interest",
        "Higher monthly payments and less total interest",
        "Lower monthly payments but more total interest",
        "No difference at all"
      ],
      answer: 2,
      explain: "A longer loan spreads the cost out, so each payment is smaller, but you pay interest for more years, so the total is bigger."
    }
  ],

  sources: [
    { title: "MoneySense: Costs of borrowing, flat rate, monthly rest and EIR", url: "https://moneysense.gov.sg/costs-of-borrowing-flat-rate-monthly-rest-and-effective-interest-rate" },
    { title: "CPF Board: HDB concessionary interest rate (2026)", url: "https://www.cpf.gov.sg/member/infohub/news/news-releases/government-extends-4-per-cent-interest-rate-floor-on-special-medisave-and-retirement-account-monies-until-31-december-2027" },
    { title: "CPF Board: 3 questions to help you manage your housing loan", url: "https://cpf.gov.sg/member/infohub/educational-resources/3-questions-to-help-you-manage-your-housing-loan" }
  ]
});
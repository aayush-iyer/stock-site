// ===== Level 3 · Money basics: Banks and interest =====
// Facts checked against MAS MoneySense (Understanding bank accounts; deposit insurance).

registerLesson({
  id: "banks-interest",

  cards: [
    {
      title: "Why banks pay you interest",
      body: `
        <p>When you put money in a bank, the bank lends much of it out, for things like home loans and business loans, and charges those borrowers interest.</p>
        <p>It shares a small part of that with you as <strong>interest</strong> on your deposit. That's the bank's way of paying you for using your money.</p>
        <p>Interest rates are quoted <strong>per year</strong>, written <strong>"p.a."</strong> (per annum). 2% p.a. on $1,000 is about $20 over a full year, not every month.</p>`
    },
    {
      title: "Compound interest: interest on your interest",
      body: `
        <p>With <strong>compound interest</strong>, the interest you earn is added to your balance, so next time you earn interest on that too.</p>
        <ul>
          <li>$1,000 at 2% p.a. → after year 1: <strong>$1,020</strong></li>
          <li>After year 2: <strong>$1,040.40</strong> (the extra 40 cents is interest on last year's interest)</li>
          <li>After 10 years: about <strong>$1,219</strong>, compared with $1,200 if interest never compounded</li>
        </ul>
        <p>The difference looks small here, but over decades and with higher returns it becomes huge. You'll see it again in the investing levels.</p>`
    },
    {
      title: "Three main types of account",
      body: `
        <ul>
          <li><strong>Savings account:</strong> for everyday money and saving. You can take money out any time. The interest rate can change.</li>
          <li><strong>Current account:</strong> mainly for paying bills and spending, sometimes with a cheque book. Often little or no interest.</li>
          <li><strong>Fixed deposit:</strong> you lock money away for a set time (e.g. 6 or 12 months) at a fixed rate. Take it out early and you may get <strong>less or no interest</strong>.</li>
        </ul>
        <p>Before opening any account, check the fees and the <strong>minimum balance</strong>. Some banks charge a monthly fee if you fall below it.</p>`
    },
    {
      title: "Read the small print on \"bonus interest\"",
      body: `
        <p>Many Singapore banks advertise high rates that you only get if you meet conditions, such as:</p>
        <ul>
          <li>crediting your salary to that account</li>
          <li>spending a minimum amount on the bank's credit card</li>
          <li>keeping or growing a minimum balance</li>
        </ul>
        <p>The high rate often only applies to <strong>part</strong> of your balance (up to a cap). Miss a condition and you drop back to a <strong>base rate</strong> that can be very low.</p>
        <p>Never spend money you didn't plan to spend just to hit a card condition. That usually costs more than the extra interest.</p>`
    },
    {
      title: "Rates change, so check once in a while",
      body: `
        <p>Savings rates move with the wider economy. A great rate today may not last, and promotions end.</p>
        <p>Every so often, compare what your account actually pays with other options. Remember your deposits at each bank are protected by SDIC up to <strong>$100,000</strong>, so moving to another full bank doesn't make your money less safe.</p>`
    }
  ],

  quiz: [
    {
      q: "An account pays 3% p.a. You keep $1,000 in it for a full year. Roughly how much interest do you earn?",
      options: ["$3", "$30", "$300", "$36"],
      answer: 1,
      explain: "\"p.a.\" means per year: 3% of $1,000 is $30 over the year, not every month."
    },
    {
      q: "What makes compound interest different from simple interest?",
      options: [
        "It's only paid by fixed deposits",
        "It's charged on loans, not deposits",
        "You earn interest on the interest you've already earned",
        "The rate goes up every year"
      ],
      answer: 2,
      explain: "Interest is added to your balance, so it earns interest too. That's why $1,000 at 2% becomes $1,040.40 after two years, not $1,040."
    },
    {
      q: "You put $5,000 in a 12-month fixed deposit but need the money after 4 months. What's likely to happen?",
      options: [
        "You get the full 12 months of interest anyway",
        "You may get less or no interest, and possibly a fee",
        "The bank refuses to return your money",
        "Your $5,000 is no longer insured"
      ],
      answer: 1,
      explain: "Withdrawing a fixed deposit early usually means less or no interest. Only lock away money you won't need for the whole term."
    },
    {
      q: "A bank advertises \"up to 4% p.a.\" on its savings account. What should you check first?",
      options: [
        "Nothing, 4% is guaranteed on your whole balance",
        "The conditions to earn it and how much of your balance it applies to",
        "Whether the bank has a nice app",
        "Whether the rate is per month"
      ],
      answer: 1,
      explain: "\"Up to\" rates usually need conditions like salary credit or card spending, and often apply only up to a cap. Miss them and you get the much lower base rate."
    },
    {
      q: "Which account is best for paying bills and everyday spending?",
      options: ["A 24-month fixed deposit", "A current or savings account", "Singapore Savings Bonds", "Your CPF account"],
      answer: 1,
      explain: "Current and savings accounts let you use your money any time. Fixed deposits lock it away, and CPF is for retirement, housing and healthcare."
    }
  ],

  sources: [
    { title: "MoneySense: Understanding bank accounts", url: "https://www.moneysense.gov.sg/understanding-bank-accounts/" },
    { title: "MoneySense: Understanding deposit insurance", url: "https://www.moneysense.gov.sg/understanding-deposit-insurance/" }
  ]
});
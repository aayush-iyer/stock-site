// ===== Level 35 · Life goals: Your first job =====
// Facts checked against MOM (contract of service: Key Employment Terms within 14 days) and MoneySense's Basic
// Financial Planning Guide worked example for fresh entrants ($2,500 salary). Examples calculated in code.

registerLesson({
  id: "first-job",

  cards: [
    {
      title: "Before you start: check your terms",
      body: `
        <p>If you're covered by the Employment Act and hired for 14 days or more, your employer must give you your <strong>Key Employment Terms (KETs)</strong> in writing, <strong>within 14 days</strong> of your first day.</p>
        <p>Read them: your basic salary, allowances, working hours, leave, notice period and when you get paid. Make sure they match what you were promised.</p>`
    },
    {
      title: "Your first payslip, decoded",
      body: `
        <p>MoneySense's planning guide uses a fresh graduate earning <strong>$2,500 a month</strong> as an example:</p>
        <ul>
          <li>Salary: $2,500</li>
          <li>Your CPF (20%): −$500</li>
          <li>Take-home pay: <strong>$2,000</strong></li>
          <li>Monthly expenses: $1,400</li>
          <li>Left for saving, insurance and investing: <strong>$600</strong></li>
        </ul>
        <p>Your employer also adds $425 (17%) to your CPF on top.</p>`
    },
    {
      title: "A simple plan for that $600",
      body: `
        <p>The guide's rules of thumb, applied to $2,000 take-home pay:</p>
        <ul>
          <li><strong>Emergency fund first:</strong> build towards 3–6 months of expenses</li>
          <li><strong>Insurance:</strong> spend at most 15% of take-home pay on protection</li>
          <li><strong>Invest:</strong> aim for at least 10% of take-home pay (<strong>$200</strong>) for retirement and other goals</li>
        </ul>
        <p>Automate it: move the money on payday before you spend.</p>`
    },
    {
      title: "Watch out for lifestyle creep",
      body: `
        <p>When your pay rises, it's tempting to upgrade everything: Grab instead of the MRT, nicer meals, a new phone every year. That's <strong>lifestyle creep</strong>.</p>
        <p>A simple rule: when you get a raise or bonus, <strong>save or invest at least half of the increase</strong>, and enjoy the rest guilt-free. You'll still feel richer, and your future self will thank you.</p>`
    },
    {
      title: "Early habits pay off for decades",
      body: `
        <ul>
          <li>Say no to new credit card debt, and pay any card in full every month</li>
          <li>Check your payslip and CPF every few months</li>
          <li>Keep learning: skills that raise your income are one of the best investments you can make</li>
          <li>Start investing small. Starting early beats starting big.</li>
        </ul>`
    }
  ],

  quiz: [
    {
      q: "Within how many days of starting work must your employer give you written Key Employment Terms (if you're covered by the Employment Act)?",
      options: ["3 days", "14 days", "30 days", "90 days"],
      answer: 1,
      explain: "Written KETs must be given within 14 days after you start work."
    },
    {
      q: "Your salary is $2,500 and you're 22. What's your take-home pay before any other deductions?",
      options: ["$2,500", "$2,075", "$2,000", "$1,575"],
      answer: 2,
      explain: "Your 20% CPF ($500) is deducted, leaving $2,000. Your employer's 17% is paid on top, into your CPF."
    },
    {
      q: "Using the guide's rule of thumb, how much of a $2,000 take-home pay should you aim to invest each month?",
      options: ["At least $20", "At least $200", "At least $1,000", "Nothing until you're 30"],
      answer: 1,
      explain: "At least 10% of take-home pay: 10% × $2,000 = $200."
    },
    {
      q: "You get a $300 a month raise. Which choice best avoids lifestyle creep?",
      options: [
        "Spend all $300 on upgrades",
        "Save or invest at least $150 of it and enjoy the rest",
        "Take a loan for a bigger upgrade",
        "Ignore it"
      ],
      answer: 1,
      explain: "Saving at least half of each raise grows your savings while still letting you enjoy your progress."
    },
    {
      q: "What's usually the best FIRST money priority in your first job?",
      options: [
        "Buying a car",
        "Building an emergency fund",
        "Trading options",
        "Getting more credit cards"
      ],
      answer: 1,
      explain: "An emergency fund protects you from surprises, so you don't fall into debt. Then build insurance and investing on top."
    }
  ],

  sources: [
    { title: "MOM: What is a contract of service (KETs)", url: "https://www.mom.gov.sg/employment-practices/contract-of-service/what-is-a-contract-of-service" },
    { title: "MoneySense: Basic Financial Planning Guide for fresh entrants", url: "https://www.moneysense.gov.sg/basic-financial-planning-guide-for-fresh-entrants-to-the-workforce/" },
    { title: "MAS: Basic Financial Planning Guide", url: "https://www.mas.gov.sg/-/media/mas/news/media-releases/2023/basic-financial-planning-guide-7-oct-2023.pdf" }
  ]
});
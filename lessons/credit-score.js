// ===== Level 8 · Borrowing and credit: Your credit score =====
// Facts checked against MAS MoneySense (Credit reports and creditworthiness), Credit Counselling Singapore,
// the Association of Banks in Singapore (free credit reports) and HDB's sample CBS report.

registerLesson({
  id: "credit-score",

  cards: [
    {
      title: "Your money track record",
      body: `
        <p>A <strong>credit report</strong> is a record of how you've handled credit: your credit cards, loans and whether you paid on time. In Singapore it's compiled from banks and major financial institutions by <strong>Credit Bureau Singapore (CBS)</strong>, which is regulated by MAS.</p>
        <p>When you apply for a card, a car loan or a home loan, the bank checks it to decide whether to lend to you, how much, and sometimes at what rate.</p>`
    },
    {
      title: "Reading the score",
      body: `
        <p>Your CBS report includes a <strong>score from 1,000 to 2,000</strong> and a <strong>risk grade from AA to HH</strong>.</p>
        <ul>
          <li><strong>Closer to 2,000 (AA):</strong> very likely to repay on time, so it's easier to get approved</li>
          <li><strong>Closer to 1,000 (HH):</strong> higher risk of missing payments</li>
        </ul>
        <p>If you've never borrowed, you may have <strong>no score yet</strong> because there isn't enough history. That's normal when you're starting out.</p>`
    },
    {
      title: "What helps and what hurts",
      body: `
        <p><strong>Helps:</strong></p>
        <ul>
          <li>Paying every bill <strong>on time</strong>, every month</li>
          <li>Using only a small part of your credit limit</li>
        </ul>
        <p><strong>Hurts:</strong></p>
        <ul>
          <li>Late or missed payments</li>
          <li>Applying for lots of cards or loans in a short time</li>
          <li>Owing a lot compared with your limits</li>
          <li>Defaults (not repaying at all)</li>
        </ul>`
    },
    {
      title: "Bad records don't vanish overnight",
      body: `
        <ul>
          <li>Your recent <strong>payment history</strong> is mainly based on the last 12 months, so steady on-time payments can repair it within about a year.</li>
          <li>Bank <strong>enquiries</strong> from your applications stay on your report for 2 years.</li>
          <li>A <strong>default</strong> that you later settle stays for 3 years. One left unpaid can stay <strong>indefinitely</strong>.</li>
          <li><strong>Bankruptcy</strong> stays for 5 years after you're discharged.</li>
        </ul>
        <p>Protecting your record is much easier than fixing it.</p>`
    },
    {
      title: "Check your own report",
      body: `
        <p>Each time you apply for a credit card or loan, you can get a <strong>free</strong> credit report from the credit bureau within <strong>30 days</strong> of being approved or rejected. Your approval or rejection letter tells you how. You can also buy one any time.</p>
        <p>Read it carefully. If something is wrong, for example a loan you never took, write to the credit bureau to dispute it. It could also be a sign of identity theft.</p>`
    }
  ],

  quiz: [
    {
      q: "What does a credit report show?",
      options: [
        "Your exam results",
        "Your history of using credit cards and loans, including whether you paid on time",
        "How much money is in your savings account",
        "Your CPF balance"
      ],
      answer: 1,
      explain: "A credit report is your credit payment history across banks and financial institutions. Lenders use it to decide whether to lend to you."
    },
    {
      q: "On a Credit Bureau Singapore report, which score is best?",
      options: ["1,000", "1,500", "1,723", "1,950"],
      answer: 3,
      explain: "Scores run from 1,000 to 2,000. The closer to 2,000, the lower the risk. Scores above 1,911 get the top AA grade."
    },
    {
      q: "Which habit does the MOST damage to your credit record?",
      options: [
        "Paying your card in full every month",
        "Missing payments and applying for many cards at once",
        "Using a small part of your credit limit",
        "Checking your own credit report"
      ],
      answer: 1,
      explain: "Late payments and lots of applications in a short time are big red flags to lenders. Checking your own report doesn't hurt your score."
    },
    {
      q: "You just applied for your first credit card. When can you get a free copy of your credit report?",
      options: [
        "Never, reports always cost money",
        "Within 30 days of the bank approving or rejecting your application",
        "Only once you turn 30",
        "Only if your application was rejected"
      ],
      answer: 1,
      explain: "After any credit application, approved or rejected, you can get a free report within 30 calendar days. The bank's letter explains how."
    },
    {
      q: "You see a loan on your credit report that you never took. What should you do?",
      options: [
        "Ignore it, it'll disappear",
        "Pay it off quickly so it goes away",
        "Write to the credit bureau to dispute it, and watch for identity theft",
        "Close all your bank accounts"
      ],
      answer: 2,
      explain: "The credit bureau will check the record with the lender that reported it. An unknown loan could mean someone is using your identity."
    }
  ],

  sources: [
    { title: "MoneySense: Credit reports and creditworthiness", url: "https://moneysense.gov.sg/credit-reports-and-creditworthiness" },
    { title: "Credit Counselling Singapore: Understanding credit scores", url: "https://ccs.org.sg/?p=36265" },
    { title: "ABS: Free credit reports after credit applications", url: "https://www.abs.org.sg/docs/library/abs-media-release_201603217653a29f299c69658b7dff00006ed795.pdf" },
    { title: "HDB: Sample Credit Bureau report", url: "https://www.hdb.gov.sg/cs/infoweb/-/media/doc/EAPG-COS/CBR.pdf" },
    { title: "MyCareersFuture: What is a credit report? (how long records stay)", url: "https://content.mycareersfuture.gov.sg/?p=34876" },
    { title: "DBS: Understanding credit scores (12-month payment history)", url: "https://www.dbs.com.sg/personal/articles/nav/budget-spend/debt-series-understanding-credit-scores" }
  ]
});
// ===== Level 6 · Borrowing and credit: Good debt vs bad debt =====
// Facts checked against MAS MoneySense (Managing debt), Ministry of Law Registry of Moneylenders, and Credit Counselling Singapore.

registerLesson({
  id: "good-bad-debt",

  cards: [
    {
      title: "Debt means paying more later",
      body: `
        <p>When you borrow, you get money now and promise to pay it back later, <strong>plus interest</strong>. Interest is the price of borrowing.</p>
        <p>Borrow $1,000 and you might end up paying back $1,100, $1,300 or even more, depending on the interest rate and how long you take.</p>
        <p>So every loan is a trade-off: is having the thing <strong>now</strong> worth paying extra for it?</p>`
    },
    {
      title: "\"Good\" debt and \"bad\" debt",
      body: `
        <p><strong>Debt that can be worth it</strong> helps you build something that lasts or grows your income, at a reasonable interest rate:</p>
        <ul>
          <li>a sensibly sized home loan</li>
          <li>a course that genuinely improves your job prospects</li>
        </ul>
        <p><strong>Bad debt</strong> pays for things that lose value or are gone quickly, often at high interest:</p>
        <ul>
          <li>a holiday, a new phone or nights out put on a credit card you can't clear</li>
        </ul>
        <p>Even "good" debt turns bad if you borrow more than you can comfortably repay.</p>`
    },
    {
      title: "Three questions before you borrow",
      body: `
        <ul>
          <li><strong>Do I really need this now?</strong> Could I save up for it instead?</li>
          <li><strong>What's the total cost?</strong> Not just the monthly payment, but everything you'll pay back over the whole loan.</li>
          <li><strong>Can I still afford the repayments if something goes wrong</strong>, like losing my job for a few months?</li>
        </ul>
        <p>If the honest answer to any of these is "no", wait.</p>`
    },
    {
      title: "Never borrow from an Ah Long",
      body: `
        <p>Only borrow from banks and <strong>licensed</strong> moneylenders. Unlicensed moneylenders (loan sharks, or "Ah Long") are illegal and dangerous.</p>
        <p>Licensed moneylenders are tightly controlled in Singapore. They can charge at most <strong>4% interest a month</strong>, and the total cost of the loan can't be more than the amount you borrowed. You can check if a lender is licensed on the Ministry of Law's official list.</p>
        <p>Messages offering easy loans on WhatsApp or SMS are a big warning sign.</p>`
    },
    {
      title: "If debt gets out of hand",
      body: `
        <p>Warning signs: only paying the minimum each month, borrowing from one place to repay another, or being afraid to open your statements.</p>
        <p>Don't ignore it, because it usually gets worse. Talk to your bank early, and know that <strong>Credit Counselling Singapore (CCS)</strong>, a non-profit, gives <strong>free</strong> advice and can help arrange a repayment plan with your banks.</p>`
    }
  ],

  quiz: [
    {
      q: "What is interest on a loan?",
      options: [
        "A gift from the bank",
        "The extra you pay for borrowing money",
        "A fee only charged if you pay late",
        "The government's share of your loan"
      ],
      answer: 1,
      explain: "Interest is the price of borrowing. The longer you take and the higher the rate, the more you pay back in total."
    },
    {
      q: "Which of these is most likely to be \"bad\" debt?",
      options: [
        "A sensibly sized home loan you can comfortably repay",
        "A course loan for skills that will raise your pay",
        "A holiday put on a credit card you can't pay off in full",
        "None of these, all debt is bad"
      ],
      answer: 2,
      explain: "Borrowing at high interest for something that's over quickly is classic bad debt. Debt that builds value at a reasonable rate can be worth it."
    },
    {
      q: "What's the most a licensed moneylender in Singapore can charge in interest?",
      options: ["1% a year", "4% a month", "10% a month", "There's no limit"],
      answer: 1,
      explain: "Licensed moneylenders are capped at 4% a month, and total charges can't exceed the amount borrowed. Unlicensed lenders are illegal."
    },
    {
      q: "You get a WhatsApp message offering a fast loan with \"no checks\". What should you do?",
      options: [
        "Reply quickly before the offer ends",
        "Ignore it: it's likely an unlicensed moneylender or a scam",
        "Send your NRIC to confirm your identity",
        "Ask a friend to take the loan for you"
      ],
      answer: 1,
      explain: "Easy-loan messages are a classic sign of loan sharks and scams. Only borrow from banks or lenders on the Ministry of Law's licensed list."
    },
    {
      q: "You're only managing the minimum payment on several cards each month. What's a sensible step?",
      options: [
        "Take a new card to pay off the old ones",
        "Ignore the statements for now",
        "Talk to your bank or Credit Counselling Singapore for free help early",
        "Borrow from a loan shark to clear it all"
      ],
      answer: 2,
      explain: "Getting help early stops debt growing. CCS is a non-profit that gives free advice and can help set up a repayment plan."
    }
  ],

  sources: [
    { title: "MoneySense: Managing debt, what can you do?", url: "https://moneysense.gov.sg/managing-debt-what-can-you-do" },
    { title: "Registry of Moneylenders: Borrowing from licensed moneylenders", url: "https://rom.mlaw.gov.sg/information-for-borrowers/guide-to-borrowing-from-licensed-moneylenders-english/" },
    { title: "Ministry of Law: Controls on borrowing costs", url: "https://mlaw.gov.sg/news/press-releases/controls-on-costs-to-offer-borrowers-more-protection-now-in-forc" },
    { title: "Credit Counselling Singapore", url: "https://ccs.org.sg/" }
  ]
});
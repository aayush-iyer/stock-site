// ===== Choosing investments, level 2: Reading the numbers =====
// Facts checked 5 Dec 2026 against the US SEC's Beginners' Guide to Financial Statements (statements,
// operating margin, debt-to-equity = total liabilities ÷ shareholders' equity) and MAS MoneySense
// (Guide to shares: how to invest — review revenues, margins, debt and cash flow over several years).
// Merlion Bikes and all its numbers are made up; margins and ratios calculated in code.

registerLesson({
  id: "reading-the-numbers",

  cards: [
    {
      title: "Three statements, three questions",
      body: `
        <p>Every annual report has three main financial statements. Each answers a different question:</p>
        <ul>
          <li><strong>Income statement:</strong> how much did the company make and spend over the year? Did it make a profit?</li>
          <li><strong>Balance sheet:</strong> what does it own and what does it owe, on one day? A snapshot.</li>
          <li><strong>Cash flow statement:</strong> how much actual cash came in and went out?</li>
        </ul>
        <p>You don't need to be an accountant. A few key lines tell you most of the story.</p>`
    },
    {
      title: "From sales to profit",
      body: `
        <p>The income statement works from the top down. Here's <em>Merlion Bikes</em>, a made-up company, for 2025:</p>
        <ul>
          <li><strong>Revenue</strong> (sales): S$105 million</li>
          <li>minus the cost of making the bikes = <strong>gross profit</strong>: S$42 million</li>
          <li>minus running costs like staff and rent = <strong>operating profit</strong>: S$18 million</li>
          <li>after interest and tax = <strong>net profit</strong>: S$13 million</li>
        </ul>
        <p><strong>Operating margin</strong> = operating profit ÷ revenue. Here, S$18m ÷ S$105m = <strong>17.1%</strong>: about 17 cents of profit from every dollar of sales, before interest and tax.</p>`
    },
    {
      title: "One year isn't enough",
      body: `
        <p>One good year can be luck. Look at the trend over several years:</p>
        <ul>
          <li>Revenue: S$80m → S$92m → S$105m (up <strong>31%</strong> in two years)</li>
          <li>Operating margin: 15.0% → 16.3% → 17.1%</li>
        </ul>
        <p>Merlion Bikes is selling more <strong>and</strong> keeping more of each dollar. If sales were rising but margins shrinking, you'd ask why: price cuts? rising costs?</p>
        <p>Compare with similar companies too. A supermarket and a software company have very different normal margins.</p>`
    },
    {
      title: "Profit isn't the same as cash",
      body: `
        <p>A company can report a profit while running out of cash, for example if customers haven't paid their bills yet.</p>
        <p>The cash flow statement has three parts:</p>
        <ul>
          <li><strong>Operating:</strong> cash from running the business. Healthy companies usually bring in cash here, year after year.</li>
          <li><strong>Investing:</strong> cash spent on (or received from) things like factories, equipment or other companies.</li>
          <li><strong>Financing:</strong> cash from borrowing or selling new shares, and cash paid out to repay loans or pay dividends.</li>
        </ul>
        <p>Warning sign: profits keep rising, but operating cash flow is weak or negative.</p>`
    },
    {
      title: "How much does it owe?",
      body: `
        <p>The balance sheet always balances: <strong>assets = liabilities + shareholders' equity</strong>. Equity is what would be left for shareholders, on paper, after everything owed is paid.</p>
        <p>The <strong>debt-to-equity ratio</strong> = total liabilities ÷ shareholders' equity. It shows how much the company relies on borrowed money.</p>
        <ul>
          <li>Company A owes S$60m, equity S$40m → <strong>1.5</strong></li>
          <li>Company B owes S$30m, equity S$70m → <strong>0.43</strong></li>
        </ul>
        <p>Debt must be repaid with interest even in a bad year, so more debt means more risk if sales fall. Normal levels differ a lot by industry (banks, for example, usually look high), so compare like with like. And read the notes to the accounts: details often hide there.</p>`
    }
  ],

  quiz: [
    {
      q: "Which statement shows what a company owns and owes on one particular day?",
      options: [
        "The income statement",
        "The balance sheet",
        "The cash flow statement",
        "The chairman's letter"
      ],
      answer: 1,
      explain: "The balance sheet is a snapshot of assets, liabilities and shareholders' equity at a single point in time."
    },
    {
      q: "A company has revenue of S$200m and operating profit of S$30m. What's its operating margin?",
      options: [
        "6.7%",
        "15%",
        "30%",
        "170%"
      ],
      answer: 1,
      explain: "Operating margin = operating profit ÷ revenue = S$30m ÷ S$200m = 15%."
    },
    {
      q: "Sales have grown for three years, but the operating margin fell from 20% to 8%. What should you do?",
      options: [
        "Ignore it: growing sales is all that matters",
        "Find out why: price cuts or rising costs could be squeezing profits",
        "Assume the next year will be 20% again",
        "Nothing: margins never matter"
      ],
      answer: 1,
      explain: "Shrinking margins mean the company keeps less of each dollar it sells. It's a question to investigate, not something to ignore."
    },
    {
      q: "A company's profits keep rising, but its cash from operations has been negative for years. What does this suggest?",
      options: [
        "It's a sign of a very safe company",
        "Nothing: cash doesn't matter if there's profit",
        "A warning sign worth investigating, such as customers not paying",
        "The company must be paying big dividends"
      ],
      answer: 2,
      explain: "Profit isn't cash. A business that reports profits but never brings in cash from operations needs a closer look."
    },
    {
      q: "Company X has total liabilities of S$90m and shareholders' equity of S$30m. What's its debt-to-equity ratio?",
      options: [
        "0.33",
        "1",
        "3",
        "120"
      ],
      answer: 2,
      explain: "Debt-to-equity = total liabilities ÷ shareholders' equity = S$90m ÷ S$30m = 3. It relies heavily on borrowed money."
    }
  ],

  mission: {
    text: "Pick a company you know and find its latest annual report (on its investor relations page, sgx.com or SEC EDGAR). Find its revenue for the last two years. Did it grow?",
    link: "markets.html",
    label: "Find a company on Markets"
  },

  sources: [
    { title: "US SEC: Beginners' guide to financial statements", url: "https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements" },
    { title: "MoneySense: Guide to shares, how to invest", url: "https://www.moneysense.gov.sg/guide-to-shares-how-to-invest/" }
  ]
});

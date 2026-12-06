// ===== Level 24 · Building a portfolio: Dollar-cost averaging =====
// Facts checked against MAS MoneySense (Managing investment risk: dollar-cost averaging). Example calculated in code.
// "Go deeper" card checked 6 Dec 2026 against MoneySense (Robo-advisers vs traditional advisers: $1 minimum, total
// cost = platform fee + TER, check the MAS FID). Fees and returns in its examples are made up; calculated in code.

registerLesson({
  id: "dca",

  cards: [
    {
      title: "Nobody can time the market",
      body: `
        <p>Everyone wants to buy at the bottom and sell at the top. In reality, even professionals can't do it reliably. Waiting for the "perfect moment" often means never investing at all.</p>
        <p><strong>Dollar-cost averaging (DCA)</strong> takes the guesswork out.</p>`
    },
    {
      title: "How it works",
      body: `
        <p>You invest a <strong>fixed amount</strong> at <strong>regular intervals</strong>, say $300 every month, no matter what the market is doing.</p>
        <ul>
          <li>When prices are <strong>high</strong>, your $300 buys <strong>fewer</strong> shares</li>
          <li>When prices are <strong>low</strong>, your $300 buys <strong>more</strong> shares</li>
        </ul>
        <p>MoneySense notes that DCA removes the risk of timing the market wrongly, and over the long term it can lower your average purchase price.</p>`
    },
    {
      title: "An example",
      body: `
        <p>You invest $300 a month for 4 months while the price moves around:</p>
        <ul>
          <li>Month 1: $10 → 30 shares</li>
          <li>Month 2: $6 → 50 shares</li>
          <li>Month 3: $12 → 25 shares</li>
          <li>Month 4: $8 → 37.5 shares</li>
        </ul>
        <p>Total: $1,200 for 142.5 shares, an average cost of about <strong>$8.42</strong> a share, lower than the <strong>$9</strong> average price. You automatically bought more when it was cheap.</p>`
    },
    {
      title: "The real superpower: habit",
      body: `
        <ul>
          <li><strong>Less stress:</strong> no need to watch the news or guess the next move</li>
          <li><strong>Falls feel different:</strong> a dip just means this month's money buys more</li>
          <li><strong>Fits your budget:</strong> invest a set amount after payday, like any other bill</li>
        </ul>
        <p>In Singapore, many banks and brokers offer <strong>regular savings plans</strong> that automate this monthly. Check the fees, as small amounts can get eaten up by high charges.</p>`
    },
    {
      title: "What DCA can't do",
      body: `
        <p>DCA doesn't guarantee a profit or protect you if your investment keeps falling for years. If you pick a bad investment, buying it every month won't fix that.</p>
        <p>It works best with diversified, long-term investments, like a broad index fund, and when you <strong>keep going</strong> through the ups and downs instead of stopping when markets dip.</p>`
    }
  ],

  quiz: [
    {
      q: "What is dollar-cost averaging?",
      options: [
        "Investing everything at once when prices look low",
        "Investing a fixed amount at regular intervals, whatever the market is doing",
        "Only buying stocks that cost $1",
        "Selling when prices fall"
      ],
      answer: 1,
      explain: "DCA means a set amount on a set schedule, so you don't have to guess the right moment."
    },
    {
      q: "With DCA, what happens when prices fall?",
      options: [
        "Your fixed amount buys more shares",
        "Your fixed amount buys fewer shares",
        "You stop investing",
        "You lose all your money"
      ],
      answer: 0,
      explain: "The same dollar amount buys more shares at a lower price. That's how DCA can lower your average cost."
    },
    {
      q: "You invest $200 when a share costs $20, and $200 when it costs $10. How many shares do you own?",
      options: ["20", "30", "15", "40"],
      answer: 1,
      explain: "$200 ÷ $20 = 10 shares, plus $200 ÷ $10 = 20 shares, for 30 shares in total."
    },
    {
      q: "What's a key benefit of DCA, according to MoneySense?",
      options: [
        "It guarantees profits",
        "It removes the risk of timing the market wrongly",
        "It doubles your returns",
        "It means you never need to diversify"
      ],
      answer: 1,
      explain: "DCA spreads your buying over time, so one badly-timed purchase can't hurt you as much."
    },
    {
      q: "The market drops 15% and you've been doing DCA. What's the most sensible move?",
      options: [
        "Stop investing until it recovers",
        "Sell everything",
        "Keep going: this month's money buys more at lower prices",
        "Switch everything into one hot stock"
      ],
      answer: 2,
      explain: "Sticking with the plan through dips is where DCA helps most. Stopping during falls misses the cheaper prices."
    }
  ],

  deeper: {
    checked: "2026-12-06",
    title: "How to set up regular investing",
    teaser: "Regular savings plans, robo-advisers, and the costs to compare before you start. About 3 minutes.",
    body: `
      <p><strong>1. Get the basics in place first</strong></p>
      <p>Build an emergency fund and pay off expensive debt, like credit card balances, before you invest. Then pick an amount you can keep paying every month, even in a tight month.</p>
      <p><strong>2. Two common ways to automate it</strong></p>
      <ul>
        <li><strong>Regular savings plans (RSPs):</strong> offered by some banks and brokers. A fixed sum is taken from your bank account each month to buy the same ETF or shares.</li>
        <li><strong>Robo-advisers:</strong> you answer questions about your goals and risk, and the platform builds and rebalances a portfolio of funds for you. MoneySense notes that most in Singapore let you start with as little as $1 and have no minimum monthly amount.</li>
      </ul>
      <p><strong>3. Compare the costs</strong></p>
      <ul>
        <li><strong>Fee per purchase:</strong> fees hit small amounts hardest. In a made-up example, a $5 fee on a $100 monthly buy is <strong>5%</strong>, but a $1 fee is 1%.</li>
        <li><strong>Robo-advisers:</strong> MoneySense's tip is to add the platform's yearly fee to the funds' Total Expense Ratio (TER) to get the true yearly cost. A 0.5% platform fee plus funds with a 0.2% TER costs <strong>0.7% a year</strong>.</li>
        <li><strong>Why it matters:</strong> $300 a month for 20 years, at an example 5% yearly return before fees, grows to about <strong>$114,200</strong> with 0.7% yearly costs, but about <strong>$104,400</strong> with 1.5%. That's roughly <strong>$9,900</strong> less, from the same $72,000 paid in. (Real returns aren't steady or guaranteed.)</li>
      </ul>
      <p><strong>4. Other checks</strong></p>
      <ul>
        <li>Is the provider licensed? Search the <strong>MAS Financial Institutions Directory</strong>. MoneySense says not to use any platform that isn't on it.</li>
        <li>Are the shares held in your own CDP account, or by the provider (a custodian account)?</li>
        <li>Can you pause, stop or withdraw any time? Are there fees or lock-in periods?</li>
        <li>What exactly does it buy? Read the factsheet for each fund.</li>
      </ul>
      <p>This explains how regular investing works. It isn't advice on which plan or platform to choose.</p>`,
    sources: [
      { title: "MoneySense: Investing in the digital age, robo-advisers vs traditional advisers", url: "https://www.moneysense.gov.sg/investments/robo-advisers/" },
      { title: "MoneySense: Managing investment risk (dollar-cost averaging)", url: "https://www.moneysense.gov.sg/investments/investment-risk/" },
      { title: "MAS: Financial Institutions Directory", url: "https://eservices.mas.gov.sg/fid" }
    ]
  },

  mission: {
    text: "Try DCA in your practice portfolio: pick one stock or ETF and buy a fixed amount, like $500, today. Then come back next week and buy $500 again, whatever the price.",
    link: "markets.html",
    label: "Go to Markets"
  },

  sources: [
    { title: "MoneySense: Managing investment risk (dollar-cost averaging)", url: "https://www.moneysense.gov.sg/investments/investment-risk/" }
  ]
});

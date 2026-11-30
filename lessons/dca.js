// ===== Level 24 · Building a portfolio: Dollar-cost averaging =====
// Facts checked against MAS MoneySense (Managing investment risk: dollar-cost averaging). Example calculated in code.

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

  mission: {
    text: "Try DCA in your practice portfolio: pick one stock or ETF and buy a fixed amount, like $500, today. Then come back next week and buy $500 again, whatever the price.",
    link: "markets.html",
    label: "Go to Markets"
  },

  sources: [
    { title: "MoneySense: Managing investment risk (dollar-cost averaging)", url: "https://www.moneysense.gov.sg/investments/investment-risk/" }
  ]
});

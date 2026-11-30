// ===== Level 16 · Investing basics: How prices move =====
// Facts checked against MAS MoneySense (Guide to shares: what you need to know before you invest).

registerLesson({
  id: "how-prices-move",

  cards: [
    {
      title: "Buyers and sellers set the price",
      body: `
        <p>A share price is simply the last price a buyer and a seller agreed on.</p>
        <ul>
          <li>More people want to <strong>buy</strong> than sell → the price goes <strong>up</strong></li>
          <li>More people want to <strong>sell</strong> than buy → the price goes <strong>down</strong></li>
        </ul>
        <p>That's why prices change every few seconds while the market is open.</p>`
    },
    {
      title: "What changes people's minds",
      body: `
        <p>MoneySense notes that share prices change constantly, driven by:</p>
        <ul>
          <li><strong>Company news:</strong> profits, new products, a new CEO, a scandal</li>
          <li><strong>Industry developments:</strong> new rules, new competitors, new technology</li>
          <li><strong>The economy:</strong> interest rates, inflation, recessions, world events</li>
        </ul>
        <p>Not all shares react the same way. A rate rise might hurt one company and barely touch another.</p>`
    },
    {
      title: "It's about the future",
      body: `
        <p>Prices reflect what investors <strong>expect</strong> a company to earn in the future, not just what it earns today.</p>
        <p>That's why a company can report record profits and its share price still falls, because investors had expected even more. And a struggling company's shares can jump on hopes that things will improve.</p>`
    },
    {
      title: "Market value: size matters",
      body: `
        <p>A company's <strong>market capitalisation</strong> ("market cap") is its total value on the stock market:</p>
        <p><strong>Share price × number of shares</strong></p>
        <ul>
          <li>A $50 share with 10 million shares = a <strong>$500 million</strong> company</li>
        </ul>
        <p>A high share price doesn't mean a company is big. A $10 share can belong to a bigger company than a $500 share, if it has far more shares.</p>`
    },
    {
      title: "Short-term noise, long-term story",
      body: `
        <p>Day to day, prices can swing on rumours, headlines and emotions. There's <strong>no floor</strong> on how far a price can fall, and a share can drop sharply if the business does badly.</p>
        <p>Over many years, prices tend to follow how well the business actually does. Long-term investors try not to panic at every daily move, and they never invest money they might need soon.</p>`
    }
  ],

  quiz: [
    {
      q: "Lots of people suddenly want to buy a share, but few want to sell. What usually happens to the price?",
      options: ["It goes down", "It goes up", "It stays exactly the same", "Trading stops forever"],
      answer: 1,
      explain: "When demand is higher than supply, buyers have to offer more, so the price rises."
    },
    {
      q: "A company reports record profits, but its share price falls. What's the most likely reason?",
      options: [
        "The stock exchange made a mistake",
        "Investors had expected even higher profits",
        "Record profits are always bad news",
        "The company stopped existing"
      ],
      answer: 1,
      explain: "Prices reflect expectations. If results are good but not as good as hoped, the price can still fall."
    },
    {
      q: "A company has 20 million shares, each worth $25. What's its market cap?",
      options: ["$25 million", "$45 million", "$500 million", "$5 billion"],
      answer: 2,
      explain: "Market cap = share price × number of shares = $25 × 20 million = $500 million."
    },
    {
      q: "Company A's share price is $500. Company B's is $10. Which statement is correct?",
      options: [
        "A must be the bigger company",
        "B must be the bigger company",
        "You can't tell without knowing how many shares each has",
        "A is always the better investment"
      ],
      answer: 2,
      explain: "Size depends on market cap, which is price × number of shares, not on the share price alone."
    },
    {
      q: "Which of these is NOT a main driver of share prices?",
      options: [
        "Company profits and news",
        "Interest rates and the economy",
        "Industry changes",
        "The colour of the company's logo"
      ],
      answer: 3,
      explain: "Company news, industry developments and the wider economy drive prices. Logo colours, thankfully, don't."
    }
  ],

  mission: {
    text: "Open any stock on the Markets page and look at its chart. Switch between 1D and 1Y, and notice how much bumpier the short-term view is.",
    link: "markets.html",
    label: "Go to Markets"
  },

  sources: [
    { title: "MoneySense: Guide to shares, what you need to know before you invest", url: "https://www.moneysense.gov.sg/guide-to-shares-what-you-need-to-know-before-you-invest/" }
  ]
});
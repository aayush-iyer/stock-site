// ===== Level 18 · Investing basics: ETFs and index funds =====
// Facts checked against MAS MoneySense (Guide to ETFs: understanding ETFs; how synthetic ETFs work).
// Fee example calculated in code.

registerLesson({
  id: "etfs-index-funds",

  cards: [
    {
      title: "Buy hundreds of companies at once",
      body: `
        <p>Picking individual winners is hard. An <strong>index fund</strong> takes a different approach: it buys <strong>all</strong> the companies in a market index, so you own a small piece of every one.</p>
        <p>An <strong>index</strong> is a list that tracks part of the market:</p>
        <ul>
          <li><strong>S&amp;P 500:</strong> around 500 of the largest US companies</li>
          <li><strong>Straits Times Index (STI):</strong> the 30 biggest companies on SGX</li>
        </ul>`
    },
    {
      title: "What's an ETF?",
      body: `
        <p>An <strong>Exchange-Traded Fund (ETF)</strong> is an investment fund that's listed and traded on a stock exchange, just like a share.</p>
        <p>Many ETFs are index funds. With one purchase, an S&amp;P 500 ETF gives you a slice of hundreds of companies, and you can buy or sell it any time the market is open.</p>`
    },
    {
      title: "Why so many people use them",
      body: `
        <ul>
          <li><strong>Instant diversification:</strong> one bad company can't sink you</li>
          <li><strong>Low cost:</strong> index ETFs just follow a list, so their yearly fee (the <strong>expense ratio</strong>) is often well under 0.5%</li>
          <li><strong>Simple:</strong> no need to research and pick dozens of companies yourself</li>
        </ul>
        <p>Low fees add up. $10,000 growing 7% a year for 20 years ends at about <strong>$37,980</strong> after a 0.1% fee, but only about <strong>$29,180</strong> after a 1.5% fee.</p>`
    },
    {
      title: "The risks are still real",
      body: `
        <ul>
          <li><strong>Market risk:</strong> if the whole market falls, an index fund falls with it</li>
          <li><strong>Tracking error:</strong> an ETF may not perfectly copy its index. Lower is better.</li>
          <li><strong>Currency risk:</strong> a US ETF is priced in US dollars, so changes in the USD/SGD exchange rate affect your returns in Singapore dollars</li>
          <li><strong>Synthetic ETFs</strong> use derivatives instead of owning the actual shares. If the other party fails, the ETF can lose money even when the index is doing well.</li>
        </ul>`
    },
    {
      title: "Index funds vs picking stocks",
      body: `
        <p>Choosing a few companies can beat the market, or badly lag it. An index fund aims to <strong>match</strong> the market, minus a small fee.</p>
        <p>Many long-term investors build their portfolio around low-cost index funds because they're diversified, cheap and easy to stick with. Whatever you choose, read the fund's factsheet: what it tracks, its fees, and whether it's physical or synthetic.</p>`
    }
  ],

  quiz: [
    {
      q: "What does an S&P 500 index fund hold?",
      options: [
        "Only Apple shares",
        "Shares in around 500 of the largest US companies",
        "Singapore government bonds",
        "Gold"
      ],
      answer: 1,
      explain: "It tracks the S&P 500 index, so it holds around 500 large US companies in one fund."
    },
    {
      q: "What's an ETF?",
      options: [
        "A type of bank account",
        "An investment fund traded on a stock exchange like a share",
        "A government grant",
        "A loan to a company"
      ],
      answer: 1,
      explain: "An Exchange-Traded Fund is a fund listed on a stock exchange. You buy and sell it just like a share."
    },
    {
      q: "Why do index ETFs usually have low fees?",
      options: [
        "They're run by the government",
        "They simply follow an index instead of paying experts to pick stocks",
        "They don't own any shares",
        "Fees are illegal in Singapore"
      ],
      answer: 1,
      explain: "Following a list is cheap. Funds that try to pick winners usually charge more for the research."
    },
    {
      q: "The whole US stock market falls 20%. What likely happens to your S&P 500 ETF?",
      options: [
        "It's protected and stays the same",
        "It falls by roughly the same amount",
        "It rises 20%",
        "It's automatically sold"
      ],
      answer: 1,
      explain: "Index funds give you the market's ups and downs. Diversification protects you from one company failing, not from the whole market falling."
    },
    {
      q: "What's special about a synthetic ETF?",
      options: [
        "It's made of plastic",
        "It uses derivatives instead of owning the shares in the index directly",
        "It can't lose money",
        "It only invests in Singapore"
      ],
      answer: 1,
      explain: "Synthetic ETFs replicate index returns through derivatives, which adds counterparty risk if the other party fails."
    }
  ],

  mission: {
    text: "On the Markets page, look up SPY, an ETF that tracks the S&P 500, and compare its chart with a single stock like AAPL.",
    link: "markets.html",
    label: "Go to Markets"
  },

  sources: [
    { title: "MoneySense: Guide to ETFs, understanding exchange-traded funds", url: "https://www.moneysense.gov.sg/guide-to-etfs-understanding-exchange-traded-funds/" },
    { title: "MoneySense: Guide to ETFs, how synthetic ETFs work", url: "https://www.moneysense.gov.sg/guide-to-etfs-how-synthetic-etfs-work/" }
  ]
});
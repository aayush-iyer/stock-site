// ===== Choosing investments, level 3: Cheap or expensive? =====
// Facts checked 5 Dec 2026 against the US SEC's Investor.gov (P/E ratio; market capitalisation) and the SEC's
// Beginners' Guide to Financial Statements (P/E = price ÷ EPS; shareholders' equity). Builds on the
// "Reading a stock page" level. Companies and numbers are made up; ratios calculated in code.

registerLesson({
  id: "cheap-or-expensive",

  cards: [
    {
      title: "A low price doesn't mean cheap",
      body: `
        <p>A S$1 share isn't automatically cheap, and a S$500 share isn't automatically expensive. The share price alone tells you almost nothing.</p>
        <p>What matters is the price <strong>compared with what you get</strong>: the company's profits, what it owns, and the cash it pays out.</p>
        <p><strong>Valuation ratios</strong> make that comparison. They help you ask "Am I paying a lot or a little for this business?" They can't tell you what will happen next.</p>`
    },
    {
      title: "P/E: paying for profits",
      body: `
        <p><strong>P/E ratio</strong> = share price ÷ earnings (profit) per share over the last 12 months.</p>
        <ul>
          <li><em>Steady Foods</em> (made up): price S$20, EPS S$2 → P/E <strong>10</strong></li>
          <li><em>Rocket Apps</em> (made up): price S$45, EPS S$1.50 → P/E <strong>30</strong></li>
        </ul>
        <p>Rocket Apps investors pay S$30 for every S$1 of yearly profit. Why? They expect its profits to grow fast. If its EPS doubled and the price stayed the same, its P/E would drop to 15.</p>
        <p>But a high P/E is a bet on that growth. If growth disappoints, the price can fall hard.</p>`
    },
    {
      title: "Price-to-book and dividend yield",
      body: `
        <p><strong>Price-to-book (P/B)</strong> = share price ÷ shareholders' equity per share. It compares the price with what the company owns, after its debts, on paper.</p>
        <ul>
          <li>Steady Foods: S$20 ÷ S$8 of equity per share → P/B <strong>2.5</strong></li>
          <li>Rocket Apps: S$45 ÷ S$9 → P/B <strong>5</strong></li>
        </ul>
        <p>P/B is most useful for businesses whose value is mainly in what they own, such as banks and property companies.</p>
        <p><strong>Dividend yield</strong> = yearly dividends per share ÷ share price. Steady Foods pays S$0.80 → <strong>4%</strong>. Rocket Apps pays nothing → <strong>0%</strong>, because it reinvests its profits to grow.</p>`
    },
    {
      title: "Compare like with like",
      body: `
        <p>A ratio means little on its own. To use it fairly:</p>
        <ul>
          <li><strong>Compare with similar companies.</strong> Normal P/Es differ a lot between industries, like banks and software firms.</li>
          <li><strong>Compare with the company's own past.</strong> Is it higher or lower than usual, and why?</li>
          <li><strong>Check the profit is real and repeatable.</strong> A one-off gain, like selling a building, makes a P/E look low for just one year.</li>
          <li><strong>P/E doesn't work for loss-making companies.</strong> There's no profit to divide by.</li>
        </ul>`
    },
    {
      title: "The value trap",
      body: `
        <p>Some shares look cheap because the business is in trouble. That's called a <strong>value trap</strong>.</p>
        <p>Example: <em>Old Town Video</em> (made up) pays a S$0.60 yearly dividend. Its share price falls from S$12 to S$6, so its dividend yield jumps from 5% to <strong>10%</strong>, and its P/E looks low.</p>
        <p>But if customers are leaving, next year's profit, and the dividend, may be cut. The "cheap" share can keep getting cheaper.</p>
        <p>A low ratio isn't the answer. It's a question: <strong>why is it cheap?</strong> Go back to the business and the numbers from the last two levels.</p>`
    }
  ],

  quiz: [
    {
      q: "Share A costs S$2 and share B costs S$200. Which is cheaper?",
      options: [
        "Share A, because its price is lower",
        "Share B, because expensive shares are better quality",
        "You can't tell from the price alone; you need to compare it with profits, assets or dividends",
        "They're the same"
      ],
      answer: 2,
      explain: "Price alone says nothing about value. Ratios like P/E compare the price with what you actually get."
    },
    {
      q: "A share costs S$30 and the company earned S$1.50 per share over the last 12 months. What's its P/E?",
      options: [
        "4.5",
        "20",
        "31.5",
        "45"
      ],
      answer: 1,
      explain: "P/E = price ÷ earnings per share = S$30 ÷ S$1.50 = 20."
    },
    {
      q: "Why might investors happily pay a P/E of 40 for a company?",
      options: [
        "They expect its profits to grow fast",
        "A high P/E means the company can't lose money",
        "High P/E shares always pay big dividends",
        "The government guarantees high P/E shares"
      ],
      answer: 0,
      explain: "A high P/E usually reflects expectations of fast growth. If that growth doesn't happen, the price can fall a lot."
    },
    {
      q: "What's the fairest way to judge whether a bank's P/E is high?",
      options: [
        "Compare it with a software company's P/E",
        "Compare it with other banks and with the bank's own past P/E",
        "Compare it with the price of gold",
        "Any P/E above 10 is always too high"
      ],
      answer: 1,
      explain: "Normal ratios differ by industry. Compare with similar companies and with the company's own history."
    },
    {
      q: "A share's dividend yield has jumped to 12% because its price halved while its business shrinks. What's the risk?",
      options: [
        "None: a 12% yield is guaranteed",
        "It could be a value trap: the dividend may be cut and the price may keep falling",
        "The yield will definitely rise further",
        "High yields are illegal in Singapore"
      ],
      answer: 1,
      explain: "A yield that's high because the price crashed is a warning sign. If profits keep falling, the dividend can be cut."
    }
  ],

  mission: {
    text: "Open the stock pages for two companies in the same industry, such as KO and PEP. Compare their P/E ratios and dividend yields in Key stats. Then ask: why might they differ?",
    link: "stock.html?symbol=KO",
    label: "Open KO's stock page"
  },

  sources: [
    { title: "Investor.gov (US SEC): Price-earnings (P/E) ratio", url: "https://www.investor.gov/introduction-investing/investing-basics/glossary/price-earnings-pe-ratio" },
    { title: "US SEC: Beginners' guide to financial statements", url: "https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements" },
    { title: "MoneySense: Guide to shares, how to invest", url: "https://www.moneysense.gov.sg/guide-to-shares-how-to-invest/" }
  ]
});

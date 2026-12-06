// ===== Level 26 · Building a portfolio: Dividends and tax =====
// Facts checked against IRAS (dividends; gains from sale of shares) and the US IRS (30% withholding on dividends to
// nonresident aliens; treaty list has no Singapore; Form W-8 BEN; Publication 519; nonresident estate tax).
// Sources switched from robo-adviser articles to the IRS on 6 Dec 2026 (independence policy). Not tax advice.

registerLesson({
  id: "dividends-tax",

  cards: [
    {
      title: "Dividends: your share of the profits",
      body: `
        <p>A <strong>dividend</strong> is a payment some companies make to shareholders out of their profits, often every quarter or every six months.</p>
        <ul>
          <li>Own 100 shares, company pays $0.50 per share → you get <strong>$50</strong></li>
        </ul>
        <p>You can spend dividends or <strong>reinvest</strong> them to buy more shares, which helps compounding. Dividends aren't guaranteed: companies can cut or stop them when profits fall.</p>`
    },
    {
      title: "Singapore: very investor-friendly",
      body: `
        <p>For individual investors in Singapore, IRAS generally does <strong>not</strong> tax:</p>
        <ul>
          <li><strong>Capital gains</strong> from selling shares at a profit, unless you're trading as a business</li>
          <li><strong>Dividends from Singapore companies</strong>, paid under the one-tier system, because the company has already paid tax on its profits</li>
          <li><strong>Foreign dividends</strong> received by resident individuals (not through a partnership)</li>
        </ul>`
    },
    {
      title: "The catch with US shares: 30% withholding",
      body: `
        <p>Singapore doesn't have an income tax treaty with the US. So when a US company or US-listed ETF pays you a dividend, <strong>30% is taken by the US before it reaches you</strong>.</p>
        <ul>
          <li>$100 US dividend → you receive <strong>$70</strong></li>
        </ul>
        <p>This is usually the final tax, and you can't claim it back. Your broker will ask you to fill in a <strong>W-8BEN</strong> form to confirm you're not a US person, but for Singapore residents it doesn't reduce the 30%.</p>`
    },
    {
      title: "What this means for you",
      body: `
        <ul>
          <li>A US share with a 3% dividend yield gives you about <strong>2.1%</strong> after withholding</li>
          <li>Selling US shares at a profit isn't taxed by the US for most non-US investors, and isn't taxed in Singapore either</li>
          <li>Some investors compare US-listed ETFs with similar funds listed elsewhere, because withholding can differ</li>
        </ul>
        <p>Very large US holdings can also be exposed to <strong>US estate tax</strong>. That's worth reading up on before investing big amounts.</p>`
    },
    {
      title: "Keep records, and don't let tax lead",
      body: `
        <ul>
          <li>Keep your broker statements: dividends, trades and fees</li>
          <li>If you trade very frequently, as if it were a business, profits <strong>may</strong> be treated as taxable income</li>
          <li>Rules change. Check IRAS or a tax professional if you're unsure.</li>
        </ul>
        <p>Tax matters, but choose investments for good reasons first: diversification, cost and your goals. Then think about tax.</p>`
    }
  ],

  quiz: [
    {
      q: "You own 200 shares of a company paying $0.25 per share in dividends. How much do you receive (before any tax)?",
      options: ["$25", "$50", "$200", "$8"],
      answer: 1,
      explain: "200 × $0.25 = $50."
    },
    {
      q: "You're a Singapore resident and sell shares for a profit (not as a business). Is the gain generally taxed in Singapore?",
      options: [
        "Yes, at 17%",
        "No, Singapore generally doesn't tax capital gains for individuals",
        "Only if the profit is over $1,000",
        "Yes, at 30%"
      ],
      answer: 1,
      explain: "IRAS says gains from selling shares are generally not taxable, unless you're trading as a business."
    },
    {
      q: "A US company pays you a $200 dividend. As a Singapore resident, about how much do you actually receive?",
      options: ["$200", "$170", "$140", "$60"],
      answer: 2,
      explain: "30% US withholding = $60, so you receive about $140. There's no US–Singapore treaty to reduce it."
    },
    {
      q: "Are dividends from Singapore companies (one-tier) taxed for individual shareholders?",
      options: [
        "Yes, at your income tax rate",
        "No, they're generally tax-exempt because the company already paid tax",
        "Yes, at 30%",
        "Only for foreigners"
      ],
      answer: 1,
      explain: "Under the one-tier system, tax paid by the company is final, so these dividends aren't taxed again."
    },
    {
      q: "Does filling in a W-8BEN form reduce the 30% US dividend withholding for Singapore residents?",
      options: [
        "Yes, it cuts it to 15%",
        "Yes, it removes it completely",
        "No: Singapore has no US tax treaty, so it stays at 30%",
        "W-8BEN is only for Americans"
      ],
      answer: 2,
      explain: "The W-8BEN confirms you're not a US person. Without a treaty, the rate for Singapore residents stays at 30%."
    }
  ],

  sources: [
    { title: "IRAS: Dividends", url: "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/dividends" },
    { title: "IRAS: Gains from sale of property, shares and financial instruments", url: "https://iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/gains-from-sale-of-property-shares-and-financial-instruments" },
    { title: "IRS: Withholding on specific income (30% on dividends to nonresident aliens)", url: "https://www.irs.gov/individuals/international-taxpayers/withholding-on-specific-income" },
    { title: "IRS: United States income tax treaties, A to Z (Singapore isn't listed)", url: "https://www.irs.gov/businesses/international-businesses/united-states-income-tax-treaties-a-to-z" },
    { title: "IRS: About Form W-8 BEN", url: "https://www.irs.gov/forms-pubs/about-form-w-8-ben" },
    { title: "IRS: Publication 519, US tax guide for aliens (capital gains)", url: "https://www.irs.gov/publications/p519" },
    { title: "IRS: Some nonresidents with US assets must file estate tax returns", url: "https://irs.gov/individuals/international-taxpayers/some-nonresidents-with-u-s-assets-must-file-estate-tax-returns" }
  ]
});
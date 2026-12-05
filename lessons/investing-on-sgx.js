// ===== Choosing investments, level 4: Investing on SGX =====
// Facts checked 5 Dec 2026 against SGX (Straits Times Index page: market-cap weighted, top 30 companies),
// MAS MoneySense (Guide to shares: how to invest — CDP vs custodian accounts, board lots of 100 and 10,
// fee types with GST; Understanding REITs — distributions, 90% payout for tax transparency, risks, leverage
// limits under the Code on Collective Investment Schemes) and National Youth Council (age 18 to open accounts).
// Not included because no official page could be confirmed: the SGX settlement period and the exact REIT
// leverage figure. Companies are made up; examples calculated in code.

registerLesson({
  id: "investing-on-sgx",

  cards: [
    {
      title: "SGX and the STI",
      body: `
        <p>The <strong>Singapore Exchange (SGX)</strong> is where Singapore's listed companies are bought and sold.</p>
        <p>The <strong>Straits Times Index (STI)</strong> tracks the <strong>top 30 companies</strong> listed on SGX. It's weighted by market capitalisation, so bigger companies count for more. When the news says "Singapore shares rose today", it usually means the STI.</p>
        <p>You'll often hear large, well-established companies called <strong>blue chips</strong>. That means big and well known. It doesn't mean safe: blue-chip shares can still fall a lot.</p>`
    },
    {
      title: "The accounts you need",
      body: `
        <p>To buy SGX shares you need to be 18 or older, with a <strong>brokerage account</strong> to place trades. Your shares can then be held in one of two ways:</p>
        <ul>
          <li><strong>CDP account:</strong> a Central Depository account run by SGX. The shares are held <strong>in your own name</strong>, and dividends go straight to the bank account linked to it.</li>
          <li><strong>Custodian account:</strong> the broker holds the shares <strong>on your behalf</strong>.</li>
        </ul>
        <p>Before choosing, ask the broker how you'll receive dividends and company notices, and what fees apply.</p>`
    },
    {
      title: "Board lots and fees",
      body: `
        <p>SGX shares are usually traded in <strong>board lots of 100 shares</strong>, and many can also be bought in lots of 10.</p>
        <p>Example: a share priced at S$3.50 costs <strong>S$350</strong> for one lot of 100, or <strong>S$35</strong> for a lot of 10, plus fees.</p>
        <p>Every trade has fees:</p>
        <ul>
          <li>a <strong>brokerage commission</strong> (usually a percentage of the trade's value)</li>
          <li>a <strong>CDP clearing fee</strong></li>
          <li>an <strong>SGX trading access fee</strong></li>
        </ul>
        <p>GST is added to all of these fees.</p>`
    },
    {
      title: "REITs: owning a slice of property",
      body: `
        <p>A <strong>Real Estate Investment Trust (REIT)</strong> pools investors' money to own income-producing property, such as malls, offices, hotels or warehouses. SGX has many of them.</p>
        <p>The rent, after fees, is paid out to unit holders regularly as <strong>distributions</strong>. A REIT that pays out at least <strong>90%</strong> of its taxable income each year gets special tax treatment from IRAS, so most pay out a lot.</p>
        <p>Example: <em>Harbourfront Malls REIT</em> (made up) costs S$1.20 a unit and paid S$0.072 per unit last year, a yield of <strong>6%</strong>.</p>
        <p>MAS also limits how much a REIT can borrow compared with the value of its property.</p>`
    },
    {
      title: "REITs aren't risk-free",
      body: `
        <p>MoneySense warns: don't assume REITs are low risk, or that their payouts will always continue. Risks include:</p>
        <ul>
          <li><strong>Market risk:</strong> unit prices go up and down like shares</li>
          <li><strong>Income risk:</strong> if tenants leave or rents fall, distributions can be cut</li>
          <li><strong>Debt and interest rates:</strong> REITs borrow, and higher interest costs leave less to pay out</li>
          <li><strong>Land lease expiry:</strong> property on leased land can lose value as the lease runs down</li>
        </ul>
        <p>Judge a REIT like any company: what it owns, who its tenants are, and how much it owes.</p>`
    }
  ],

  quiz: [
    {
      q: "What does the Straits Times Index (STI) track?",
      options: [
        "Every company in Asia",
        "The top 30 companies listed on SGX",
        "Singapore's inflation rate",
        "Only Singapore banks"
      ],
      answer: 1,
      explain: "The STI tracks the top 30 companies listed on SGX, weighted by market capitalisation."
    },
    {
      q: "What's the main difference between a CDP account and a custodian account?",
      options: [
        "With CDP the shares are held in your own name; with a custodian account the broker holds them for you",
        "CDP accounts are only for companies",
        "Custodian accounts can't hold Singapore shares",
        "There's no difference"
      ],
      answer: 0,
      explain: "A CDP account holds shares in your own name. In a custodian account, the broker holds them on your behalf."
    },
    {
      q: "A share costs S$2.40. How much does one board lot of 100 shares cost, before fees?",
      options: [
        "S$2.40",
        "S$24",
        "S$240",
        "S$2,400"
      ],
      answer: 2,
      explain: "100 shares × S$2.40 = S$240, plus brokerage, clearing and access fees, and GST on those fees."
    },
    {
      q: "Why do most Singapore REITs pay out so much of their income?",
      options: [
        "The law says they must pay out 100%",
        "Paying out at least 90% of taxable income gets them special tax treatment from IRAS",
        "They have no costs",
        "To make their unit price go up"
      ],
      answer: 1,
      explain: "REITs that distribute at least 90% of taxable income each year get tax transparency treatment from IRAS."
    },
    {
      q: "Which of these could cause a REIT to cut its distributions?",
      options: [
        "Tenants leaving and higher interest costs on its loans",
        "More investors buying its units",
        "Being listed on SGX",
        "Nothing: REIT payouts are guaranteed"
      ],
      answer: 0,
      explain: "Less rent coming in, or more going out on interest, leaves less to distribute. REIT payouts aren't guaranteed."
    }
  ],

  mission: {
    text: "Look at the STI's 30 companies on sgx.com. Which industries appear most often? Would owning only STI companies give you a well-spread portfolio?",
    link: "https://www.sgx.com/indices/products/sti",
    label: "See the STI on sgx.com"
  },

  sources: [
    { title: "SGX: Straits Times Index (STI)", url: "https://www.sgx.com/indices/products/sti" },
    { title: "MoneySense: Guide to shares, how to invest", url: "https://www.moneysense.gov.sg/guide-to-shares-how-to-invest/" },
    { title: "MoneySense: Understanding real estate investment trusts (REITs)", url: "https://www.moneysense.gov.sg/investments/understanding-real-estate-investment-trusts-reits/" },
    { title: "National Youth Council: Open your first brokerage account", url: "https://discover.nyc.gov.sg/finlit/Life-Hacks/Investment/Open-your-first-brokerage-account" }
  ]
});

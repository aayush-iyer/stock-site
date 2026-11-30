// ===== Level 32 · Singapore money: Buying a home =====
// Facts checked against HDB (credit to finance a flat purchase; conditions after buying), MAS (new housing loans:
// TDSR), MND (Standard/Plus/Prime classification) and gov.sg (housing grants for first-timers). Examples in code.

registerLesson({
  id: "housing",

  cards: [
    {
      title: "Your biggest purchase",
      body: `
        <p>For most Singaporeans, a home is the biggest thing they'll ever buy. The main options:</p>
        <ul>
          <li><strong>BTO flat:</strong> a new HDB flat bought directly from HDB, at a discount to market prices, but often with a wait of a few years</li>
          <li><strong>Resale flat:</strong> an existing HDB flat bought from its owner, so you can move in sooner</li>
          <li><strong>Executive condo or private property:</strong> usually much more expensive</li>
        </ul>`
    },
    {
      title: "Help for first-timers",
      body: `
        <p>Eligible first-timer families can get <strong>housing grants</strong> paid into their CPF:</p>
        <ul>
          <li>Up to <strong>$120,000</strong> (Enhanced CPF Housing Grant) for a new or resale flat</li>
          <li>Up to <strong>$230,000</strong> in total grants for a resale flat, when combined with other grants</li>
        </ul>
        <p>The exact amount depends on things like household income. Lower incomes get more.</p>`
    },
    {
      title: "How much can you borrow?",
      body: `
        <ul>
          <li><strong>Loan-to-value (LTV):</strong> both HDB and bank loans can cover up to <strong>75%</strong> of the flat's price or value</li>
          <li><strong>Mortgage Servicing Ratio (MSR):</strong> for HDB flats and ECs, your home loan repayments can't be more than <strong>30%</strong> of your gross monthly income</li>
          <li><strong>Total Debt Servicing Ratio (TDSR):</strong> all your debt repayments together can't be more than <strong>55%</strong> of your gross monthly income</li>
        </ul>
        <p>Example: a household earning <strong>$8,000</strong> a month can put at most <strong>$2,400</strong> a month towards an HDB loan.</p>`
    },
    {
      title: "The downpayment and other costs",
      body: `
        <p>With a 75% loan on a $500,000 flat, you'd need a <strong>$125,000 downpayment</strong>. At least 5% of the price ($25,000) must be <strong>cash</strong>, and the rest can come from cash or your CPF OA.</p>
        <p>Budget for more than just the price:</p>
        <ul>
          <li>Stamp duty and legal fees</li>
          <li>Renovation and furniture, which can easily cost tens of thousands</li>
          <li>Ongoing costs like conservancy charges, utilities and property tax</li>
        </ul>`
    },
    {
      title: "Rules after you buy",
      body: `
        <p>HDB flats come with a <strong>Minimum Occupation Period (MOP)</strong>, which is how long you must live in the flat before you can sell it or rent out the whole flat:</p>
        <ul>
          <li><strong>5 years</strong> for Standard flats</li>
          <li><strong>10 years</strong> for Plus and Prime flats, which also come with tighter rules</li>
        </ul>
        <p>Buying a home is a long-term commitment. Plan your finances for decades, not just the first few years.</p>`
    }
  ],

  quiz: [
    {
      q: "What's the maximum loan-to-value for an HDB loan or a bank loan on an HDB flat?",
      options: ["50%", "75%", "90%", "100%"],
      answer: 1,
      explain: "Both HDB and bank loans can cover up to 75% of the flat's price or value. The rest is your downpayment."
    },
    {
      q: "Your household earns $6,000 a month. Under the 30% MSR, what's the most you can spend on HDB loan repayments?",
      options: ["$1,200", "$1,800", "$3,300", "$6,000"],
      answer: 1,
      explain: "30% of $6,000 = $1,800 a month."
    },
    {
      q: "You're buying a $400,000 flat with a 75% loan. What's the downpayment, and how much must be cash at minimum?",
      options: [
        "$100,000, with at least $20,000 in cash",
        "$300,000, all in cash",
        "$40,000, with no cash needed",
        "$100,000, all from CPF"
      ],
      answer: 0,
      explain: "25% of $400,000 = $100,000 downpayment. At least 5% of the price ($20,000) must be cash; the rest can be cash or CPF OA."
    },
    {
      q: "What does the Total Debt Servicing Ratio (TDSR) limit?",
      options: [
        "Only your home loan",
        "All your monthly debt repayments together, to 55% of gross monthly income",
        "Your monthly spending on food",
        "How many homes you can own"
      ],
      answer: 1,
      explain: "TDSR covers all debts together (home, car, credit cards and more), capped at 55% of gross monthly income."
    },
    {
      q: "What's the Minimum Occupation Period for a Standard HDB flat?",
      options: ["1 year", "3 years", "5 years", "20 years"],
      answer: 2,
      explain: "Standard flats have a 5-year MOP. Plus and Prime flats have 10 years."
    }
  ],

  sources: [
    { title: "HDB: Credit to finance a flat purchase", url: "https://www.hdb.gov.sg/residential/buying-a-flat/working-out-your-flat-budget/credit-to-finance-a-flat-purchase" },
    { title: "HDB: Conditions after buying (MOP)", url: "https://www.hdb.gov.sg/residential/buying-a-flat/conditions-after-buying?anchor=mop" },
    { title: "MAS: New housing loans (TDSR)", url: "https://www.mas.gov.sg/regulation/explainers/new-housing-loans" },
    { title: "MND: Standard, Plus and Prime flats", url: "https://mnd.gov.sg/our-work/housing-a-nation/bto-classification" },
    { title: "gov.sg: A home for everyone (housing grants)", url: "https://www.gov.sg/article/a-home-for-everyone-singapores-public-housing" }
  ]
});
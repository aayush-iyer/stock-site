// ===== Level 28 · Singapore money: T-bills and Singapore Savings Bonds =====
// Facts checked against MAS (Singapore Savings Bonds; T-bills information for individuals; T-bills FAQs;
// Compare products for individuals).

registerLesson({
  id: "tbills-ssbs",

  cards: [
    {
      title: "Lending to the Singapore government",
      body: `
        <p>Remember bonds? The Singapore government also borrows from ordinary people, and it's one of the safest borrowers there is.</p>
        <p>Two products are popular with young Singaporeans:</p>
        <ul>
          <li><strong>Singapore Savings Bonds (SSBs)</strong></li>
          <li><strong>Treasury bills (T-bills)</strong></li>
        </ul>
        <p>Both are <strong>fully backed by the Singapore Government</strong>. You'll need to be 18 or older with an individual CDP account to buy them.</p>`
    },
    {
      title: "Singapore Savings Bonds",
      body: `
        <ul>
          <li><strong>Minimum $500</strong>, in multiples of $500; you can hold up to <strong>$200,000</strong></li>
          <li>Last up to <strong>10 years</strong>, with interest paid every 6 months</li>
          <li>Interest <strong>steps up</strong> each year, so the longer you hold, the higher your average return</li>
          <li>You can <strong>cash out in any month</strong> and get your full amount back plus interest earned, with no penalty</li>
        </ul>
        <p>That flexibility makes SSBs a popular home for part of an emergency fund or medium-term savings. A new SSB is issued every month.</p>`
    },
    {
      title: "T-bills",
      body: `
        <ul>
          <li>Short-term: <strong>6 months or 1 year</strong></li>
          <li><strong>Minimum $1,000</strong>, in multiples of $1,000</li>
          <li>Sold by <strong>auction</strong>, so the yield is set by the auction results</li>
          <li>Bought at a <strong>discount</strong>: you pay a bit less than $1,000 and get the full $1,000 back at maturity</li>
        </ul>
        <p>Example: at a 4% yield on a 6-month T-bill, you'd pay about <strong>$980</strong> for $1,000 of T-bills. The difference is your return.</p>`
    },
    {
      title: "SSBs vs T-bills",
      body: `
        <ul>
          <li><strong>Flexibility:</strong> SSBs can be cashed out any month. T-bills are meant to be held to maturity (selling early isn't easy).</li>
          <li><strong>Time:</strong> SSBs suit savings you might hold for years. T-bills suit money you'll need in 6–12 months.</li>
          <li><strong>Paying:</strong> both can be bought with cash or SRS. T-bills can also be bought with CPF Ordinary Account savings; SSBs can't.</li>
        </ul>
        <p>You apply through DBS/POSB, OCBC or UOB internet banking. Check MAS's site for the latest rates and dates.</p>`
    },
    {
      title: "Where they fit",
      body: `
        <p>SSBs and T-bills are <strong>low-risk</strong>, but they're not high-growth. Rates move with the market, and over decades they usually grow less than shares.</p>
        <p>Think of them as a safe place for money you'll need in the next few years, or for the steady part of your portfolio, alongside longer-term investments for growth.</p>`
    }
  ],

  quiz: [
    {
      q: "What's the minimum amount you can put into a Singapore Savings Bond?",
      options: ["$100", "$500", "$1,000", "$10,000"],
      answer: 1,
      explain: "SSBs start at $500, in multiples of $500, up to $200,000 per person."
    },
    {
      q: "What's special about cashing out a Singapore Savings Bond early?",
      options: [
        "You lose half your money",
        "You can redeem in any month and get your money back plus interest, with no penalty",
        "It's not allowed for 10 years",
        "You must sell it on the stock exchange"
      ],
      answer: 1,
      explain: "SSBs can be redeemed in any month for your full investment plus accrued interest."
    },
    {
      q: "A 6-month T-bill has a 4% yield. Roughly what do you pay for $1,000 of T-bills?",
      options: ["$1,040", "$1,000", "About $980", "$960"],
      answer: 2,
      explain: "T-bills are bought at a discount. At 4% for about 6 months, you pay about $980 and get $1,000 back at maturity."
    },
    {
      q: "Which of these can you use to buy T-bills, but NOT Singapore Savings Bonds?",
      options: ["Cash", "SRS funds", "CPF Ordinary Account savings", "A credit card"],
      answer: 2,
      explain: "T-bills can be bought with CPF OA savings (through CPFIS). SSBs can only be bought with cash or SRS."
    },
    {
      q: "Who backs Singapore Savings Bonds and T-bills?",
      options: ["DBS bank", "The Singapore Government", "SGX", "Nobody"],
      answer: 1,
      explain: "Both are issued and fully backed by the Singapore Government."
    }
  ],

  sources: [
    { title: "MAS: Investing in Singapore Savings Bonds", url: "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds" },
    { title: "MAS: How to buy Singapore Savings Bonds", url: "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy" },
    { title: "MAS: T-bills, information for individuals", url: "https://www.mas.gov.sg/bonds-and-bills/singapore-government-t-bills-information-for-individuals" },
    { title: "MAS: T-bills FAQs", url: "https://www.mas.gov.sg/contact-us/faqs/t-bills-faqs" },
    { title: "MAS: Compare products for individuals", url: "https://www.mas.gov.sg/bonds-and-bills/compare-products-for-individuals" }
  ]
});
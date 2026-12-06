// ===== Level 28 · Singapore money: T-bills and Singapore Savings Bonds =====
// Facts checked against MAS (Singapore Savings Bonds; T-bills information for individuals; T-bills FAQs;
// Compare products for individuals).
// "Go deeper" card checked 6 Dec 2026 against MAS (SSB How to buy / How to redeem; Buy SGS bonds and T-bills at
// auction for individuals; T-bills FAQs; auction results table — BS26124E, 3 Dec 2026, cut-off price 98.958) and
// CPF Board (Investing your CPF savings: first $20,000 of OA kept aside). T-bill example calculated in code.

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

  deeper: {
    checked: "2026-12-06",
    title: "How to actually apply for SSBs and T-bills",
    teaser: "The accounts you need, how to apply with cash, SRS or CPF, key dates and fees. About 3 minutes.",
    body: `
      <p><strong>1. Set up your accounts</strong> (you need to be 18 or older)</p>
      <ul>
        <li>A bank account with <strong>DBS/POSB, OCBC or UOB</strong>.</li>
        <li>An <strong>individual CDP Securities account</strong> (free to open; a joint one won't work) with <strong>Direct Crediting Service</strong> turned on, so interest and repayments go straight to your bank account.</li>
      </ul>
      <p><strong>2. Singapore Savings Bonds</strong></p>
      <ul>
        <li>Apply with cash through the three banks' <strong>internet banking, apps or ATMs</strong>, not at a bank counter. Have your CDP account number ready.</li>
        <li>Applications open at 6pm on the <strong>1st business day</strong> of the month and close at 9pm on the <strong>4th last business day</strong>.</li>
        <li>Each application costs a <strong>$2</strong> bank fee, which isn't refunded. Once submitted, it can't be changed or cancelled.</li>
        <li>Results come out on the 3rd last business day. If too many people apply, you may get less than you asked for, and the rest is refunded.</li>
        <li><strong>Cashing out early:</strong> apply through the same channels in any month, in multiples of $500 ($2 fee). You get your money plus interest earned by the 2nd business day of the next month.</li>
      </ul>
      <p><strong>3. T-bills</strong></p>
      <ul>
        <li>Find the auction dates on MAS's <strong>issuance calendar</strong>. Banks' online applications can close <strong>1 to 2 business days before</strong> the auction, so check your bank's cut-off time.</li>
        <li>If you're not sure what yield to ask for, MAS suggests a <strong>non-competitive</strong> application: you only say how much to invest, and you get the auction's final (cut-off) yield. A <strong>competitive</strong> application sets the lowest yield you'd accept, but you may get less than you asked for, or nothing.</li>
        <li>The full amount is taken when you apply. After the auction, the discount comes back to you. Example: in MAS's 3 December 2026 six-month auction, the cut-off price was 98.958, so $1,000 of T-bills cost <strong>$989.58</strong> and pay back $1,000, a <strong>$10.42</strong> gain.</li>
        <li>You can't cash out T-bills early with MAS. Selling them through a bank branch before they mature may get you more or less than you paid.</li>
      </ul>
      <p><strong>4. Paying with SRS or CPF</strong></p>
      <ul>
        <li><strong>SRS:</strong> apply through your SRS operator's internet banking (DBS/POSB, OCBC or UOB).</li>
        <li><strong>CPF Ordinary Account (T-bills only):</strong> you need a CPF Investment Account with one of the three banks, and can only invest OA savings above the first $20,000. MAS points out that CPF interest may be higher than the yield on government securities, so compare first.</li>
      </ul>
      <p>Rates and dates change every month: always check MAS's website before applying.</p>`,
    sources: [
      { title: "MAS: How to buy Singapore Savings Bonds", url: "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy" },
      { title: "MAS: How to redeem Singapore Savings Bonds", url: "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-redeem" },
      { title: "MAS: Buy SGS bonds and T-bills at auction, for individuals", url: "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-government-securities/buy-sgs-bonds-and-t-bills-at-auction-for-individuals" },
      { title: "MAS: T-bills, information for individuals (auction results)", url: "https://www.mas.gov.sg/bonds-and-bills/singapore-government-t-bills-information-for-individuals" },
      { title: "MAS: T-bills FAQs", url: "https://www.mas.gov.sg/contact-us/faqs/t-bills-faqs" },
      { title: "CPF Board: Investing your CPF savings", url: "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings" }
    ]
  },

  sources: [
    { title: "MAS: Investing in Singapore Savings Bonds", url: "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds" },
    { title: "MAS: How to buy Singapore Savings Bonds", url: "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy" },
    { title: "MAS: T-bills, information for individuals", url: "https://www.mas.gov.sg/bonds-and-bills/singapore-government-t-bills-information-for-individuals" },
    { title: "MAS: T-bills FAQs", url: "https://www.mas.gov.sg/contact-us/faqs/t-bills-faqs" },
    { title: "MAS: Compare products for individuals", url: "https://www.mas.gov.sg/bonds-and-bills/compare-products-for-individuals" }
  ]
});
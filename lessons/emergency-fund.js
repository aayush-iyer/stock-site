// ===== Level 2 · Money basics: Your emergency fund =====
// Facts checked against MAS MoneySense (Basic Financial Planning Guide; deposit insurance) and CPF Board.

registerLesson({
  id: "emergency-fund",

  cards: [
    {
      title: "Life happens. Be ready for it.",
      body: `
        <p>An <strong>emergency fund</strong> is money set aside only for things you didn't plan for: losing your job, a medical bill, an urgent repair, a family emergency.</p>
        <p>Without one, a surprise bill can end up on a credit card, where interest is often over 25% a year, and one bad month turns into many.</p>
        <p>That's why it's usually the <strong>first</strong> thing to build, before investing.</p>`
    },
    {
      title: "How much? 3 to 6 months of expenses",
      body: `
        <p>MoneySense, Singapore's national financial education programme, suggests keeping <strong>at least 3 to 6 months</strong> of expenses. If your income is irregular (freelance, commission, gig work), aim for <strong>12 months</strong>.</p>
        <p>It's based on what you <strong>spend</strong>, not what you earn:</p>
        <ul>
          <li>Monthly expenses: $1,500</li>
          <li>3 months: <strong>$4,500</strong></li>
          <li>6 months: <strong>$9,000</strong></li>
        </ul>
        <p>Just starting out? Aim for one month first, then keep building.</p>`
    },
    {
      title: "Where to keep it",
      body: `
        <p>Your emergency fund must be <strong>safe</strong> and <strong>quick to get to</strong>. Earning a bit of interest is a bonus, not the goal.</p>
        <ul>
          <li><strong>Good:</strong> a separate savings account, so you're not tempted to spend it. Singapore Savings Bonds can hold part of it, since you can get your money back in any month with no penalty.</li>
          <li><strong>Not good:</strong> stocks or crypto. They can be down 30% exactly when you need the cash.</li>
          <li><strong>Not possible:</strong> your CPF. It's for retirement, housing and healthcare, so you can't take it out for emergencies.</li>
        </ul>`
    },
    {
      title: "Is money in the bank safe?",
      body: `
        <p>Yes, up to a limit. Singapore's <strong>Deposit Insurance Scheme</strong>, run by SDIC, protects your Singapore-dollar deposits up to <strong>$100,000 per person, per bank</strong>, if the bank were ever to fail.</p>
        <p>It covers savings, current and fixed deposit accounts at full banks and finance companies, and you don't need to sign up. Foreign-currency deposits are <strong>not</strong> covered.</p>`
    },
    {
      title: "What counts as an emergency?",
      body: `
        <p>Ask yourself: <em>"Is it urgent, necessary and unexpected?"</em> All three need to be true.</p>
        <ul>
          <li>✓ Losing your job, a hospital bill, your laptop for work breaking down</li>
          <li>✗ A sale, concert tickets, a holiday, a new phone because the old one is "slow"</li>
        </ul>
        <p>Plan for things you know are coming, like a holiday, with separate savings. If you do use the emergency fund, <strong>top it back up</strong> first before spending on wants again.</p>`
    }
  ],

  quiz: [
    {
      q: "Your monthly expenses are $2,000 and your job has a regular salary. What emergency fund should you aim for?",
      options: ["$2,000", "$6,000 to $12,000", "$24,000 at the very least", "Nothing, CPF will cover it"],
      answer: 1,
      explain: "3 to 6 months of expenses: 3 × $2,000 = $6,000 and 6 × $2,000 = $12,000. 12 months is suggested if your income is irregular."
    },
    {
      q: "Which is the best place to keep your emergency fund?",
      options: ["A separate savings account", "Shares of one exciting company", "Your CPF Ordinary Account", "Crypto, for the higher returns"],
      answer: 0,
      explain: "It must be safe and quick to reach. A separate account keeps it from being spent by accident. Shares and crypto can fall just when you need the money, and CPF can't be withdrawn for emergencies."
    },
    {
      q: "You have $120,000 in Singapore dollars at one bank. How much is protected by SDIC deposit insurance if that bank fails?",
      options: ["All $120,000", "$75,000", "$100,000", "Nothing, deposits aren't insured"],
      answer: 2,
      explain: "The limit is $100,000 per depositor per bank. The extra $20,000 isn't covered, so with large savings it's sensible to spread them across banks."
    },
    {
      q: "Which of these is a real reason to use your emergency fund?",
      options: ["A 50% off sale on a new phone", "An unexpected hospital bill", "Concert tickets that just went on sale", "A holiday you planned months ago"],
      answer: 1,
      explain: "An emergency is urgent, necessary and unexpected. A planned holiday or a sale doesn't count; save for those separately."
    },
    {
      q: "You've just started working and 3 months of expenses feels impossible. What's a good first step?",
      options: [
        "Skip the emergency fund and invest everything",
        "Wait until you earn more",
        "Start with one month of expenses, then keep building",
        "Use a credit card as your emergency fund"
      ],
      answer: 2,
      explain: "A small starter fund already protects you from most surprises. Then keep adding to it each month until you reach 3 to 6 months."
    }
  ],

  sources: [
    { title: "MoneySense: Basic Financial Planning Guide (emergency funds)", url: "https://www.moneysense.gov.sg/files/Basic%20Financial%20Planning%20Guide/english__working_adult__starting_a_family_.pdf" },
    { title: "MoneySense: Understanding deposit insurance", url: "https://www.moneysense.gov.sg/understanding-deposit-insurance/" },
    { title: "CPF Board: 5 tips on building an emergency fund", url: "https://cpf.gov.sg/member/infohub/educational-resources/5-tips-on-building-an-emergency-fund-for-rainy-days" }
  ]
});
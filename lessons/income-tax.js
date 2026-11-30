// ===== Level 33 · Singapore money: Income tax basics =====
// Facts checked against IRAS (individual income tax rates from YA 2024; who must file; Tax Season 2026) and the
// National Youth Council's Taxes 101 guide. Examples calculated in code. Not tax advice.

registerLesson({
  id: "income-tax",

  cards: [
    {
      title: "How income tax works here",
      body: `
        <p>Singapore's income tax is collected by <strong>IRAS</strong>, the Inland Revenue Authority of Singapore. Each year you're taxed on the income you earned in the <strong>previous</strong> calendar year. For example, 2025's income is taxed in 2026.</p>
        <p>As you saw in the payslip level, tax usually <strong>isn't</strong> taken from your monthly salary. You pay it yourself after IRAS sends your tax bill, so set money aside.</p>`
    },
    {
      title: "Income → reliefs → chargeable income",
      body: `
        <ul>
          <li>Start with your yearly income (salary, bonuses, etc.)</li>
          <li>Subtract <strong>reliefs</strong>, like relief for your CPF contributions. These reduce the income you're taxed on.</li>
          <li>What's left is your <strong>chargeable income</strong>, which is what the tax rates apply to</li>
        </ul>
        <p>Total personal reliefs are capped at <strong>$80,000</strong> a year.</p>`
    },
    {
      title: "Progressive rates: the first $20,000 is tax-free",
      body: `
        <p>For tax residents, each "slice" of chargeable income is taxed at its own rate:</p>
        <ul>
          <li>First $20,000: <strong>0%</strong></li>
          <li>Next $10,000: <strong>2%</strong></li>
          <li>Next $10,000: <strong>3.5%</strong></li>
          <li>Next $40,000: <strong>7%</strong></li>
          <li>Next $40,000: <strong>11.5%</strong>, and rates keep rising, up to 24% above $1 million</li>
        </ul>
        <p>A raise never makes you take home less: only the extra slice is taxed at the higher rate.</p>`
    },
    {
      title: "Working it out",
      body: `
        <p>Chargeable income of <strong>$45,000</strong>:</p>
        <ul>
          <li>First $20,000 × 0% = $0</li>
          <li>Next $10,000 × 2% = $200</li>
          <li>Next $10,000 × 3.5% = $350</li>
          <li>Last $5,000 × 7% = $350</li>
          <li>Total tax: <strong>$900</strong>, which is only <strong>2%</strong> of $45,000</li>
        </ul>
        <p>Your <strong>top rate</strong> here is 7%, but your <strong>average rate</strong> is much lower.</p>`
    },
    {
      title: "Filing: don't miss the deadline",
      body: `
        <ul>
          <li>You generally need to file if your total income last year was <strong>more than $22,000</strong>, or if IRAS tells you to</li>
          <li>Filing season runs from <strong>1 March to 18 April</strong>, on myTax Portal with your Singpass</li>
          <li>Many employees are on the <strong>No-Filing Service</strong>: your employer sends your income to IRAS, but you should still check the details are correct</li>
          <li>Your tax bill (Notice of Assessment) usually arrives from <strong>end April</strong></li>
        </ul>`
    }
  ],

  quiz: [
    {
      q: "In Singapore, the income you earned in 2025 is taxed in…",
      options: ["2025", "2026", "2030", "It's never taxed"],
      answer: 1,
      explain: "Singapore taxes the previous calendar year's income, so 2025's income is assessed in 2026."
    },
    {
      q: "Your chargeable income is $18,000 and you're a tax resident. How much income tax do you pay?",
      options: ["$0", "$360", "$1,800", "$900"],
      answer: 0,
      explain: "The first $20,000 of chargeable income is taxed at 0%, so you pay nothing."
    },
    {
      q: "Your chargeable income is $35,000. How much tax do you pay?",
      options: ["$175", "$375", "$700", "$1,225"],
      answer: 1,
      explain: "$0 on the first $20,000 + $200 on the next $10,000 + 3.5% × $5,000 ($175) = $375."
    },
    {
      q: "You get a raise that moves part of your income into a higher tax band. What happens?",
      options: [
        "All your income is now taxed at the higher rate",
        "Only the extra slice above the band is taxed at the higher rate",
        "You take home less money than before",
        "You stop paying tax"
      ],
      answer: 1,
      explain: "Singapore's rates are progressive: each slice is taxed at its own rate, so a raise always leaves you better off."
    },
    {
      q: "When is the e-filing deadline for your income tax return each year?",
      options: ["31 December", "1 March", "18 April", "30 June"],
      answer: 2,
      explain: "Filing runs from 1 March to 18 April on myTax Portal."
    }
  ],

  sources: [
    { title: "IRAS: Individual income tax rates", url: "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/new-to-tax/individual-income-tax-rates" },
    { title: "IRAS: Individuals required to file tax", url: "https://iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/new-to-tax/your-tax-obligations/individuals-required-to-file-tax" },
    { title: "IRAS: Tax season 2026, all you need to know", url: "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/understanding-my-income-tax-filing/tax-season-2026---all-you-need-to-know" },
    { title: "National Youth Council: Taxes 101, your first-timer guide", url: "https://discover.nyc.gov.sg/finlit/Life-Hacks/Taxes/Taxes-101-Your-first-timer-guide" }
  ]
});
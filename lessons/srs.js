// ===== Level 31 · Singapore money: The Supplementary Retirement Scheme (SRS) =====
// Facts checked against IRAS (SRS; SRS contributions; tax on SRS withdrawals: statutory retirement age 64 from
// 1 Jul 2026) and MOF (Supplementary Retirement Scheme). Not tax advice.

registerLesson({
  id: "srs",

  cards: [
    {
      title: "Extra retirement savings, with a tax bonus",
      body: `
        <p>The <strong>Supplementary Retirement Scheme (SRS)</strong> is a <strong>voluntary</strong> scheme to help you save for retirement on top of CPF.</p>
        <p>You open an SRS account with one of three banks (DBS/POSB, OCBC or UOB) and choose how much to put in each year, if anything.</p>`
    },
    {
      title: "The perk: lower income tax",
      body: `
        <p>Every dollar you put into SRS is taken off your taxable income, up to a yearly limit:</p>
        <ul>
          <li><strong>$15,300</strong> a year for Singapore citizens and PRs</li>
          <li><strong>$35,700</strong> a year for foreigners</li>
        </ul>
        <p>Example: if your top income tax rate is 11.5% and you put in $10,000, you'd pay about <strong>$1,150</strong> less tax that year.</p>
        <p>It's subject to the overall $80,000 cap on personal income tax reliefs.</p>`
    },
    {
      title: "Invest it, don't just park it",
      body: `
        <p>Money sitting in an SRS account earns very little interest. Many people invest their SRS money in things like Singapore Savings Bonds, T-bills, shares, ETFs or funds.</p>
        <p>Investment returns inside SRS aren't taxed until you withdraw.</p>`
    },
    {
      title: "The trade-off: it's for retirement",
      body: `
        <ul>
          <li><strong>Withdraw at or after your retirement age</strong> (the statutory retirement age when you first contributed, which is <strong>64</strong> from 1 July 2026): only <strong>50%</strong> of each withdrawal is taxable, and you can spread withdrawals over 10 years</li>
          <li><strong>Withdraw early:</strong> <strong>100%</strong> is taxable, <strong>plus a 5% penalty</strong></li>
        </ul>
        <p>So only put in money you're sure you won't need until retirement.</p>`
    },
    {
      title: "Is SRS for you?",
      body: `
        <p>SRS helps most when you pay a fair amount of income tax. If you earn little or no taxable income, the tax saving is small, and locking money away may not be worth it.</p>
        <p>Before using SRS, sort out your emergency fund, insurance and everyday investing first. Then SRS can be a useful extra layer.</p>`
    }
  ],

  quiz: [
    {
      q: "What's the yearly SRS contribution limit for a Singapore citizen?",
      options: ["$5,000", "$15,300", "$35,700", "$80,000"],
      answer: 1,
      explain: "Citizens and PRs can contribute up to $15,300 a year. Foreigners can contribute up to $35,700."
    },
    {
      q: "What's the main benefit of putting money into SRS?",
      options: [
        "A guaranteed 10% return",
        "It reduces your taxable income, so you pay less tax now",
        "You can withdraw it any time with no cost",
        "It replaces CPF"
      ],
      answer: 1,
      explain: "Each dollar contributed (up to the cap) reduces your taxable income, which lowers your tax bill."
    },
    {
      q: "You withdraw from SRS at 40, long before your retirement age. What happens?",
      options: [
        "Nothing, it's your money",
        "100% of the withdrawal is taxable, plus a 5% penalty",
        "Only 50% is taxable",
        "It's banned"
      ],
      answer: 1,
      explain: "Early withdrawals are fully taxable and attract a 5% penalty, which is why SRS money should be retirement money."
    },
    {
      q: "How much of an SRS withdrawal is taxable if you withdraw at or after your retirement age?",
      options: ["0%", "50%", "100%", "105%"],
      answer: 1,
      explain: "Penalty-free withdrawals at or after your prescribed retirement age get a 50% tax concession."
    },
    {
      q: "Who usually benefits MOST from SRS?",
      options: [
        "Someone who pays little or no income tax",
        "Someone who pays a fair amount of income tax and won't need the money until retirement",
        "Someone who needs the money next year",
        "Someone without an emergency fund"
      ],
      answer: 1,
      explain: "The tax saving is bigger for higher taxpayers, and the money is meant to stay invested until retirement."
    }
  ],

  sources: [
    { title: "IRAS: Supplementary Retirement Scheme (SRS)", url: "https://www.iras.gov.sg/IRASHome/Schemes/Individuals/Supplementary-Retirement-Scheme--SRS-/" },
    { title: "IRAS: Tax on SRS withdrawals", url: "https://www.iras.gov.sg/taxes/individual-income-tax/employees/deductions-for-individuals/special-tax-schemes/tax-on-srs-withdrawal" },
    { title: "MOF: Supplementary Retirement Scheme", url: "https://www.mof.gov.sg/news-resources/supplementary-retirement-scheme/" },
    { title: "DBS: Retire smart with SRS (contribution caps)", url: "https://www.dbs.com.sg/personal/articles/nav/retirement/retire-smart-with-srs" }
  ]
});
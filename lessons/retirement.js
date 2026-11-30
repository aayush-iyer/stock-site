// ===== Level 37 · Life goals: Planning for retirement =====
// Facts checked against CPF Board (CPF LIFE payout age, deferral up to 7% a year), MOM (retirement and
// re-employment ages from 1 July 2026) and SingStat (life expectancy 2025). Examples calculated in code.

registerLesson({
  id: "retirement",

  cards: [
    {
      title: "Retirement could last 20+ years",
      body: `
        <p>Singapore residents born in 2025 can expect to live about <strong>83.9 years</strong> on average, and someone who reaches 65 has around <strong>21 more years</strong> ahead.</p>
        <p>That's two decades of bills with no salary. Retirement is the biggest money goal most people will ever have, which is why it pays to think about it early.</p>`
    },
    {
      title: "Three layers of retirement income",
      body: `
        <ul>
          <li><strong>CPF LIFE:</strong> your base. A monthly payout for life, from your Retirement Account.</li>
          <li><strong>Your own savings and investments:</strong> SRS, ETFs, bonds and cash on top of CPF.</li>
          <li><strong>Working longer, if you want to:</strong> from 1 July 2026, the retirement age is <strong>64</strong> and employers must offer re-employment up to <strong>69</strong>. These are set to rise to 65 and 70 by 2030.</li>
        </ul>`
    },
    {
      title: "CPF LIFE: waiting pays",
      body: `
        <p>You can start CPF LIFE payouts any time between <strong>65 and 70</strong>. For each year you wait, your monthly payout rises by <strong>up to 7%</strong>, up to about 35% at 70.</p>
        <p>CPF's example: a man with $220,400 in his Retirement Account at 55 on the Standard Plan gets about <strong>$1,780</strong> a month from 65, or <strong>$2,380</strong> if he starts at 70.</p>
        <p>Waiting makes most sense if you're still working or have other income.</p>`
    },
    {
      title: "Starting early beats starting big",
      body: `
        <p>Say you invest <strong>$200 a month</strong> and earn 4% a year until 65:</p>
        <ul>
          <li>Start at <strong>25</strong>: put in $96,000, end with about <strong>$236,400</strong></li>
          <li>Start at <strong>35</strong>: put in $72,000, end with about <strong>$138,800</strong></li>
        </ul>
        <p>Ten extra years gives you about $97,600 more, from only $24,000 more saved. These are example returns, not guaranteed.</p>`
    },
    {
      title: "Don't forget inflation",
      body: `
        <p>Prices rise over time. At <strong>2% inflation</strong> a year, spending that costs <strong>$2,000</strong> a month today would cost about <strong>$4,400</strong> a month in 40 years.</p>
        <p>That's why money for retirement usually needs to be <strong>invested to grow</strong>, not just left in a savings account. CPF LIFE's Escalating Plan, which raises payouts 2% a year, also helps.</p>`
    }
  ],

  quiz: [
    {
      q: "How much does your CPF LIFE monthly payout rise for each year you defer starting it (up to age 70)?",
      options: ["Up to 1%", "Up to 3%", "Up to 7%", "Up to 15%"],
      answer: 2,
      explain: "Each year of deferral raises your monthly payout by up to 7%, or up to about 35% if you start at 70."
    },
    {
      q: "From 1 July 2026, what's the minimum retirement age in Singapore?",
      options: ["60", "62", "64", "67"],
      answer: 2,
      explain: "The retirement age rose to 64 and the re-employment age to 69 on 1 July 2026, on track to 65 and 70 by 2030."
    },
    {
      q: "Someone who reaches 65 in Singapore can expect to live about how many more years, on average?",
      options: ["5 years", "10 years", "21 years", "40 years"],
      answer: 2,
      explain: "Life expectancy at 65 is around 21 years, so retirement savings may need to last two decades or more."
    },
    {
      q: "Investing $200 a month at 4% until 65: what's the main reason starting at 25 ends far higher than starting at 35?",
      options: [
        "You get a higher interest rate when young",
        "Your money has 10 more years to compound",
        "CPF adds a bonus for starting early",
        "There's no real difference"
      ],
      answer: 1,
      explain: "The extra 10 years let your returns earn returns. About $236,400 vs $138,800 in this example."
    },
    {
      q: "Why is it risky to keep all your retirement money in a basic savings account for decades?",
      options: [
        "Banks will close it after 10 years",
        "Inflation can shrink what the money buys",
        "Savings accounts are illegal for retirement",
        "You'll pay income tax on the balance"
      ],
      answer: 1,
      explain: "If interest is below inflation, your money buys less over time. Long-term money usually needs to be invested."
    }
  ],

  sources: [
    { title: "CPF Board: Should you defer your CPF LIFE payouts?", url: "https://www.cpf.gov.sg/member/infohub/educational-resources/should-you-defer-your-cpf-life-payouts" },
    { title: "CPF Board: When can I start receiving my CPF LIFE payouts?", url: "https://www.cpf.gov.sg/service/article/when-can-i-start-receiving-my-cpf-life-payouts" },
    { title: "SingStat: Complete Life Tables 2024-2025", url: "https://www.singstat.gov.sg/news/complete-life-tables-for-singapore-resident-population-2024-2025" },
    { title: "MOH: Population and vital statistics (life expectancy at 65)", url: "https://www.moh.gov.sg/others/resources-and-statistics/population-and-vital-statistics/" }
  ]
});
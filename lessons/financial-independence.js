// ===== Level 38 · Life goals: Financial independence =====
// Facts checked against MoneySense (planning for retirement, retirement needs), CPF Board (CPF LIFE payouts) and
// DBS (what it takes to retire early). Examples calculated in code (5% real return, 4% withdrawal, starting from $0).

registerLesson({
  id: "financial-independence",

  cards: [
    {
      title: "What financial independence means",
      body: `
        <p><strong>Financial independence (FI)</strong> means your investments and other passive income can pay for your living costs, so working becomes a <strong>choice</strong>, not a must.</p>
        <p>It isn't about being rich or quitting work at 35. For most people, it's about freedom: to change careers, work part-time, or retire on their own terms.</p>`
    },
    {
      title: "Your FI number: the 25× rule of thumb",
      body: `
        <p>A popular rule of thumb: you may be FI when your investments reach about <strong>25 times your yearly spending</strong>. That's the same as spending about <strong>4%</strong> of your portfolio a year.</p>
        <ul>
          <li>Spend <strong>$2,500 a month</strong> ($30,000 a year) → FI number about <strong>$750,000</strong></li>
          <li>CPF LIFE payouts lower the amount your own investments need to cover</li>
        </ul>
        <p>It's a rough guide from US research, not a guarantee. Markets, inflation and how long you live can all change the picture.</p>`
    },
    {
      title: "Savings rate is the big lever",
      body: `
        <p>Your <strong>savings rate</strong> is the share of your take-home pay you save and invest. It matters more than income, because a higher rate means you save more <strong>and</strong> need less.</p>
        <p>Starting from $0, with example returns of 5% a year above inflation:</p>
        <ul>
          <li>Save <strong>10%</strong> → about <strong>51 years</strong> to FI</li>
          <li>Save <strong>25%</strong> → about <strong>32 years</strong></li>
          <li>Save <strong>50%</strong> → about <strong>17 years</strong></li>
        </ul>`
    },
    {
      title: "The path is boring, on purpose",
      body: `
        <ul>
          <li><strong>Spend less than you earn</strong>, and avoid lifestyle creep when your pay rises</li>
          <li><strong>Keep an emergency fund</strong> and the right insurance, so a setback doesn't wipe you out</li>
          <li><strong>Invest regularly</strong> in low-cost, diversified funds and stay invested for decades</li>
          <li><strong>Grow your income</strong> through skills and career moves</li>
        </ul>
        <p>Anyone promising FI in a year through "guaranteed" trading or crypto schemes is selling a gamble or a scam.</p>`
    },
    {
      title: "Balance today and tomorrow",
      body: `
        <p>Extreme saving can make life miserable now. The aim is a plan you can <strong>stick with</strong>: enough for the things you value today, while steadily buying your future freedom.</p>
        <p>Every level you've finished here, from budgeting to diversification, is a building block. You've got the toolkit, now practise it in the <strong>practice account</strong>.</p>`
    }
  ],

  quiz: [
    {
      q: "Using the 25× rule of thumb, what's the FI number for someone who spends $2,000 a month?",
      options: ["$24,000", "$300,000", "$600,000", "$1,000,000"],
      answer: 2,
      explain: "$2,000 × 12 = $24,000 a year. $24,000 × 25 = $600,000."
    },
    {
      q: "What does financial independence mean?",
      options: [
        "Having a high salary",
        "Your passive income can cover your living costs, so work is optional",
        "Never spending money on fun",
        "Owning a car and a condo"
      ],
      answer: 1,
      explain: "FI is when your investments and other passive income pay for your life, whether or not you keep working."
    },
    {
      q: "Why does a higher savings rate get you to FI faster?",
      options: [
        "It earns a higher interest rate",
        "You invest more AND get used to needing less",
        "The government gives you a bonus",
        "It doesn't make a difference"
      ],
      answer: 1,
      explain: "Saving more grows your investments faster, and spending less lowers the target you need to reach."
    },
    {
      q: "Someone online promises you'll reach FI in 12 months with their 'guaranteed' trading system. What's this most likely to be?",
      options: [
        "A great shortcut",
        "A gamble or a scam",
        "Government-approved advice",
        "Normal investing"
      ],
      answer: 1,
      explain: "Real investing has no guarantees and takes years. 'Guaranteed' fast riches is a classic scam red flag."
    },
    {
      q: "The 25× rule is best described as:",
      options: [
        "A law set by MAS",
        "A guaranteed amount that can never run out",
        "A rough rule of thumb, not a guarantee",
        "Only for people over 65"
      ],
      answer: 2,
      explain: "It's a rough guide from US research. Returns, inflation and lifespan can all change how much you need."
    }
  ],

  mission: {
    text: "Work out your own rough FI number: your monthly spending × 12 × 25. Then use the compound growth calculator to see how long regular investing might take to get there, and how much a higher or lower return changes it.",
    link: "calculators.html",
    label: "Open the calculators"
  },

  sources: [
    { title: "MoneySense: Planning for retirement", url: "https://www.moneysense.gov.sg/legacy-planning/planning-for-retirement/" },
    { title: "MoneySense: Determine your retirement needs", url: "https://moneysense.gov.sg/legacy-planning/retirement-needs" },
    { title: "DBS: What does it take to retire early?", url: "https://www.dbs.com.sg/personal/articles/nav/retirement/what-does-it-take-to-retire-early" },
    { title: "CPF Board: How much CPF payouts can I get every month?", url: "https://www.cpf.gov.sg/service/article/how-much-cpf-payouts-can-i-get-every-month" }
  ]
});
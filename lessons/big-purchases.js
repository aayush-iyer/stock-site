// ===== Level 36 · Life goals: Planning big purchases =====
// Facts checked against MAS (motor vehicle loan rules) and MOT (Oct 2025). Examples calculated in code.

registerLesson({
  id: "big-purchases",

  cards: [
    {
      title: "Big buys need a plan, not a swipe",
      body: `
        <p>A new laptop, a holiday, a wedding, a car. Big purchases can blow up a budget if they're done on impulse or on credit.</p>
        <p>The healthier approach: decide early, <strong>save up first</strong>, and pay with money you already have.</p>`
    },
    {
      title: "Sinking funds: save a little, buy a lot",
      body: `
        <p>A <strong>sinking fund</strong> is a separate savings pot for one planned expense. Divide the cost by the months you have:</p>
        <ul>
          <li>$3,000 holiday in 12 months → <strong>$250 a month</strong></li>
          <li>$1,800 laptop in 9 months → <strong>$200 a month</strong></li>
        </ul>
        <p>When the time comes, you pay in full: no interest, no stress, and your emergency fund stays untouched.</p>`
    },
    {
      title: "Think in total cost",
      body: `
        <ul>
          <li><strong>The price is just the start.</strong> A car also means insurance, road tax, petrol, parking and ERP, every month.</li>
          <li><strong>Financing adds cost.</strong> A loan or instalment plan means paying interest and fees on top.</li>
          <li><strong>Cost per use helps.</strong> A $200 pair of shoes worn 200 times costs $1 a wear. A $60 pair worn 3 times costs $20 a wear.</li>
        </ul>`
    },
    {
      title: "Cars in Singapore: the rules",
      body: `
        <p>MAS limits how much you can borrow for a car:</p>
        <ul>
          <li>Open market value (OMV) of <strong>$20,000 or less</strong>: borrow up to <strong>70%</strong> of the price</li>
          <li>OMV <strong>above $20,000</strong>: borrow up to <strong>60%</strong></li>
          <li>Maximum loan length: <strong>7 years</strong></li>
        </ul>
        <p>So on a $150,000 car with an OMV above $20,000, you'd need at least <strong>$60,000</strong> upfront. The price here includes taxes and the COE.</p>`
    },
    {
      title: "Before you buy: a quick checklist",
      body: `
        <ul>
          <li><strong>Wait 30 days</strong> for non-essential big buys. If you still want it, plan for it.</li>
          <li>Is your emergency fund still intact after buying?</li>
          <li>Are you saving for retirement and other goals at the same time?</li>
          <li>Have you compared prices, and checked for cheaper options like second-hand or a lower spec?</li>
        </ul>`
    }
  ],

  quiz: [
    {
      q: "You want a $2,400 holiday in 8 months. How much should you put in your sinking fund each month?",
      options: ["$200", "$300", "$400", "$2,400"],
      answer: 1,
      explain: "$2,400 ÷ 8 months = $300 a month."
    },
    {
      q: "What's the main advantage of saving up for a big purchase instead of using an instalment plan or loan?",
      options: [
        "You pay no interest and don't take on debt",
        "It's always faster",
        "You get a bigger credit limit",
        "There's no advantage"
      ],
      answer: 0,
      explain: "Paying with money you already have avoids interest and keeps your future income free."
    },
    {
      q: "A car's OMV is above $20,000. What's the most you can borrow under MAS rules?",
      options: ["50% of the price", "60% of the price", "70% of the price", "100% of the price"],
      answer: 1,
      explain: "For cars with OMV above $20,000, the maximum loan is 60% of the purchase price, over at most 7 years."
    },
    {
      q: "A $120 jacket you'd wear 60 times, or a $40 jacket you'd wear 4 times. Which is cheaper per wear?",
      options: ["The $40 jacket", "The $120 jacket", "They're the same", "Can't tell"],
      answer: 1,
      explain: "$120 ÷ 60 = $2 a wear. $40 ÷ 4 = $10 a wear."
    },
    {
      q: "Buying a big item would use up your entire emergency fund. What's the wiser move?",
      options: [
        "Buy it now, emergencies are rare",
        "Wait and save for it separately, keeping your emergency fund intact",
        "Put it on a credit card instead",
        "Borrow from a moneylender"
      ],
      answer: 1,
      explain: "Your emergency fund is for real emergencies. Save separately for planned purchases."
    }
  ],

  sources: [
    { title: "MAS: Rules for motor vehicle loans", url: "https://www.mas.gov.sg/regulation/explainers/motor-vehicle-loans" },
    { title: "MOT: Enforcement of vehicle loan rules (Oct 2025)", url: "https://www.mot.gov.sg/news-resources/newsroom/stricter-enforcement-of-vehicle-loan-regulations-to-prevent-100--financing-packages/" }
  ]
});
// ===== Level 23 · Building a portfolio: Asset allocation =====
// Facts checked against MAS MoneySense (Managing investment risk: asset allocation, rebalancing, risk profile).
// Rebalancing example calculated in code.

registerLesson({
  id: "asset-allocation",

  cards: [
    {
      title: "Your mix matters most",
      body: `
        <p><strong>Asset allocation</strong> is how you split your money between different types of investments, mainly:</p>
        <ul>
          <li><strong>Shares:</strong> highest growth potential, biggest ups and downs</li>
          <li><strong>Bonds:</strong> steadier, usually lower growth</li>
          <li><strong>Cash:</strong> safest and easiest to access, lowest growth</li>
        </ul>
        <p>Your overall mix often affects your results and your stress levels more than any single stock you pick.</p>`
    },
    {
      title: "What decides your mix",
      body: `
        <p>MoneySense suggests dividing your money based on:</p>
        <ul>
          <li><strong>Your goals:</strong> what is the money for?</li>
          <li><strong>Your time horizon:</strong> when will you need it?</li>
          <li><strong>Your risk profile:</strong> how much loss could you handle without harming your finances?</li>
        </ul>
        <p>Money for a goal 30 years away can hold more shares. Money for a goal 3 years away should hold much less.</p>`
    },
    {
      title: "Two example mixes",
      body: `
        <ul>
          <li><strong>Growth-focused, e.g. 80% shares / 20% bonds:</strong> bigger long-term growth potential, but could fall a lot in a bad year. Suits long horizons and strong nerves.</li>
          <li><strong>Balanced, e.g. 50% shares / 50% bonds:</strong> a smoother ride, with less growth expected.</li>
        </ul>
        <p>There's no single "right" mix. The best one is the one you can <strong>stick with</strong> when markets get scary.</p>`
    },
    {
      title: "Rebalancing: back to your plan",
      body: `
        <p>Over time your mix drifts. Say you start with $10,000 at <strong>60% shares / 40% bonds</strong>, and shares rise 30% while bonds stay flat:</p>
        <ul>
          <li>Shares: $6,000 → $7,800</li>
          <li>Bonds: $4,000</li>
          <li>Now you're about <strong>66% shares</strong>, so riskier than you planned</li>
        </ul>
        <p><strong>Rebalancing</strong> means moving about $720 from shares to bonds, or adding new money to bonds, to get back to 60/40. Many people do this once a year.</p>`
    },
    {
      title: "Your mix changes with your life",
      body: `
        <p>Most people hold more shares when they're young and have decades ahead, then shift towards bonds and cash as big goals or retirement get closer.</p>
        <p>Review your risk profile when your life changes, such as a new job, marriage, a home or kids, and adjust your mix if your goals have changed. Don't change it just because the market had a good or bad month.</p>`
    }
  ],

  quiz: [
    {
      q: "What is asset allocation?",
      options: [
        "Picking the single best stock",
        "How you split your money between shares, bonds and cash",
        "A type of bank account",
        "Your monthly budget"
      ],
      answer: 1,
      explain: "Asset allocation is your overall mix of investment types, and it drives much of your risk and return."
    },
    {
      q: "Which goal should probably have the FEWEST shares?",
      options: [
        "Retirement in 35 years",
        "A home deposit needed in 2 years",
        "Long-term wealth building",
        "Investing for your kids' university in 18 years"
      ],
      answer: 1,
      explain: "Short time horizon means little time to recover from a fall, so keep more in bonds and cash."
    },
    {
      q: "You planned 60% shares / 40% bonds, but after a great year for shares you're at 70/30. What does rebalancing mean?",
      options: [
        "Sell everything",
        "Move some money from shares to bonds to get back to 60/40",
        "Buy more shares because they're winning",
        "Do nothing ever again"
      ],
      answer: 1,
      explain: "Rebalancing brings your risk back to what you planned, by trimming what grew and topping up what lagged."
    },
    {
      q: "Which mix usually has the biggest ups and downs?",
      options: ["100% cash", "30% shares / 70% bonds", "50% shares / 50% bonds", "90% shares / 10% bonds"],
      answer: 3,
      explain: "More shares means more growth potential, but also bigger swings."
    },
    {
      q: "When is a good reason to change your long-term asset mix?",
      options: [
        "The market fell last week",
        "A friend got rich on one stock",
        "Your goals or life situation have changed",
        "You read a scary headline"
      ],
      answer: 2,
      explain: "Change your mix when your goals, time horizon or circumstances change, not because of short-term market moves."
    }
  ],

  sources: [
    { title: "MoneySense: Managing investment risk (asset allocation)", url: "https://www.moneysense.gov.sg/investments/investment-risk/" }
  ]
});
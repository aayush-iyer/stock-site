// ===== Level 20 · Building a portfolio: Diversification =====
// Facts checked against MAS MoneySense (Managing investment risk) and CPF Board (How does diversification help?).

registerLesson({
  id: "diversification",

  cards: [
    {
      title: "Don't put all your eggs in one basket",
      body: `
        <p><strong>Diversification</strong> means spreading your money across different investments, so one bad result can't wipe you out.</p>
        <p>MoneySense gives a simple example: put everything in one company and it goes bankrupt, you lose it all. Spread it over <strong>five</strong> companies, and one failing costs you only <strong>20%</strong>.</p>`
    },
    {
      title: "Ways to spread your money",
      body: `
        <ul>
          <li><strong>Many companies:</strong> not just one or two favourites</li>
          <li><strong>Different industries:</strong> tech, healthcare, banks, consumer goods. They react differently to the same news.</li>
          <li><strong>Different countries:</strong> not only the US, or only Singapore</li>
          <li><strong>Different asset classes:</strong> shares, bonds and cash behave differently</li>
        </ul>
        <p>An index fund does a lot of this for you in one purchase.</p>`
    },
    {
      title: "Why it works",
      body: `
        <p>Different investments don't all rise and fall at the same time. When one has a bad year, another may do fine, which <strong>smooths out</strong> the ups and downs of your total portfolio.</p>
        <p>Owning 10 tech companies isn't much diversification. If the whole tech industry falls, they'll likely all fall together. Look for investments that don't move in sync.</p>`
    },
    {
      title: "What it can't do",
      body: `
        <p>Diversification reduces the risk of <strong>one</strong> company or industry hurting you. It can't stop the <strong>whole market</strong> from falling in a crash. In a crash, most shares drop together.</p>
        <p>That's why your emergency fund stays in cash, and why you only invest money you can leave alone for years.</p>`
    },
    {
      title: "Watch for drift",
      body: `
        <p>Even a balanced portfolio can become lopsided. If one holding grows much faster than the rest, it can end up being most of your money, and most of your risk.</p>
        <p>Every so often, check whether any single investment has grown too large, and consider <strong>rebalancing</strong> back towards your plan. You'll learn more in the asset allocation level.</p>`
    }
  ],

  quiz: [
    {
      q: "You split $10,000 equally across 10 companies. One goes bankrupt. How much do you lose from that company?",
      options: ["$10,000", "$5,000", "$1,000", "Nothing"],
      answer: 2,
      explain: "Each company holds $1,000, so one failure costs $1,000, or 10% of the total, instead of everything."
    },
    {
      q: "Which portfolio is MOST diversified?",
      options: [
        "5 US tech companies",
        "1 Singapore bank",
        "A mix of shares from different industries and countries, plus some bonds",
        "All your money in one cryptocurrency"
      ],
      answer: 2,
      explain: "Spreading across industries, countries and asset classes means fewer of your investments are hit by the same event."
    },
    {
      q: "What can diversification NOT protect you from?",
      options: [
        "One company going bankrupt",
        "One industry having a bad year",
        "The whole stock market falling in a crash",
        "One country's market underperforming"
      ],
      answer: 2,
      explain: "When the whole market falls, most shares fall together. Diversification softens company and industry risks, not market-wide crashes."
    },
    {
      q: "Why is owning 10 tech companies not very diversified?",
      options: [
        "10 is too many companies",
        "They tend to be hit by the same industry news and can fall together",
        "Tech companies don't have shares",
        "It's illegal to own more than 5"
      ],
      answer: 1,
      explain: "Companies in the same industry often move together. Real diversification needs investments that don't move in sync."
    },
    {
      q: "One stock grows to 70% of your portfolio. What's the risk?",
      options: [
        "No risk, it's clearly a winner",
        "Your portfolio now depends heavily on one company, so a fall would hurt a lot",
        "Your other stocks will grow faster",
        "Your broker will sell it automatically"
      ],
      answer: 1,
      explain: "Concentration means one company's bad news becomes your bad news. Consider rebalancing back towards your plan."
    }
  ],

  mission: {
    text: "In your practice portfolio, try holding at least 3 companies from different industries (e.g. tech, healthcare and a bank) instead of just one.",
    link: "markets.html",
    label: "Go to Markets"
  },

  sources: [
    { title: "MoneySense: Managing investment risk", url: "https://www.moneysense.gov.sg/investments/investment-risk/" },
    { title: "CPF Board: How does diversification help to limit my risk in investing?", url: "https://www.cpf.gov.sg/service/article/how-does-diversification-help-to-limit-my-risk-in-investing" }
  ]
});
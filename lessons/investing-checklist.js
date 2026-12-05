// ===== Choosing investments, level 8: Your investing checklist =====
// Brings the world together. Facts checked 6 Dec 2026 against MAS MoneySense (Putting together an investment
// portfolio; What to ask when buying an investment product — emergency fund of 3–6 months' expenses, never invest
// in what you don't understand, check MAS registers; Behavioural science and investing — regular reviews) and the
// MoneySense ETF guide. Teaches a process, not what to buy.

registerLesson({
  id: "investing-checklist",

  cards: [
    {
      title: "Step 1: Are you ready to invest?",
      body: `
        <p>Before choosing anything, check your own situation:</p>
        <ul>
          <li><strong>Emergency fund first:</strong> MoneySense suggests setting aside at least 3–6 months of expenses.</li>
          <li><strong>Time:</strong> money you'll need in the next two to three years belongs in lower-risk options that are easy to cash out, like Singapore Savings Bonds.</li>
          <li><strong>Goals:</strong> what is the money for, how much, and by when?</li>
          <li><strong>Risk:</strong> if your investments fell 20–30%, would you panic and sell? Be honest. It's easy to feel brave when markets are rising.</li>
        </ul>`
    },
    {
      title: "Step 2: Pick stocks, or own the market?",
      body: `
        <p>There are two broad ways to invest in shares:</p>
        <ul>
          <li><strong>Picking companies:</strong> you research each one yourself. It takes time, and you need several companies in different industries to be diversified.</li>
          <li><strong>Index funds:</strong> one fund holds a whole market and aims to match it, minus a small fee.</li>
        </ul>
        <p>Many people combine the two. There's no single right answer, but be honest about how much time and research you'll really put in. Whichever you choose, the checks in this world still apply, including reading a fund's factsheet.</p>`
    },
    {
      title: "Step 3: Check the company",
      body: `
        <p>The questions from this world's first three levels:</p>
        <ol>
          <li>What does it sell, who pays, and what's its edge?</li>
          <li>Are revenue and margins growing over several years?</li>
          <li>Does the business bring in cash from operations?</li>
          <li>How much does it owe, compared with similar companies?</li>
          <li>Is the price high or low compared with its profits, similar companies and its own past? If it looks cheap, why?</li>
          <li>What's your reason to invest, written down, and what would prove it wrong?</li>
        </ol>`
    },
    {
      title: "Step 4: Before you press buy",
      body: `
        <ul>
          <li><strong>Do I understand it?</strong> MoneySense's rule: never invest in something you don't fully understand.</li>
          <li><strong>Any red flags?</strong> Hype, pressure, "guaranteed" returns, or warning signs in the numbers.</li>
          <li><strong>Is the firm regulated?</strong> Check the MAS Financial Institutions Directory.</li>
          <li><strong>What will it cost?</strong> Fees as a share of the trade, the spread, and currency conversion.</li>
          <li><strong>Which order?</strong> A limit order lets you control the price.</li>
          <li><strong>How big?</strong> Keep any one holding small enough that losing it wouldn't wreck your plans.</li>
        </ul>`
    },
    {
      title: "Step 5: After you buy",
      body: `
        <ul>
          <li><strong>Review on a schedule</strong>, such as every three or six months, not every hour.</li>
          <li><strong>Follow your IF–THEN rules</strong> when prices move or news breaks.</li>
          <li><strong>Sell for a reason:</strong> when your reason to invest no longer holds, not just because the price moved.</li>
          <li><strong>Keep investing regularly</strong> and stay diversified.</li>
        </ul>
        <p>Run through this checklist with pretend money here first. When it's real money, the habits will already be yours.</p>`
    }
  ],

  quiz: [
    {
      q: "Mei has S$3,000 saved and no emergency fund. What should she do first?",
      options: [
        "Put it all into one exciting stock",
        "Build an emergency fund of a few months' expenses before investing",
        "Borrow money to invest more",
        "Wait for a friend's tip"
      ],
      answer: 1,
      explain: "An emergency fund means a surprise bill won't force you to sell investments at a bad time. MoneySense suggests 3–6 months of expenses."
    },
    {
      q: "You'll need your money for university fees in 18 months. Which fits best?",
      options: [
        "A single small company's shares",
        "Lower-risk options that are easy to cash out, like Singapore Savings Bonds",
        "A leveraged product",
        "Whatever is trending online"
      ],
      answer: 1,
      explain: "With a short time frame, there's no time to recover from a market fall. Lower-risk, easy-to-access options fit better."
    },
    {
      q: "Which is a good reason to sell an investment?",
      options: [
        "The price fell a little this week",
        "Your written reason for owning it no longer holds",
        "Someone online said to sell",
        "You want to feel busy"
      ],
      answer: 1,
      explain: "Sell for a reason tied to the investment, like your thesis breaking, not because of short-term moves or noise."
    },
    {
      q: "You can't explain how a product makes money, but a friend says it's great. What does MoneySense advise?",
      options: [
        "Invest a little to find out",
        "Never invest in something you don't fully understand",
        "Invest if your friend has made money",
        "Invest if it's popular"
      ],
      answer: 1,
      explain: "If you can't explain it, you can't judge its risks. Learn more first, or walk away."
    },
    {
      q: "How often does this world suggest reviewing your portfolio?",
      options: [
        "Every hour",
        "Only when there's scary news",
        "On a regular schedule, such as every three or six months",
        "Never"
      ],
      answer: 2,
      explain: "A regular schedule keeps you on track without reacting to every daily move."
    }
  ],

  mission: {
    text: "Pick one company in your practice portfolio (or one you're curious about) and run Step 3: what it sells, one number trend, its P/E against a rival's, and what would prove your reason wrong.",
    link: "portfolio.html",
    label: "Go to your portfolio"
  },

  sources: [
    { title: "MoneySense: Putting together an investment portfolio", url: "https://www.moneysense.gov.sg/investments/investment-portfolio/" },
    { title: "MoneySense: What to ask when buying an investment product", url: "https://www.moneysense.gov.sg/investments/what-to-ask-when-buying-an-investment-product/" },
    { title: "MoneySense: Behavioural science and investing", url: "https://www.moneysense.gov.sg/investments/behavioural-science-and-investing/" },
    { title: "MoneySense: Guide to ETFs, understanding exchange-traded funds", url: "https://www.moneysense.gov.sg/guide-to-etfs-understanding-exchange-traded-funds/" }
  ]
});

// ===== Choosing investments, level 7: Your brain vs the market =====
// Facts checked 6 Dec 2026 against MAS MoneySense (Behavioural science and investing: loss aversion, anchoring,
// confirmation bias, salience, overconfidence, herd behaviour, and practical strategies). FOMO and herd behaviour
// are covered in "Investing, trading or gambling?", so this level focuses on the other traps.
// Example prices are made up; percentages calculated in code.

registerLesson({
  id: "brain-vs-market",

  cards: [
    {
      title: "Smart people, predictable mistakes",
      body: `
        <p>Most of us think we make sensible decisions with money. But studies show that investors, from beginners to professionals, make the same <strong>predictable mental mistakes</strong> again and again. These are called <strong>biases</strong>.</p>
        <p>Knowing about them won't make you immune. It helps you spot them, and set up simple rules that catch mistakes before they cost you.</p>
        <p>You've already met FOMO and following the crowd. Here are four more.</p>`
    },
    {
      title: "Loss aversion: losses hurt twice as much",
      body: `
        <p>Losing S$1,000 tends to feel about <strong>twice as bad</strong> as gaining S$1,000 feels good. MoneySense says this pushes investors to:</p>
        <ul>
          <li>hold on to losing investments too long, hoping to "break even"</li>
          <li>sell winning investments too early, to "lock in" the gain</li>
          <li>avoid investing at all, because the fear of loss feels bigger than the chance of gain</li>
        </ul>
        <p>A better question for anything you own isn't "What did I pay?" but <strong>"Would I buy this today, at today's price?"</strong></p>`
    },
    {
      title: "Anchoring: stuck on what you paid",
      body: `
        <p><strong>Anchoring</strong> means relying too much on the first number you saw, even when it isn't useful. For investors, that number is usually the price they paid.</p>
        <p>Example: you bought a share at S$2.00 and it's now S$1.20, down 40%. You tell yourself, "I'll sell when it's back to S$2." But it would need to rise <strong>66.7%</strong> just to get there, and the market doesn't know or care what you paid.</p>
        <p>What matters is the business today and its prospects, not your purchase price.</p>`
    },
    {
      title: "Hearing what you want to hear",
      body: `
        <ul>
          <li><strong>Confirmation bias:</strong> once you like an investment, you look for news that agrees with you and skip anything that doesn't. Fix: deliberately read the case <em>against</em> it.</li>
          <li><strong>Overconfidence:</strong> when markets rise, it's easy to think it's your skill. When they fall, we blame bad luck. This leads to taking more risk and trading too often.</li>
          <li><strong>Salience bias:</strong> dramatic moves, like a huge jump or crash, grab your attention more than dull but important facts. If a share has caught your eye because of a big move, treat that as a signal to pause and check the business.</li>
        </ul>`
    },
    {
      title: "Guardrails that work",
      body: `
        <p>MoneySense suggests simple habits to keep emotions out of your decisions:</p>
        <ul>
          <li><strong>Write your plan down</strong>, with "IF this happens, THEN I'll do that" rules. Example: "IF a holding falls 20%, THEN I'll reread why I bought it before doing anything."</li>
          <li><strong>Invest a fixed amount regularly</strong>, so you're not trying to time the market.</li>
          <li><strong>Check less often.</strong> Set a review every three or six months.</li>
          <li><strong>Pause before big decisions</strong>, especially ones triggered by news.</li>
          <li><strong>Get a second opinion</strong> on big changes.</li>
        </ul>
        <p>And remember: trading a lot isn't the same as making progress, and a gain isn't real money until you sell.</p>`
    }
  ],

  quiz: [
    {
      q: "You bought a share at S$5 and it's now S$3. What's the most useful question to ask?",
      options: [
        "How can I get back to S$5?",
        "Would I buy this today, at S$3, based on the business?",
        "What did my friends pay?",
        "How quickly can I sell to forget about it?"
      ],
      answer: 1,
      explain: "Your purchase price doesn't affect what happens next. Judge the investment on what you know about it today."
    },
    {
      q: "What does loss aversion often lead investors to do?",
      options: [
        "Sell losing investments too quickly",
        "Hold losers too long hoping to break even, and sell winners too early",
        "Always buy the cheapest shares",
        "Ignore fees"
      ],
      answer: 1,
      explain: "Because losses hurt more than gains feel good, people cling to losers and rush to lock in gains."
    },
    {
      q: "A share you own fell from S$2.00 to S$1.20. How much must it rise to get back to S$2.00?",
      options: [
        "40%",
        "50%",
        "66.7%",
        "80%"
      ],
      answer: 2,
      explain: "From S$1.20, it needs to gain S$0.80, which is 0.80 ÷ 1.20 = 66.7%. Losses are harder to recover than they look."
    },
    {
      q: "You love a company and only read articles saying it will do well. Which bias is this?",
      options: [
        "Confirmation bias",
        "Loss aversion",
        "Diversification",
        "Compounding"
      ],
      answer: 0,
      explain: "Confirmation bias is looking for information that agrees with you. A good fix is to read the case against your investment too."
    },
    {
      q: "Which habit best keeps emotions out of your investing?",
      options: [
        "Checking prices every hour",
        "Trading whenever there's big news",
        "Writing down IF–THEN rules and reviewing your portfolio every few months",
        "Copying what's popular online"
      ],
      answer: 2,
      explain: "A written plan with clear rules and a regular review schedule helps you act on reasons, not feelings."
    }
  ],

  mission: {
    text: "Write one IF–THEN rule for your practice portfolio, such as \"IF a holding falls 20%, THEN I'll reread why I bought it.\" Then try checking your portfolio only once this week.",
    link: "portfolio.html",
    label: "Go to your portfolio"
  },

  sources: [
    { title: "MoneySense: Behavioural science and investing", url: "https://www.moneysense.gov.sg/investments/behavioural-science-and-investing/" }
  ]
});

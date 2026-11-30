// ===== Level 34 · Life goals: Setting money goals =====
// Goal-setting approach in line with the MAS / MoneySense Basic Financial Planning Guide and the National Youth
// Council's budgeting guide. Examples calculated in code.

registerLesson({
  id: "money-goals",

  cards: [
    {
      title: "Money is a tool for your life",
      body: `
        <p>Saving and investing are much easier when you know <strong>what you're doing it for</strong>. A goal turns "I should save more" into "I'm saving $250 a month for a trip next December."</p>
        <p>Start by listing what matters to you: a trip, a course, a car, a home, being debt-free, retiring comfortably.</p>`
    },
    {
      title: "Make goals SMART",
      body: `
        <ul>
          <li><strong>S</strong>pecific: what exactly?</li>
          <li><strong>M</strong>easurable: how much money?</li>
          <li><strong>A</strong>chievable: is it realistic on your income?</li>
          <li><strong>R</strong>elevant: does it actually matter to you?</li>
          <li><strong>T</strong>ime-bound: by when?</li>
        </ul>
        <p>"Save more" isn't SMART. "Save <strong>$6,000</strong> for a laptop and course fees in <strong>18 months</strong>" is. That's about <strong>$334 a month</strong>.</p>`
    },
    {
      title: "Short, medium and long term",
      body: `
        <ul>
          <li><strong>Short term (under ~3 years):</strong> a trip, a new phone, your emergency fund. Keep this money <strong>safe</strong>: savings accounts, T-bills, SSBs.</li>
          <li><strong>Medium term (3–10 years):</strong> a wedding, a home downpayment. Use a mix of safer options and some investments.</li>
          <li><strong>Long term (10+ years):</strong> retirement, financial freedom. This is where investing for growth makes most sense.</li>
        </ul>
        <p>The timeline decides <strong>where</strong> the money should go.</p>`
    },
    {
      title: "Put them in order",
      body: `
        <p>You probably can't fund everything at once. A sensible order for most people:</p>
        <ul>
          <li>1. Cover your basic needs and pay bills on time</li>
          <li>2. Build a starter emergency fund</li>
          <li>3. Pay off high-interest debt, like credit cards</li>
          <li>4. Get basic insurance protection</li>
          <li>5. Then save and invest for your other goals</li>
        </ul>`
    },
    {
      title: "Automate and review",
      body: `
        <ul>
          <li>Give each goal its own <strong>savings pot</strong> or account, so you can see progress</li>
          <li>Set up an automatic transfer on payday, so you pay yourself first</li>
          <li>Review every few months. Celebrate progress, and adjust when life changes.</li>
        </ul>
        <p>Missing a target isn't failure. Just adjust the amount or the deadline and keep going.</p>`
    }
  ],

  quiz: [
    {
      q: "Which of these is a SMART goal?",
      options: [
        "\"I want to be rich\"",
        "\"Save more money this year\"",
        "\"Save $3,600 for a trip to Japan by next December\"",
        "\"Spend less, somehow\""
      ],
      answer: 2,
      explain: "It's specific, measurable, realistic, relevant and has a deadline. The others are too vague to act on."
    },
    {
      q: "You want $4,800 in 2 years. How much do you need to save each month (ignoring interest)?",
      options: ["$100", "$200", "$400", "$2,400"],
      answer: 1,
      explain: "$4,800 ÷ 24 months = $200 a month."
    },
    {
      q: "Where's the best place for money you'll need for a trip in 10 months?",
      options: [
        "A single volatile stock",
        "A safe option like a savings account or T-bill",
        "Cryptocurrency",
        "Your SRS account"
      ],
      answer: 1,
      explain: "Short-term goals need safety and easy access. There isn't time to recover from a market fall."
    },
    {
      q: "You have credit card debt at 27% interest and want to start investing. What's usually the smarter first step?",
      options: [
        "Invest everything and ignore the debt",
        "Pay off the high-interest credit card debt first",
        "Take a bigger loan to invest more",
        "Stop paying the card"
      ],
      answer: 1,
      explain: "Clearing 27% debt is like earning a guaranteed 27% return, which is far better than most investments can promise."
    },
    {
      q: "You miss your savings target for two months. What's the best response?",
      options: [
        "Give up on the goal",
        "Adjust the monthly amount or deadline and keep going",
        "Borrow money to catch up",
        "Never set goals again"
      ],
      answer: 1,
      explain: "Goals should flex with real life. Small adjustments beat giving up."
    }
  ],

  sources: [
    { title: "MAS: Basic Financial Planning Guide", url: "https://www.mas.gov.sg/-/media/mas/news/media-releases/2023/basic-financial-planning-guide-7-oct-2023.pdf" },
    { title: "National Youth Council: How to budget based on needs vs wants", url: "https://discover.nyc.gov.sg/finlit/Life-Hacks/Money-Management/How-to-budget-based-on-needs-vs-wants" }
  ]
});
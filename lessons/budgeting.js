// ===== Level 1 · Money basics: Needs, wants and budgeting =====
// Facts checked against CPF Board (2026 contribution rates) and the National Youth Council budgeting guide.

registerLesson({
  id: "budgeting",

  cards: [
    {
      title: "A budget is a plan for your money",
      body: `
        <p>A budget simply decides, <strong>before</strong> the month starts, where your money will go. Without one, money tends to disappear on small things and there's nothing left for the things that matter.</p>
        <p>A budget isn't about never spending. It's about spending on purpose, so you can enjoy today <strong>and</strong> still be okay tomorrow.</p>`
    },
    {
      title: "Start from your take-home pay",
      body: `
        <p>In Singapore, if you're a citizen aged 55 or below earning more than $750 a month, <strong>20% of your salary goes to your CPF</strong> before it reaches your bank. Your employer adds another 17% on top.</p>
        <p>So budget with what actually lands in your account, not the number in your offer letter.</p>
        <ul>
          <li>Gross salary: $3,000</li>
          <li>Your CPF (20%): −$600</li>
          <li>Take-home pay: <strong>$2,400</strong></li>
        </ul>`
    },
    {
      title: "Needs vs wants",
      body: `
        <p><strong>Needs</strong> are things you'd struggle to live or work without: food, transport to work, your phone bill, rent or housing costs, insurance.</p>
        <p><strong>Wants</strong> make life nicer but you could cut them: bubble tea, Grab instead of the MRT, new sneakers, streaming subscriptions, holidays.</p>
        <p>A quick test: <em>"If I skipped this for a month, would anything actually go wrong?"</em> If not, it's a want. Some things are both: food is a need, but a $40 dinner out is mostly a want.</p>`
    },
    {
      title: "The 50/30/20 rule",
      body: `
        <p>A simple starting point is to split your take-home pay into three parts:</p>
        <ul>
          <li><strong>50% needs</strong></li>
          <li><strong>30% wants</strong></li>
          <li><strong>20% savings</strong> (emergency fund first, then goals and investing)</li>
        </ul>
        <p>On $2,400 that's $1,200 for needs, $720 for wants and $480 for savings.</p>
        <p>It's a guide, not a law. Living with your parents? You might save far more than 20%. Review it every few months as your life changes.</p>`
    },
    {
      title: "Pay yourself first",
      body: `
        <p>The most useful habit: move your savings out <strong>on payday</strong>, before you spend anything. Many banks let you set a standing instruction to transfer a fixed amount automatically.</p>
        <p>If you wait to save "whatever is left" at the end of the month, there's usually nothing left.</p>
        <p>Then track your spending for a month. Most people are surprised where their money really goes.</p>`
    }
  ],

  quiz: [
    {
      q: "You're 22 and your gross salary is $3,000 a month. Roughly how much should you budget with?",
      options: ["$3,000", "$2,400", "$3,510", "$1,500"],
      answer: 1,
      explain: "20% ($600) goes to your CPF first, so about $2,400 reaches your bank. Always budget with take-home pay."
    },
    {
      q: "Which of these is a want, not a need?",
      options: ["Your monthly phone bill", "MRT fare to get to work", "A Grab ride because you didn't feel like taking the bus", "Groceries for the week"],
      answer: 2,
      explain: "Getting to work is a need, but choosing a Grab over the bus is a want. The cheaper option would still get you there."
    },
    {
      q: "Under the 50/30/20 rule, how much of a $2,000 take-home pay goes to savings?",
      options: ["$200", "$600", "$400", "$1,000"],
      answer: 2,
      explain: "20% of $2,000 is $400. The other $1,000 (50%) is for needs and $600 (30%) is for wants."
    },
    {
      q: "What does \"pay yourself first\" mean?",
      options: [
        "Buy something nice for yourself on payday",
        "Move money into savings as soon as you're paid, before spending",
        "Save whatever is left at the end of the month",
        "Pay off your friends before your bills"
      ],
      answer: 1,
      explain: "Saving first, ideally automatically, means it actually happens. Saving \"what's left\" usually means saving nothing."
    },
    {
      q: "Your needs take up 65% of your take-home pay. What's the most sensible move?",
      options: [
        "Give up on budgeting, it doesn't work for you",
        "Borrow money to cover your wants",
        "Stop saving completely",
        "Adjust the split: look for needs you can trim and cut back on wants"
      ],
      answer: 3,
      explain: "50/30/20 is a starting guide. If needs are higher, adjust the other parts and look for savings, but keep saving something every month."
    }
  ],

  sources: [
    { title: "CPF Board: CPF contribution rates in 2026", url: "https://www.cpf.gov.sg/member/infohub/news/news-releases/cpf-related-changes-taking-place-in-2026-what-you-need-to-know" },
    { title: "National Youth Council: How to budget based on needs vs wants", url: "https://discover.nyc.gov.sg/finlit/Life-Hacks/Money-Management/How-to-budget-based-on-needs-vs-wants" }
  ]
});
// ===== Level 10 · Borrowing and credit: Buy now, pay later =====
// Facts checked against MAS parliamentary replies on the BNPL Code of Conduct (Feb 2025, Feb 2026).

registerLesson({
  id: "bnpl",

  cards: [
    {
      title: "Split it into 3… what's the catch?",
      body: `
        <p><strong>Buy now, pay later (BNPL)</strong> lets you split a purchase into a few payments, often three, usually with no interest if you pay on time. You'll see it at online checkouts and in shops.</p>
        <p>It feels like it costs nothing. But it's still <strong>borrowing</strong>: you're spending money you haven't paid yet.</p>`
    },
    {
      title: "Why it's easy to overspend",
      body: `
        <ul>
          <li><strong>$30 a month feels smaller</strong> than $90 today, so you buy things you'd normally skip.</li>
          <li><strong>It stacks up:</strong> a few small plans across different apps can add up to a big monthly bill.</li>
          <li><strong>It's quick:</strong> one tap, with fewer checks than a credit card, which makes impulse buys easy.</li>
        </ul>
        <p>A simple test: <em>"Would I buy this if I had to pay the full price today?"</em> If not, don't split it.</p>`
    },
    {
      title: "Miss a payment and it costs you",
      body: `
        <p>BNPL is usually interest-free <strong>only if you pay on time</strong>. Miss a payment and you'll typically pay a <strong>late fee</strong>.</p>
        <p>In Singapore, your BNPL account is <strong>suspended</strong> once a payment is overdue. Providers share information on missed payments through a BNPL credit bureau, so missed payments can make it harder to get credit later.</p>`
    },
    {
      title: "The rules in Singapore",
      body: `
        <p>BNPL firms here follow a <strong>BNPL Code of Conduct</strong> developed under MAS's guidance:</p>
        <ul>
          <li>Only for people aged <strong>18 and above</strong></li>
          <li>No more than <strong>$2,000</strong> in credit unless the firm does an extra credit check</li>
          <li>Accounts suspended once a payment is overdue</li>
          <li>Late fees capped and shown upfront, with no compound interest on what you owe</li>
        </ul>`
    },
    {
      title: "If you use it, use it well",
      body: `
        <ul>
          <li>Only split things you could <strong>afford to pay for in full today</strong>, and keep that money aside.</li>
          <li>Use <strong>one</strong> provider at most, so you can see everything you owe.</li>
          <li>Turn on <strong>automatic payments</strong> and payment reminders.</li>
          <li>Count BNPL payments in your monthly <strong>budget</strong>, just like any other bill.</li>
        </ul>`
    }
  ],

  quiz: [
    {
      q: "Is buy now, pay later a form of borrowing?",
      options: [
        "No, it's just a payment method",
        "Yes, you get the item now and owe money you'll pay later",
        "Only if you buy something over $1,000",
        "Only when you pay interest"
      ],
      answer: 1,
      explain: "Even with no interest, BNPL means owing money for something you already have. That's borrowing."
    },
    {
      q: "You're about to split a $150 jacket into 3 payments. What's the best question to ask yourself?",
      options: [
        "Is $50 a month cheap enough?",
        "Would I buy this if I had to pay $150 today?",
        "How many other BNPL apps can I use?",
        "Will the shop give me a discount?"
      ],
      answer: 1,
      explain: "If you wouldn't buy it at full price today, splitting it just makes overspending feel easier."
    },
    {
      q: "In Singapore, what happens to your BNPL account if a payment is overdue?",
      options: [
        "Nothing, you can keep buying",
        "Your account is suspended",
        "Your credit limit goes up",
        "The debt is forgiven"
      ],
      answer: 1,
      explain: "Under the BNPL Code of Conduct, a user's BNPL account is suspended once a payment is overdue."
    },
    {
      q: "Under Singapore's BNPL Code, what's the most credit a provider can give without an extra credit check?",
      options: ["$500", "$1,000", "$2,000", "No limit"],
      answer: 2,
      explain: "Providers can't extend more than $2,000 in credit unless they do an additional credit assessment."
    },
    {
      q: "You have three BNPL plans across two apps. What's the biggest risk?",
      options: [
        "The apps will merge",
        "Small payments can stack up into a big monthly bill you lose track of",
        "Your phone will slow down",
        "There's no risk if each plan is small"
      ],
      answer: 1,
      explain: "Spreading plans across apps makes it easy to lose track. Stick to one provider and include every payment in your budget."
    }
  ],

  sources: [
    { title: "MAS: Oral reply on the rising use of BNPL schemes (Feb 2025)", url: "https://www.mas.gov.sg/news/parliamentary-replies/2025/oral-reply-to-parliamentary-question-on-the-rising-use-of-buy-now-pay-later-schemes" },
    { title: "MAS: Written reply on BNPL transactions (Feb 2026)", url: "https://www.mas.gov.sg/news/parliamentary-replies/2026/written-reply-to-parliamentary-questions-on-buy-now-pay-later-transactions" }
  ]
});
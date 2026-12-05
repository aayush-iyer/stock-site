// ===== Choosing investments, level 1: Researching a company =====
// Facts checked 5 Dec 2026 against MAS MoneySense (Guide to shares: what you need to know before you invest;
// how to invest) and the US SEC's Investor.gov (How to read a 10-K). Companies in examples are made up.

registerLesson({
  id: "researching-a-company",

  cards: [
    {
      title: "You're buying part of a business",
      body: `
        <p>A share is a small piece of a real business. Before you own one, you should be able to explain that business in plain words.</p>
        <p>Start with three questions:</p>
        <ul>
          <li><strong>What does it sell?</strong> Products, services, or both.</li>
          <li><strong>Who pays for it?</strong> Shoppers, other businesses, governments?</li>
          <li><strong>How does it make money?</strong> One-off sales, subscriptions, fees, rent, interest?</li>
        </ul>
        <p>If you can't answer these, you're guessing, not investing.</p>`
    },
    {
      title: "Competitors and the company's edge",
      body: `
        <p>Every business has rivals. Ask what stops customers from switching to them. That advantage is sometimes called the company's <strong>edge</strong>:</p>
        <ul>
          <li>A brand people trust and will pay more for</li>
          <li>Being the cheapest, thanks to its size</li>
          <li>Customers who'd find it a hassle to switch</li>
          <li>Licences, patents or locations that are hard to copy</li>
        </ul>
        <p>Example: <em>Lion City Bubble Tea</em> (a made-up company) has 40 outlets. A new shop opens next door every month. What keeps its customers coming back? If you can't name anything, its profits may not last.</p>`
    },
    {
      title: "Where to find the facts",
      body: `
        <p>Go to the company's own reports, not social media or a friend's tip.</p>
        <ul>
          <li><strong>Singapore companies:</strong> the latest annual report and financial results are on the company's investor relations page, or at <strong>sgx.com</strong>, where listed companies post their announcements.</li>
          <li><strong>US companies:</strong> they file a yearly report called a <strong>10-K</strong>, and shorter quarterly updates called <strong>10-Qs</strong>, with the US Securities and Exchange Commission (SEC). Anyone can read them free on the SEC's <strong>EDGAR</strong> website.</li>
        </ul>
        <p>News articles help, but the company's own reports are the starting point.</p>`
    },
    {
      title: "What's inside an annual report",
      body: `
        <p>Annual reports are long, but you don't need to read every page. Focus on:</p>
        <ul>
          <li><strong>The business section:</strong> what the company does and sells. A good place to start.</li>
          <li><strong>Risk factors:</strong> the big things that could go wrong, in the company's own words.</li>
          <li><strong>Management's discussion (MD&amp;A):</strong> management explains the year's results and what changed.</li>
          <li><strong>Financial statements:</strong> the audited numbers. The next level shows you how to read them.</li>
        </ul>
        <p>Remember that management wants you to like the company. The risk factors and the numbers keep the story honest.</p>`
    },
    {
      title: "Write your reason down",
      body: `
        <p>Before you invest, MoneySense suggests writing down three things:</p>
        <ol>
          <li>What the company does</li>
          <li>How it makes money</li>
          <li>What would have to go wrong for your reason to invest to fail</li>
        </ol>
        <p>Your reason to invest is sometimes called your <strong>investment thesis</strong>. Writing it down stops you from changing the story every time the price moves, and tells you what to watch in future results.</p>`
    }
  ],

  quiz: [
    {
      q: "What's the best first question to ask about a company?",
      options: [
        "Has its share price gone up this week?",
        "What does it sell, and how does it make money?",
        "How many people are talking about it online?",
        "Is its logo well designed?"
      ],
      answer: 1,
      explain: "Understanding the business comes first. A price move or online buzz tells you nothing about how the company earns its money."
    },
    {
      q: "A café chain has no special brand, prices or locations, and new rivals keep opening nearby. What's the concern?",
      options: [
        "It has no edge, so its profits may be easily competed away",
        "It's too small to ever go up in price",
        "Cafés aren't allowed to list on SGX",
        "There's no concern: competition always helps shareholders"
      ],
      answer: 0,
      explain: "Without something that keeps customers coming back, rivals can take its sales or force it to cut prices."
    },
    {
      q: "Where can you read a US company's yearly 10-K report for free?",
      options: [
        "Only by paying a broker",
        "On the SEC's EDGAR website",
        "In the company's TikTok videos",
        "US companies don't publish yearly reports"
      ],
      answer: 1,
      explain: "US listed companies file their 10-K and quarterly 10-Q reports with the SEC, and anyone can read them free on EDGAR."
    },
    {
      q: "Which part of an annual report lists the big things that could go wrong for the company?",
      options: [
        "The cover page",
        "The chairman's photo",
        "Risk factors",
        "The dividend history"
      ],
      answer: 2,
      explain: "The risk factors section sets out the main risks the company faces, in its own words."
    },
    {
      q: "Why write down your reason for investing before you buy?",
      options: [
        "Brokers require it by law",
        "It guarantees a profit",
        "It tells you what to watch, and stops you changing the story every time the price moves",
        "So you can post it online"
      ],
      answer: 2,
      explain: "A written reason, including what would prove it wrong, helps you judge future results calmly instead of reacting to price swings."
    }
  ],

  mission: {
    text: "Open any company's stock page and read its profile: the industry and website. Then write one sentence on what it sells and who pays for it.",
    link: "markets.html",
    label: "Go to Markets"
  },

  sources: [
    { title: "MoneySense: Guide to shares, what you need to know before you invest", url: "https://www.moneysense.gov.sg/guide-to-shares-what-you-need-to-know-before-you-invest/" },
    { title: "MoneySense: Guide to shares, how to invest", url: "https://www.moneysense.gov.sg/guide-to-shares-how-to-invest/" },
    { title: "Investor.gov (US SEC): How to read a 10-K", url: "https://www.investor.gov/introduction-investing/getting-started/researching-investments/how-read-10-k" }
  ]
});

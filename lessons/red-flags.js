// ===== Choosing investments, level 6: Red flags =====
// Facts checked 5 Dec 2026 against MAS MoneySense (Before you follow "finfluencers": red flags), the US SEC's
// Investor.gov (Pump and dump schemes; Microcap stock), ScamShield (Investment scams; 1799 helpline), MAS
// (Investor Alert List; Financial Institutions Directory). Builds on "Spotting investment scams" and
// "Reading the numbers". Companies and prices are made up; examples calculated in code.

registerLesson({
  id: "red-flags",

  cards: [
    {
      title: "\"Hot tips\" and hype",
      body: `
        <p>Social media is full of "can't miss" stock tips. MoneySense points out that many finfluencers aren't licensed to give advice, and some are paid to promote things without saying so.</p>
        <p>Be careful when a post:</p>
        <ul>
          <li>promises <strong>high returns with low risk</strong>, or "guaranteed profits"</li>
          <li>uses <strong>pressure</strong>: "limited time", "don't miss out"</li>
          <li>gives details you <strong>can't check</strong> anywhere official</li>
          <li>shares a referral link or promo code without saying they earn from it</li>
        </ul>
        <p>Following the crowd often means buying after the price has already jumped, then panic-selling when it falls.</p>`
    },
    {
      title: "Pump and dump",
      body: `
        <p>In a <strong>pump and dump</strong>, fraudsters buy a cheap share, then spread false or exciting claims online to start a buying frenzy. Once the price is "pumped" up, they "dump" their shares on the new buyers.</p>
        <p>Example: <em>Nova Mining</em> (made up) trades at S$0.05. After weeks of hype it hits S$0.20, up <strong>300%</strong>. The promoters sell, the hype stops, and it drops to S$0.04: <strong>80% below the peak</strong>, and lower than where it started.</p>
        <p>The people who bought late, because of the hype, take the losses.</p>`
    },
    {
      title: "Tiny companies, extra care",
      body: `
        <p>Very small listed companies are sometimes called <strong>microcaps</strong> or <strong>penny stocks</strong>. Not all are bad, but they need extra care:</p>
        <ul>
          <li>There's often <strong>less information</strong> about them, and fewer people checking it.</li>
          <li>Few buyers and sellers means <strong>wide spreads</strong>, and it can be hard to sell when you want to.</li>
          <li>They're <strong>easier to push around</strong>, which is why pump and dumps often target them.</li>
        </ul>
        <p>A share costing a few cents isn't "cheap". Remember the last levels: a low price on its own tells you nothing.</p>`
    },
    {
      title: "Red flags in the numbers",
      body: `
        <p>Some warning signs show up in a company's own reports:</p>
        <ul>
          <li><strong>Sales falling while debt keeps rising</strong></li>
          <li><strong>Profits, but no cash:</strong> profit keeps growing while cash from operations stays weak or negative</li>
          <li><strong>One-off gains</strong> making a bad year look good, such as selling a building</li>
          <li><strong>Dividends bigger than the cash the business brings in</strong>, so the money must come from savings or borrowing</li>
          <li><strong>A "cheap" share with a shrinking business:</strong> a possible value trap</li>
        </ul>
        <p>One flag isn't proof of a problem. It's a reason to dig deeper, or to walk away.</p>`
    },
    {
      title: "Check before you trust",
      body: `
        <ul>
          <li><strong>Is the firm regulated?</strong> Search the <strong>MAS Financial Institutions Directory</strong>. ScamShield's advice: only deal with people and firms regulated by MAS.</li>
          <li><strong>Is it on the MAS Investor Alert List?</strong> It lists firms and people that may be wrongly seen as licensed by MAS. It isn't a complete list, so not being on it doesn't make someone safe.</li>
          <li><strong>Not sure?</strong> Call the 24/7 <strong>ScamShield Helpline at 1799</strong>.</li>
        </ul>
        <p>A rule from ScamShield worth remembering: the greater the promised returns, the higher the risks should be.</p>`
    }
  ],

  quiz: [
    {
      q: "A TikTok video says a stock is a \"guaranteed 50% win\" and you must buy \"before midnight\". Which red flags does it show?",
      options: [
        "None: it sounds well researched",
        "A promise of high returns with no risk, plus pressure to act fast",
        "Only that it's on TikTok",
        "It's a red flag only if the stock costs over S$10"
      ],
      answer: 1,
      explain: "Real investments always carry risk, and deadlines like \"before midnight\" are pressure tactics designed to rush you."
    },
    {
      q: "How does a pump and dump work?",
      options: [
        "A company buys back its own shares",
        "Promoters hype a share to push up the price, then sell their own shares to the new buyers",
        "The government lowers interest rates",
        "A company pays a large dividend"
      ],
      answer: 1,
      explain: "Fraudsters spread false or misleading claims to pump the price, dump their shares at the top, and leave later buyers with the losses."
    },
    {
      q: "Why are very small \"penny stock\" companies often targeted for manipulation?",
      options: [
        "They're always fraudulent",
        "There's less information about them and few buyers and sellers, so their prices are easier to push around",
        "They're not allowed to publish reports",
        "They're bigger than blue chips"
      ],
      answer: 1,
      explain: "Thin trading and little information make small companies' prices easier to move, which is why pump and dumps often target them."
    },
    {
      q: "Which of these is a red flag in a company's numbers?",
      options: [
        "Sales and cash flow growing steadily",
        "Sales falling while debt keeps rising",
        "Low debt compared with equity",
        "Profits backed by strong operating cash flow"
      ],
      answer: 1,
      explain: "A shrinking business that keeps borrowing more is under growing pressure. It's a reason to dig deeper."
    },
    {
      q: "Someone offers to manage your money with high returns. What should you check first?",
      options: [
        "How many followers they have",
        "Whether their website looks professional",
        "Whether they're regulated, using the MAS Financial Institutions Directory",
        "Whether your friends have already invested"
      ],
      answer: 2,
      explain: "Followers and slick websites are easy to fake. Check the MAS Financial Institutions Directory, and call 1799 if you're unsure."
    }
  ],

  mission: {
    text: "Search the MAS Financial Institutions Directory for a broker or bank you've heard of. Is it listed, and what is it licensed to do?",
    link: "https://eservices.mas.gov.sg/fid",
    label: "Open the MAS directory"
  },

  sources: [
    { title: "MoneySense: Before you follow \"finfluencers\", how to spot red flags", url: "https://www.moneysense.gov.sg/investments/finfluencer-red-flags/" },
    { title: "Investor.gov (US SEC): Pump and dump schemes", url: "https://www.investor.gov/introduction-investing/investing-basics/glossary/pump-and-dump-schemes" },
    { title: "Investor.gov (US SEC): Microcap stock", url: "https://www.investor.gov/introduction-investing/investing-basics/glossary/microcap-stock" },
    { title: "ScamShield: Investment scams", url: "https://www.scamshield.gov.sg/i-want-protection-from-scams/learn-to-recognise-scams/investment-scams/" },
    { title: "MAS: Investor Alert List", url: "https://www.mas.gov.sg/investor-alert-list" },
    { title: "MAS: Financial Institutions Directory", url: "https://eservices.mas.gov.sg/fid" }
  ]
});

// ===== Choosing investments: Crypto, CFDs and other risky bets =====
// Facts checked on 6 Dec 2026 in the in-app browser against MoneySense "Risks of digital tokens" and "Understanding
// contracts for difference" (both updated 4 Nov 2026), and MAS's oral reply to a Parliamentary Question on tightening
// rules for digital payment token service providers (5 Mar 2025). The CFD and meme-coin examples are made up and
// calculated in code. No specific coin, platform or product is named or judged.

registerLesson({
  id: "crypto-risky",

  cards: [
    {
      title: "What crypto is, and isn't",
      body: `
        <p><strong>Cryptocurrencies</strong> (MAS calls them digital payment tokens) are digital tokens you can buy, sell and send online. They're <strong>not legal tender</strong> in Singapore, and most aren't backed by anything: no company profits, no interest, no government.</p>
        <p>So their price depends mostly on what the next buyer will pay. MAS has warned many times that dealing in crypto is <strong>highly risky and not suitable for the general public</strong>, and that you could lose all the money you put in.</p>
        <p>Compare that with a share, which is a slice of a real business that can earn profits for years.</p>`
    },
    {
      title: "Why crypto is so risky",
      body: `
        <ul>
          <li><strong>Wild prices:</strong> values can rise or fall sharply in hours. "Meme coins" built on hype can fall to zero overnight</li>
          <li><strong>Lost keys, lost money:</strong> lose the private key or password to a wallet and the tokens may be gone for good</li>
          <li><strong>Platforms can fail:</strong> exchanges can collapse or be hacked, and MAS rules can't protect you from that or from prices falling</li>
          <li><strong>Hard to sell:</strong> smaller tokens may have few buyers and big gaps between buying and selling prices</li>
          <li><strong>Less protection:</strong> MAS can't help with losses from tokens or services it doesn't regulate, and it doesn't regulate DeFi (decentralised finance)</li>
        </ul>
        <p>Example: put $500 into a made-up meme coin that falls 90% and you're left with <strong>$50</strong>.</p>`
    },
    {
      title: "Borrowing makes it worse",
      body: `
        <p><strong>Leverage</strong> means using borrowed money to make a bigger bet. It magnifies gains, but it magnifies losses too, and you can lose <strong>more than you put in</strong>.</p>
        <p>That's why MAS has <strong>banned crypto service providers from giving credit or leverage to retail customers</strong>, whatever their age. This includes limits on accepting credit cards.</p>
        <p>Why credit cards? If you buy crypto on a card and don't pay the bill in full, you're borrowing at a high interest rate. If the price falls, you could be left with a big loss <em>and</em> a growing debt.</p>`
    },
    {
      title: "CFDs: a leveraged bet on a price",
      body: `
        <p>A <strong>contract for difference (CFD)</strong> lets you bet on whether a price will go up or down, <strong>without owning the thing itself</strong>. You only put down a <strong>margin</strong>, often 10% to 20% of the trade's size.</p>
        <p>Made-up example: a CFD on 2,000 shares at $2 is a $4,000 position. With 10% margin, you put down <strong>$400</strong>.</p>
        <ul>
          <li>Price moves 5 cents: you gain or lose <strong>$100</strong>, which is <strong>25%</strong> of your $400. Owning the shares, it would be 2.5%</li>
          <li>Price falls 20 cents (10%): you lose <strong>$400</strong>, all your margin</li>
          <li>Price falls 30 cents: you lose <strong>$600</strong>, $200 more than you put in</li>
        </ul>
        <p>The provider can ask for more money at short notice (a <strong>margin call</strong>) or close your trade at a loss. CFDs count as a complex product in Singapore: you must pass a <strong>Customer Knowledge Assessment</strong> before trading them.</p>`
    },
    {
      title: "How to protect yourself",
      body: `
        <ul>
          <li><strong>Ask what it is.</strong> If you can't explain how it could make money, besides "the price goes up", it's a bet, not an investment</li>
          <li><strong>Check who you're dealing with</strong> in MAS's Financial Institutions Directory, and look them up on MAS's <strong>Investor Alert List</strong></li>
          <li><strong>Be wary of chat groups, influencers and "celebrity" ads</strong> promising high returns. Endorsements are often fake</li>
          <li><strong>Never borrow</strong> to buy something risky, and never put in money you can't afford to lose completely</li>
        </ul>
        <p>Steady, spread-out investing is boring on purpose. That's what makes it work.</p>`
    }
  ],

  quiz: [
    {
      q: "What has MAS said about dealing in cryptocurrencies?",
      options: [
        "It's safe because MAS guarantees crypto prices",
        "It's highly risky and not suitable for the general public",
        "It's only risky for people over 60",
        "It's the same as keeping money in a bank"
      ],
      answer: 1,
      explain: "MAS has warned many times that crypto is highly risky and not suitable for the general public. You could lose all the money you put in."
    },
    {
      q: "Someone loses the private key to their crypto wallet. What's most likely?",
      options: [
        "MAS will refund them",
        "Their bank can reset it",
        "They may lose access to the tokens for good",
        "Nothing, keys don't matter"
      ],
      answer: 2,
      explain: "Losing a private key or password can mean losing the tokens permanently. There's usually no one who can get them back."
    },
    {
      q: "Why has MAS stopped crypto service providers from offering credit or leverage to retail customers?",
      options: [
        "Because borrowing magnifies losses, and you can lose more than you put in",
        "Because crypto prices never change",
        "To make crypto more popular",
        "Because credit cards don't work online"
      ],
      answer: 0,
      explain: "Credit and leverage magnify losses. Buying crypto with borrowed money can leave you with a big loss and a debt that keeps growing."
    },
    {
      q: "You put down $400 of margin on a CFD worth $4,000. The price falls 10%. Roughly how much have you lost?",
      options: ["$40", "$400, all of your margin", "Nothing until you sell", "$4,000"],
      answer: 1,
      explain: "A 10% fall on a $4,000 position is $400, which wipes out your whole $400 margin. A bigger fall would cost more than you put in."
    },
    {
      q: "A chat group says a new token will \"definitely 10×\" and shows a famous person backing it. What's the best first step?",
      options: [
        "Buy quickly before the price rises",
        "Borrow money to buy more",
        "Check MAS's Investor Alert List and treat the promise as a red flag",
        "Share it with friends"
      ],
      answer: 2,
      explain: "Guaranteed returns and celebrity endorsements are classic warning signs. Check MAS's Investor Alert List, and remember that endorsements are often fake."
    }
  ],

  mission: {
    text: "Play Spot the scam and see how many fake investment offers you can catch. Then look back at your practice portfolio: is your money spread out, or riding on one bet?",
    link: "scam-game.html",
    label: "Play Spot the scam"
  },

  sources: [
    { title: "MoneySense: Risks of digital tokens", url: "https://www.moneysense.gov.sg/risks-of-trading-payment-token-derivatives/" },
    { title: "MoneySense: Understanding contracts for difference", url: "https://www.moneysense.gov.sg/investments/understanding-contracts-for-difference/" },
    { title: "MAS: Oral reply on tightening rules for digital payment token service providers (5 Mar 2025)", url: "https://www.mas.gov.sg/news/parliamentary-replies/2025/oral-reply-to-parliamentary-question-on-the-tightening-of-regulations-for-dpt" }
  ]
});

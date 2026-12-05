// ===== Choosing investments, level 5: Placing an order =====
// Facts checked 5 Dec 2026 against the US SEC's Investor.gov (Types of orders: market and limit orders;
// Bid price / ask price / spread), the SEC (US settlement moved to T+1 on 28 May 2024) and MAS MoneySense
// (Guide to shares: how to invest — SGX fee types with GST). The S$10 minimum commission is a made-up example,
// not a real broker's fee. Examples calculated in code.

registerLesson({
  id: "placing-an-order",

  cards: [
    {
      title: "Two prices: bid and ask",
      body: `
        <p>A share doesn't have one price. At any moment there are two:</p>
        <ul>
          <li><strong>Bid:</strong> the highest price a buyer is willing to pay</li>
          <li><strong>Ask</strong> (or offer): the lowest price a seller will accept</li>
        </ul>
        <p>The gap between them is the <strong>spread</strong>. If the bid is S$1.48 and the ask is S$1.50, the spread is 2 cents, about <strong>1.3%</strong>. Buy 1,000 shares and sell them straight back, and you'd lose <strong>S$20</strong> before any fees.</p>
        <p>Small, rarely traded shares often have much wider spreads. A bid of S$0.050 and an ask of S$0.055 is a <strong>9.1%</strong> gap.</p>`
    },
    {
      title: "Market orders: fast, but no price promise",
      body: `
        <p>A <strong>market order</strong> buys or sells <strong>right away</strong> at the best price available.</p>
        <ul>
          <li>It's almost certain to go through.</li>
          <li>But the price isn't guaranteed. A buy usually fills at or near the ask, not the last price you saw.</li>
        </ul>
        <p>In a fast-moving market, or for a share with few buyers and sellers, the price you get can be noticeably different from what you expected.</p>`
    },
    {
      title: "Limit orders: you set the price",
      body: `
        <p>A <strong>limit order</strong> buys or sells only at your chosen price <strong>or better</strong>.</p>
        <ul>
          <li>A buy limit at S$1.45 will only fill at S$1.45 or lower.</li>
          <li>A sell limit at S$1.60 will only fill at S$1.60 or higher.</li>
        </ul>
        <p>Example: a limit order to buy 2,000 shares at S$1.45 will cost at most <strong>S$2,900</strong> before fees.</p>
        <p>The trade-off: if the price never reaches your limit, your order is never filled. You control the price, not whether it happens.</p>`
    },
    {
      title: "Small trades, big fees",
      body: `
        <p>On SGX, each trade has a brokerage commission, a clearing fee and a trading access fee, with GST on top. Many brokers also have a <strong>minimum</strong> commission.</p>
        <p>Imagine a broker with a S$10 minimum commission (a made-up figure):</p>
        <ul>
          <li>A S$200 trade loses <strong>5%</strong> to that commission alone.</li>
          <li>A S$2,000 trade loses <strong>0.5%</strong>.</li>
        </ul>
        <p>Lots of small, frequent trades can quietly eat your returns. Check your broker's full fee table before you start.</p>`
    },
    {
      title: "After you press buy",
      body: `
        <p><strong>Check before you confirm:</strong> the right company, buy or sell, the number of shares and the price. A typo can be expensive.</p>
        <p><strong>Settlement</strong> is when the cash and shares actually change hands, a short time after the trade. US trades settle one business day later (called T+1). Make sure your money is ready by your broker's deadline.</p>
        <p><strong>Currency:</strong> US shares are priced in US dollars. A US$100 share is S$135 at an exchange rate of 1.35. If the rate falls to 1.30 and the share price doesn't move, it's now worth S$130, <strong>3.7% less</strong> in Singapore dollars. Converting money can cost fees too.</p>`
    }
  ],

  quiz: [
    {
      q: "The bid is S$2.00 and the ask is S$2.04. What's the spread?",
      options: [
        "S$0.04",
        "S$2.02",
        "S$4.04",
        "There's no spread"
      ],
      answer: 0,
      explain: "The spread is the ask minus the bid: S$2.04 − S$2.00 = S$0.04."
    },
    {
      q: "What does a market order guarantee?",
      options: [
        "The exact price you saw on screen",
        "That the order will almost certainly go through, but not the price",
        "A profit",
        "That you'll pay the bid price when buying"
      ],
      answer: 1,
      explain: "A market order trades right away at the best available price. You get speed, not a fixed price."
    },
    {
      q: "You place a buy limit order at S$5.00. The share is trading at S$5.20 and never falls. What happens?",
      options: [
        "You buy at S$5.20",
        "You buy at S$5.00 anyway",
        "Your order isn't filled",
        "Your broker cancels your account"
      ],
      answer: 2,
      explain: "A buy limit order only fills at your limit or lower. If the price never gets there, nothing is bought."
    },
    {
      q: "Your broker's minimum commission is S$10. Which trade loses the biggest share of its value to that fee?",
      options: [
        "A S$5,000 trade",
        "A S$1,000 trade",
        "A S$250 trade",
        "They all lose the same percentage"
      ],
      answer: 2,
      explain: "S$10 is 4% of S$250, but only 1% of S$1,000 and 0.2% of S$5,000. Small trades are hit hardest by minimum fees."
    },
    {
      q: "You own a US share. Its price stays the same, but the US dollar weakens against the Singapore dollar. What happens to its value in SGD?",
      options: [
        "It rises",
        "It falls",
        "It stays exactly the same",
        "US shares aren't affected by exchange rates"
      ],
      answer: 1,
      explain: "Each US dollar is now worth fewer Singapore dollars, so the same share is worth less in SGD."
    }
  ],

  mission: {
    text: "Open a stock page and make a practice buy. Before you confirm, write down the price you expect to pay, then compare it with the price shown in your portfolio's trade history.",
    link: "stock.html?symbol=SPY",
    label: "Open SPY's stock page"
  },

  sources: [
    { title: "Investor.gov (US SEC): Types of orders", url: "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders" },
    { title: "Investor.gov (US SEC): Bid price, ask price and spread", url: "https://www.investor.gov/introduction-investing/investing-basics/glossary/bid-price" },
    { title: "US SEC: Statement on the move to T+1 settlement (28 May 2024)", url: "https://www.sec.gov/newsroom/press-releases/2024-62" },
    { title: "MoneySense: Guide to shares, how to invest", url: "https://www.moneysense.gov.sg/guide-to-shares-how-to-invest/" }
  ]
});

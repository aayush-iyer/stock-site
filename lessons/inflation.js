// ===== Level 4 · Money basics: Inflation =====
// Facts checked against MAS / MTI "Consumer Price Developments" releases (Dec 2025; CPI and MAS Core definitions).

registerLesson({
  id: "inflation",

  cards: [
    {
      title: "Why $5 doesn't go as far as it used to",
      body: `
        <p><strong>Inflation</strong> is the general rise in prices over time. When prices go up, each dollar buys a little less. Economists call this losing <strong>purchasing power</strong>.</p>
        <p>Think of your favourite hawker meal. If it costs $5 today and prices rise 3% a year, the same plate would cost about <strong>$6.72</strong> in 10 years.</p>
        <p>Your money didn't disappear, but it buys less than before.</p>`
    },
    {
      title: "How Singapore measures it",
      body: `
        <p>The <strong>Consumer Price Index (CPI)</strong> tracks the prices of a fixed basket of goods and services that households commonly buy: food, transport, housing, healthcare, education and more.</p>
        <p>MAS also watches <strong>MAS Core Inflation</strong>, which leaves out accommodation and private transport (like car prices) because they jump around a lot. It shows the underlying trend better.</p>
        <p>Inflation changes year to year: MAS Core Inflation averaged <strong>2.8% in 2024</strong> and <strong>0.7% in 2025</strong>.</p>`
    },
    {
      title: "Real return: what you actually gain",
      body: `
        <p>What matters isn't just the interest you earn, but the interest <strong>minus inflation</strong>. This is your <strong>real return</strong>.</p>
        <ul>
          <li>Savings account pays 0.5% a year</li>
          <li>Prices rise 2% a year</li>
          <li>Real return: about <strong>−1.5% a year</strong>. Your balance grows, but it buys less each year.</li>
        </ul>`
    },
    {
      title: "Small numbers, big effect over time",
      body: `
        <p>Inflation compounds, just like interest. At 2% a year, <strong>$10,000</strong> kept as cash for 10 years would only buy what about <strong>$8,200</strong> buys today.</p>
        <p>A handy shortcut is the <strong>Rule of 72</strong>: divide 72 by the yearly rate to see roughly how many years it takes to double. At 3% inflation, prices double in about <strong>24 years</strong>.</p>`
    },
    {
      title: "So what should you do?",
      body: `
        <ul>
          <li><strong>Keep your emergency fund in cash anyway.</strong> Safety and quick access matter more than beating inflation for that money.</li>
          <li><strong>Money for the long term</strong>, like retirement in 30+ years, is where inflation hurts most. That's why people invest it, which you'll learn about in later levels.</li>
          <li><strong>Your income matters too.</strong> Growing your skills and pay helps you keep up with rising prices.</li>
        </ul>`
    }
  ],

  quiz: [
    {
      q: "What does inflation mean for the money in your wallet?",
      options: [
        "It's worth more each year",
        "It buys a bit less each year as prices rise",
        "The government takes some of it",
        "Nothing, inflation only affects companies"
      ],
      answer: 1,
      explain: "Inflation is a general rise in prices, so the same amount of money buys less over time. This is called losing purchasing power."
    },
    {
      q: "Your savings account pays 1% a year and inflation is 3% a year. What's your real return?",
      options: ["+4%", "+1%", "About −2%", "0%"],
      answer: 2,
      explain: "Real return ≈ interest − inflation = 1% − 3% = −2%. Your balance grows, but it buys less each year."
    },
    {
      q: "What does Singapore's Consumer Price Index (CPI) track?",
      options: [
        "The prices of shares on the stock exchange",
        "How much people earn",
        "The prices of a basket of goods and services households commonly buy",
        "The value of the Singapore dollar against the US dollar"
      ],
      answer: 2,
      explain: "The CPI follows the prices of a fixed basket of everyday goods and services, such as food, transport and housing, to measure inflation."
    },
    {
      q: "Using the Rule of 72, roughly how long until prices double if inflation is 3% a year?",
      options: ["About 3 years", "About 12 years", "About 24 years", "About 72 years"],
      answer: 2,
      explain: "72 ÷ 3 = 24, so prices would roughly double in about 24 years."
    },
    {
      q: "Which money should you NOT move into investments just to beat inflation?",
      options: [
        "Money for retirement in 30 years",
        "Your emergency fund",
        "Money you won't need for 15 years",
        "Long-term savings for your kids' future"
      ],
      answer: 1,
      explain: "Your emergency fund needs to be safe and available right away. Beating inflation matters most for money you won't need for a long time."
    }
  ],

  sources: [
    { title: "MAS & MTI: Consumer Price Developments in December 2025", url: "https://www.mas.gov.sg/-/media/mas-media-library/news/consumer-price-developments/2025/consumer-price-developments-in-december-2025.pdf" },
    { title: "MAS & MTI: Consumer Price Developments (March 2024, MAS Core definition)", url: "https://www.mas.gov.sg/-/media/mas-media-library/news/consumer-price-developments/2024/inflation202403.pdf" }
  ]
});
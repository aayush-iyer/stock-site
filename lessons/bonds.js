// ===== Level 17 · Investing basics: Bonds =====
// Facts checked against MAS MoneySense (Understanding bonds) and a major Singapore bank's bond guide (DBS).

registerLesson({
  id: "bonds",

  cards: [
    {
      title: "A bond is a loan you give",
      body: `
        <p>With a share you <strong>own</strong> part of a company. With a <strong>bond</strong> you <strong>lend</strong> money to a government or company.</p>
        <p>In return, they promise to:</p>
        <ul>
          <li>pay you regular interest, called the <strong>coupon</strong></li>
          <li>pay back the original amount, the <strong>face value</strong>, on a set date called <strong>maturity</strong></li>
        </ul>`
    },
    {
      title: "An example",
      body: `
        <p>You buy a $1,000 bond that pays a <strong>3% coupon</strong> and matures in <strong>5 years</strong>:</p>
        <ul>
          <li>You get $30 in interest each year (3% of $1,000)</li>
          <li>After 5 years, you get your $1,000 back</li>
          <li>Total received: $150 in interest + $1,000 = <strong>$1,150</strong></li>
        </ul>
        <p>That's why bonds are often called <strong>fixed income</strong>: you know the payments in advance, as long as the borrower can pay.</p>`
    },
    {
      title: "Risk 1: the borrower can't pay",
      body: `
        <p><strong>Credit risk</strong> is the chance the issuer fails to pay you back. Not all bonds are equally safe.</p>
        <ul>
          <li>Strong governments and companies are seen as low risk, so they pay <strong>lower</strong> coupons</li>
          <li>Weaker issuers must pay <strong>higher</strong> coupons to attract lenders</li>
        </ul>
        <p>Credit rating agencies like S&amp;P, Moody's and Fitch grade issuers. A very high coupon is often a warning sign, not a bargain.</p>`
    },
    {
      title: "Risk 2: interest rates change",
      body: `
        <p>Bond prices and interest rates move in <strong>opposite directions</strong>:</p>
        <ul>
          <li>Rates <strong>rise</strong> → new bonds pay more → older, lower-coupon bonds are less attractive → their prices <strong>fall</strong></li>
          <li>Rates <strong>fall</strong> → older, higher-coupon bonds look better → their prices <strong>rise</strong></li>
        </ul>
        <p>Longer bonds are more sensitive. This matters if you sell <strong>before</strong> maturity. If you hold to maturity and the issuer pays, you still get the full face value back.</p>`
    },
    {
      title: "Where bonds fit",
      body: `
        <p>Bonds are usually <strong>steadier</strong> than shares, but usually grow less over the long run. Many investors hold both: shares for growth, bonds for stability.</p>
        <p>In Singapore, some of the simplest bonds are issued by the government, like <strong>Singapore Savings Bonds</strong> and <strong>T-bills</strong>. You'll meet them in the Singapore money world.</p>`
    }
  ],

  quiz: [
    {
      q: "What's the main difference between a share and a bond?",
      options: [
        "A share is a loan; a bond is ownership",
        "A share is ownership; a bond is a loan",
        "They're exactly the same",
        "Bonds are only sold by banks"
      ],
      answer: 1,
      explain: "Shares make you a part-owner. Bonds make you a lender who gets interest and repayment."
    },
    {
      q: "A $2,000 bond pays a 4% coupon each year. How much interest do you get per year?",
      options: ["$4", "$40", "$80", "$800"],
      answer: 2,
      explain: "4% of $2,000 = $80 a year."
    },
    {
      q: "Interest rates rise sharply. What usually happens to the price of bonds you already own?",
      options: ["It rises", "It falls", "It doesn't change", "It doubles"],
      answer: 1,
      explain: "New bonds now pay more, so older bonds with lower coupons become less attractive and their prices fall."
    },
    {
      q: "A company offers a bond with a much higher coupon than similar bonds. What should you think?",
      options: [
        "Free money, buy it all",
        "It's probably riskier: weaker borrowers pay more to attract lenders",
        "It's guaranteed by the government",
        "High coupons mean the company is the safest"
      ],
      answer: 1,
      explain: "Higher coupons usually reflect higher credit risk. Find out why before you invest."
    },
    {
      q: "Compared with shares, bonds are usually…",
      options: [
        "Riskier, with higher long-term returns",
        "Steadier, with lower long-term returns",
        "Exactly as risky",
        "Guaranteed never to lose money"
      ],
      answer: 1,
      explain: "Bonds generally move less than shares but also tend to grow less over long periods. They can still lose money."
    }
  ],

  sources: [
    { title: "MoneySense: Understanding bonds", url: "https://www.moneysense.gov.sg/understanding-bonds/" },
    { title: "DBS: A beginner's guide to bonds", url: "https://dbs.com.sg/personal/articles/nav/investing/a-beginners-guide-to-bonds" }
  ]
});
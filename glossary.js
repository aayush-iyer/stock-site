// ===== Glossary: plain-English money and investing terms =====
// Each term can link to the Learn level that explains it. Stock-page ⓘ boxes link here with #<id>.

const GLOSSARY = [
  { id: "52-week-range", term: "52-week high / low", level: "reading-a-stock-page",
    def: "The highest and lowest prices a stock reached in the past year. Comparing today's price with them shows where it sits in its yearly range." },
  { id: "asset-allocation", term: "Asset allocation", level: "asset-allocation",
    def: "How you split your money between types of investment, such as shares, bonds and cash. It's the biggest driver of how risky your portfolio is." },
  { id: "beta", term: "Beta", level: "risk-volatility",
    def: "How much a stock tends to move compared with the overall market. 1 means about as much as the market, above 1 means bigger swings, below 1 means calmer." },
  { id: "bnpl", term: "Buy Now, Pay Later (BNPL)", level: "bnpl",
    def: "Splitting a purchase into instalments, often with no interest if you pay on time. Late fees and many small plans at once can quietly add up." },
  { id: "bond", term: "Bond", level: "bonds",
    def: "A loan you make to a government or company. They pay you interest and return your money at the end (maturity). Usually steadier than shares, with lower long-run growth." },
  { id: "budget", term: "Budget", level: "budgeting",
    def: "A plan for where your take-home pay goes each month. A simple starting guide is 50/30/20: needs, wants, savings." },
  { id: "capital-gain", term: "Capital gain", level: "dividends-tax",
    def: "The profit when you sell an investment for more than you paid. If you sell for less, it's a capital loss." },
  { id: "compound-interest", term: "Compound interest", level: "compounding",
    def: "Earning returns on your past returns, not just on the money you put in. Over long periods it makes a big difference, which is why starting early helps." },
  { id: "cpf", term: "CPF (Central Provident Fund)", level: "cpf-basics",
    def: "Singapore's compulsory savings scheme. Part of your pay, plus a contribution from your employer, goes into your own accounts for retirement, housing and healthcare." },
  { id: "cpf-life", term: "CPF LIFE", level: "cpf-housing-retirement",
    def: "The CPF scheme that pays you a monthly income for as long as you live, starting between ages 65 and 70. Starting later gives a higher monthly payout." },
  { id: "credit-score", term: "Credit score", level: "credit-score",
    def: "A rating, based on your repayment history, that banks check before lending to you. In Singapore it comes from the Credit Bureau Singapore report." },
  { id: "dca", term: "Dollar-cost averaging (DCA)", level: "dca",
    def: "Investing a fixed amount on a regular schedule, whatever the price. You buy more units when prices are low and fewer when they're high, and you never have to time the market." },
  { id: "deposit-insurance", term: "Deposit insurance (SDIC)", level: "banks-interest",
    def: "Protection for your bank deposits if a bank fails. In Singapore, SDIC covers up to $100,000 per depositor per bank." },
  { id: "diversification", term: "Diversification", level: "diversification",
    def: "Spreading your money across many investments so one bad result doesn't sink you. Funds that hold hundreds of companies make this easy." },
  { id: "dividend", term: "Dividend", level: "dividends-tax",
    def: "A share of profits a company pays out to its shareholders, usually in cash. Many growth companies pay little or none." },
  { id: "dividend-yield", term: "Dividend yield", level: "reading-a-stock-page",
    def: "Yearly dividends per share ÷ share price, shown as a %. It's the cash return from dividends alone, not counting price changes." },
  { id: "emergency-fund", term: "Emergency fund", level: "emergency-fund",
    def: "Cash kept aside for surprises like job loss or medical bills. MoneySense suggests at least 3 to 6 months of expenses, kept somewhere safe and easy to reach." },
  { id: "eps", term: "EPS (earnings per share)", level: "reading-a-stock-page",
    def: "A company's profit over the last 12 months divided by its number of shares. Rising EPS over time usually means profits are growing." },
  { id: "etf", term: "ETF (exchange-traded fund)", level: "etfs-index-funds",
    def: "A fund that holds many investments and trades on a stock exchange like a single share. Index ETFs, such as SPY, track a whole market cheaply." },
  { id: "expense-ratio", term: "Expense ratio", level: "fees",
    def: "The yearly fee a fund charges, as a % of what you've invested. Small differences add up to a lot over decades." },
  { id: "financial-independence", term: "Financial independence (FI)", level: "financial-independence",
    def: "When your investments and other passive income can cover your living costs, so working becomes a choice." },
  { id: "fixed-deposit", term: "Fixed deposit", level: "banks-interest",
    def: "Money locked in a bank for a set time at a fixed interest rate. Taking it out early can mean less or no interest." },
  { id: "flat-rate", term: "Flat rate vs effective rate", level: "loan-rates",
    def: "A flat rate is worked out on the original loan amount, even as you repay it. The effective rate (EIR) shows the true yearly cost and is usually much higher than the flat rate." },
  { id: "index-fund", term: "Index fund", level: "etfs-index-funds",
    def: "A fund that simply copies a market index, like the S&P 500, instead of picking stocks. Usually low-cost and widely diversified." },
  { id: "inflation", term: "Inflation", level: "inflation",
    def: "The general rise in prices over time. It means the same amount of cash buys less each year, which is why long-term money usually needs to grow." },
  { id: "interest", term: "Interest", level: "banks-interest",
    def: "What a bank pays you for keeping your money, or what you pay to borrow. Rates are quoted per year (p.a.)." },
  { id: "ltv", term: "Loan-to-value (LTV)", level: "big-purchases",
    def: "How much you can borrow as a % of an item's price. For example, MAS caps car loans at 60% or 70% of the price, depending on the car's value." },
  { id: "market-cap", term: "Market cap", level: "reading-a-stock-page",
    def: "The total value of all a company's shares: share price × number of shares. It tells you how big the company is." },
  { id: "medishield-life", term: "MediShield Life", level: "insurance-basics",
    def: "Basic health insurance for large hospital bills and some costly outpatient treatments. It covers all Singapore citizens and PRs for life." },
  { id: "pe-ratio", term: "P/E ratio", level: "reading-a-stock-page",
    def: "Share price ÷ profit per share over the last 12 months: roughly how many dollars investors pay for $1 of yearly profit. It isn't meaningful when a company is making a loss." },
  { id: "portfolio", term: "Portfolio", level: "diversification",
    def: "All the investments you hold, taken together." },
  { id: "premium", term: "Premium", level: "insurance-basics",
    def: "What you pay an insurer, monthly or yearly, to keep a policy active." },
  { id: "risk", term: "Risk and volatility", level: "risk-volatility",
    def: "Volatility is how much a price swings up and down. Riskier investments can grow more over time, but can also fall further and faster." },
  { id: "scam", term: "Scam red flags", level: "spotting-scams",
    def: "Guaranteed high returns, pressure to act fast, requests for passwords or one-time codes, and contact out of the blue. Check with ScamShield or call 1799 if unsure." },
  { id: "share", term: "Share (stock)", level: "what-is-a-stock",
    def: "A small piece of ownership in a company. If the company grows, the share can become worth more; if it struggles, the price can fall." },
  { id: "sinking-fund", term: "Sinking fund", level: "big-purchases",
    def: "A separate savings pot for one planned expense, like a holiday or a laptop. Divide the cost by the months you have and save that each month." },
  { id: "srs", term: "SRS (Supplementary Retirement Scheme)", level: "srs",
    def: "A voluntary retirement savings scheme on top of CPF. Contributions lower your income tax, and withdrawals are meant for retirement." },
  { id: "ssb", term: "Singapore Savings Bonds (SSB)", level: "tbills-ssbs",
    def: "Government-backed savings bonds that can last up to 10 years. You can cash out in any month with no penalty, and interest steps up the longer you hold." },
  { id: "take-home-pay", term: "Take-home pay", level: "payslip",
    def: "What actually reaches your bank after deductions like your CPF contribution. Always budget with this, not your gross salary." },
  { id: "t-bill", term: "Treasury bill (T-bill)", level: "tbills-ssbs",
    def: "A short-term government bond lasting 6 months or 1 year, sold by auction at a discount. You get the full face value back at maturity." },
  { id: "ticker", term: "Ticker symbol", level: "what-is-a-stock",
    def: "The short code a stock or fund trades under, like AAPL for Apple or SPY for an S&P 500 ETF." },
];

// ===== Draw the list =====
const listEl = document.getElementById("glossary-list");
const searchEl = document.getElementById("glossary-search");
const emptyEl = document.getElementById("glossary-empty");

function levelTitle(id) {
  const lesson = typeof LESSONS !== "undefined" ? LESSONS.find((l) => l.id === id) : null;
  return lesson ? lesson.title : null;
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderGlossary(query) {
  const q = query.trim().toLowerCase();
  const terms = GLOSSARY
    .filter((t) => !q || t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q))
    .sort((a, b) => a.term.localeCompare(b.term));

  emptyEl.hidden = terms.length > 0;

  listEl.innerHTML = terms.map((t) => {
    const title = t.level ? levelTitle(t.level) : null;
    const link = title
      ? `<a class="glossary-link" href="lesson.html?id=${t.level}">Learn more: ${escapeHtml(title)} →</a>`
      : "";
    return `
      <div class="card glossary-item" id="${t.id}">
        <dt>${escapeHtml(t.term)}</dt>
        <dd>
          <p>${escapeHtml(t.def)}</p>
          ${link}
        </dd>
      </div>`;
  }).join("");
}

// Highlight the term in the address (glossary.html#beta) and scroll to it
function highlightFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) return;
  const item = document.getElementById(id);
  if (!item) return;
  document.querySelectorAll(".glossary-item.highlight").forEach((el) => el.classList.remove("highlight"));
  item.classList.add("highlight");
  item.scrollIntoView({ block: "center" });
}

searchEl.addEventListener("input", () => renderGlossary(searchEl.value));
window.addEventListener("hashchange", highlightFromHash);

renderGlossary("");
highlightFromHash();
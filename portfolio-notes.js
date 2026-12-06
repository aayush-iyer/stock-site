// ===== Notes on your practice portfolio: plain-language observations, never buy/sell advice =====
// Looks at how the practice money is spread (one stock, one industry, no funds, mostly cash) and at habits
// (lots of trades in a week). Each note links to the level that explains the idea.
// Industry comes from Finnhub's company profile (finnhubIndustry); funds are spotted by a short list of well-known
// ETFs or Finnhub search type "ETP". Looked-up details are kept in memory only while the page is open.

const NOTE_FUNDS = new Set(["SPY", "VOO", "IVV", "QQQ", "VTI", "VT", "VXUS", "VEA", "VWO", "BND", "SCHD", "DIA", "IWM", "GLD"]);
const noteDetails = {};   // symbol → { industry, isFund }

async function holdingDetails(symbol) {
  if (noteDetails[symbol]) return noteDetails[symbol];
  let details = { industry: "", isFund: NOTE_FUNDS.has(symbol) };
  if (!details.isFund) {
    try {
      const profile = await getJSON(`${API}/finnhub/stock/profile2?symbol=${encodeURIComponent(symbol)}`);
      details.industry = (profile && profile.finnhubIndustry) || "";
      if (!details.industry) {
        // No company profile: often a fund. Check the search type.
        const data = await getJSON(`${API}/finnhub/search?q=${encodeURIComponent(symbol)}&exchange=US`);
        const match = ((data && data.result) || []).find((r) => r.symbol === symbol);
        details.isFund = !!match && match.type === "ETP";
      }
    } catch {
      // Couldn't look it up: leave it out of the industry and fund notes
    }
  }
  noteDetails[symbol] = details;
  return details;
}

const pct = (part, whole) => Math.round((part / whole) * 100);

// Work out the notes. Returns [{ tone: "watch" | "good" | "info", text, link, label }]
function buildPortfolioNotes(account, prices, details) {
  const notes = [];
  const symbols = Object.keys(account.holdings);
  const values = symbols.map((symbol) => {
    const h = account.holdings[symbol];
    return { symbol, value: h.shares * (prices[symbol] ?? h.cost / h.shares), ...details[symbol] };
  }).sort((a, b) => b.value - a.value);
  const invested = values.reduce((sum, v) => sum + v.value, 0);
  const total = invested + account.cash;

  if (!symbols.length || invested <= 0) {
    notes.push({ tone: "info", text: "All cash for now. Once you make a practice trade, notes about how your money is spread will appear here.",
      link: "lesson.html?id=diversification", label: "Level: Don't put all your eggs in one basket" });
    return notes;
  }

  const biggest = values[0];
  const funds = values.filter((v) => v.isFund);

  // 1. Concentration in one holding
  if (values.length === 1) {
    notes.push(biggest.isFund
      ? { tone: "info", text: `All your invested money is in one fund (${biggest.symbol}). A fund holds many companies, so it's already spread out, but it's worth knowing what it invests in.`,
          link: "lesson.html?id=etfs-index-funds", label: "Level: ETFs and index funds" }
      : { tone: "watch", text: `Everything you've invested is in one company (${biggest.symbol}). If it has a bad day, so does your whole portfolio.`,
          link: "lesson.html?id=diversification", label: "Level: Don't put all your eggs in one basket" });
  } else if (!biggest.isFund && biggest.value / invested > 0.5) {
    notes.push({ tone: "watch", text: `${pct(biggest.value, invested)}% of your invested money is in one company (${biggest.symbol}). That's concentrated: its ups and downs drive your whole portfolio.`,
      link: "lesson.html?id=diversification", label: "Level: Don't put all your eggs in one basket" });
  }

  // 2. Concentration in one industry (companies only; funds hold many industries)
  const byIndustry = {};
  values.filter((v) => !v.isFund && v.industry).forEach((v) => { byIndustry[v.industry] = (byIndustry[v.industry] || 0) + v.value; });
  const industries = Object.entries(byIndustry).sort((a, b) => b[1] - a[1]);
  const companyCount = values.filter((v) => !v.isFund).length;
  if (companyCount >= 2 && industries.length && industries[0][1] / invested >= 0.7) {
    notes.push({ tone: "watch", text: `${pct(industries[0][1], invested)}% of your invested money is in one industry (${industries[0][0]}). Companies in the same industry often rise and fall together, so owning several of them is less spread out than it looks.`,
      link: "lesson.html?id=diversification", label: "Level: Don't put all your eggs in one basket" });
  }

  // 3. No funds yet
  if (!funds.length) {
    notes.push({ tone: "info", text: "You don't have any funds yet, only individual companies. Funds like ETFs spread money across many companies in one go, which is one way people diversify.",
      link: "lesson.html?id=etfs-index-funds", label: "Level: ETFs and index funds" });
  }

  // 4. Mostly cash
  if (account.cash / total > 0.8) {
    notes.push({ tone: "info", text: `${pct(account.cash, total)}% of your practice money is still cash. That's fine while you learn. Many investors put money in bit by bit over time instead of all at once.`,
      link: "lesson.html?id=dca", label: "Level: Regular investing (DCA)" });
  }

  // 5. Lots of trades in the last 7 days
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const recentTrades = account.trades.filter((t) => new Date(t.time).getTime() >= weekAgo).length;
  if (recentTrades >= 10) {
    notes.push({ tone: "watch", text: `You made ${recentTrades} trades in the last 7 days. Trading often can turn investing into guessing, and in real life every trade can cost fees. Patience usually beats activity.`,
      link: "lesson.html?id=investing-not-gambling", label: "Level: Investing, trading or gambling?" });
  }

  // 6. Nicely spread
  const noBigOne = biggest.value / invested <= 0.3;
  if (noBigOne && (values.length >= 5 && industries.length >= 3 || funds.length && values.length >= 2) && !notes.some((n) => n.tone === "watch")) {
    notes.unshift({ tone: "good", text: `Your money is spread across ${values.length} holdings, with no single one over ${pct(biggest.value, invested)}% of what you've invested. That's diversification at work.`,
      link: "lesson.html?id=risk-volatility", label: "Level: Risk, ups and downs" });
  }

  if (!notes.length) {
    notes.push({ tone: "good", text: "Nothing stands out. Keep an eye on how your money is spread as you add more." });
  }
  return notes;
}

const NOTE_ICONS = { watch: "⚠", good: "✓", info: "ℹ" };
const NOTE_LABELS = { watch: "Worth a look", good: "Good habit", info: "Good to know" };
let notesRun = 0;   // ignore older lookups if the page refreshes while one is still running

async function showPortfolioNotes(account, prices) {
  const list = document.querySelector("#notes-list");
  if (!list) return;
  const run = ++notesRun;
  const symbols = Object.keys(account.holdings);
  const details = {};
  await Promise.all(symbols.map(async (s) => { details[s] = await holdingDetails(s); }));
  if (run !== notesRun) return;

  list.innerHTML = "";
  buildPortfolioNotes(account, prices, details).forEach((n) => {
    const li = document.createElement("li");
    li.className = `portfolio-note note-${n.tone}`;
    li.innerHTML = `<span class="note-icon" aria-hidden="true">${NOTE_ICONS[n.tone]}</span>
      <div><p class="note-kind">${NOTE_LABELS[n.tone]}</p><p class="note-text"></p>${n.link ? `<a class="card-link" href="${n.link}"></a>` : ""}</div>`;
    li.querySelector(".note-text").textContent = n.text;
    if (n.link) li.querySelector("a").textContent = `${n.label} →`;
    list.append(li);
  });
}

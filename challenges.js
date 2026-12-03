// ===== Challenges: habit-based goals that reward investing sensibly, not gambling =====
// Every challenge is checked automatically from data the site already saves:
// Learn progress (lessons.js), the practice account (portfolio.js) and pinned stocks (pins.js).
// Once earned, a badge is kept in "challengeProgress" ({ id: date earned }), even if you reset your portfolio.

const CHALLENGE_KEY = "challengeProgress";

const CHALLENGE_GROUPS = [
  { id: "learning",  name: "Learning",          icon: "📚", blurb: "Build your knowledge, one level at a time." },
  { id: "investing", name: "Investing habits",  icon: "🌱", blurb: "Habits that real long-term investors use." },
  { id: "exploring", name: "Exploring",         icon: "🧭", blurb: "Get to know the site." },
];

// Sectors for the popular stocks on the Markets page (ETFs aren't a sector: they hold many companies)
const STOCK_SECTORS = {
  AAPL: "Tech", MSFT: "Tech", NVDA: "Tech", GOOGL: "Tech", META: "Tech",
  AMZN: "Consumer", TSLA: "Consumer", KO: "Consumer",
  JPM: "Finance", V: "Finance",
  LLY: "Healthcare", JNJ: "Healthcare",
  XOM: "Energy",
};
const INDEX_ETFS = ["SPY", "VOO", "VTI", "QQQ"];

// ===== Helpers that read your data =====
const DAY_MS = 24 * 60 * 60 * 1000;

function passedLevels() {
  return LESSONS.filter((lesson) => starsEarned(lesson.id) > 0);
}

// Symbols you hold right now (ignores tiny leftovers below 0.0001 shares)
function heldSymbols(account) {
  return Object.keys(account.holdings).filter((symbol) => account.holdings[symbol].shares >= 0.0001);
}

// Start of the week (Monday, local time) a date falls in, as "YYYY-MM-DD"
function weekKey(isoTime) {
  const d = new Date(isoTime);
  const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7));
  return `${monday.getFullYear()}-${monday.getMonth() + 1}-${monday.getDate()}`;
}

// For each investment you still hold, when did you start holding it (since you last owned none)?
function holdingStarts(account) {
  const shares = {};
  const start = {};
  [...account.trades].reverse().forEach((trade) => {   // trades are newest first, so go oldest → newest
    const before = shares[trade.symbol] || 0;
    const after = trade.side === "buy" ? before + trade.shares : before - trade.shares;
    if (before < 0.0001 && after >= 0.0001) start[trade.symbol] = trade.time;
    if (after < 0.0001) delete start[trade.symbol];
    shares[trade.symbol] = Math.max(after, 0);
  });
  return start;
}

// ===== The challenges =====
// check() returns { current, target } and optionally a hint; done = current >= target
const CHALLENGES = [
  // --- Learning ---
  { id: "first-steps", group: "learning", name: "First steps", xp: 25,
    goal: "Pass your first level.",
    check: () => ({ current: passedLevels().length, target: 1 }) },

  { id: "bookworm", group: "learning", name: "Bookworm", xp: 50,
    goal: "Pass 5 levels.",
    check: () => ({ current: passedLevels().length, target: 5 }) },

  { id: "world-explorer", group: "learning", name: "World explorer", xp: 75,
    goal: "Pass at least one level in all 7 worlds.",
    check: () => ({ current: new Set(passedLevels().map((l) => l.world)).size, target: WORLDS.length }) },

  { id: "perfectionist", group: "learning", name: "Perfectionist", xp: 50,
    goal: "Get 3 stars on 3 levels.",
    check: () => ({ current: LESSONS.filter((l) => starsEarned(l.id) === 3).length, target: 3 }) },

  { id: "world-champion", group: "learning", name: "World champion", xp: 75,
    goal: "Pass every level in one world.",
    check: () => {
      // Show the world you're closest to finishing
      const best = WORLDS.map((world) => {
        const levels = LESSONS.filter((l) => l.world === world.id);
        return { world, current: levels.filter((l) => starsEarned(l.id) > 0).length, target: levels.length };
      }).sort((a, b) => b.current / b.target - a.current / a.target)[0];
      return { current: best.current, target: best.target, hint: best.current > 0 ? `Closest: ${best.world.name}` : "" };
    } },

  { id: "graduate", group: "learning", name: "Graduate", xp: 150,
    goal: "Pass all 38 levels.",
    check: () => ({ current: passedLevels().length, target: LESSONS.length }) },

  // --- Investing habits ---
  { id: "first-trade", group: "investing", name: "First trade", xp: 25,
    goal: "Make your first practice buy.",
    check: (account) => ({ current: account.trades.some((t) => t.side === "buy") ? 1 : 0, target: 1 }) },

  { id: "own-the-market", group: "investing", name: "Own the market", xp: 50,
    goal: "Hold an index ETF: SPY, VOO, VTI or QQQ.",
    check: (account) => ({ current: heldSymbols(account).some((s) => INDEX_ETFS.includes(s)) ? 1 : 0, target: 1 }) },

  { id: "spread-it-out", group: "investing", name: "Spread it out", xp: 50,
    goal: "Hold 5 different stocks or funds at the same time.",
    check: (account) => ({ current: heldSymbols(account).length, target: 5 }) },

  { id: "across-industries", group: "investing", name: "Across industries", xp: 50,
    goal: "Hold stocks from 3 different sectors, like Tech, Healthcare and Energy.",
    check: (account) => ({
      current: new Set(heldSymbols(account).map((s) => STOCK_SECTORS[s]).filter(Boolean)).size,
      target: 3,
    }) },

  { id: "balanced", group: "investing", name: "Balanced", xp: 75,
    goal: "Hold 4 or more investments, with none over 40% of what you've invested.",
    check: (account) => {
      const held = heldSymbols(account);
      const invested = held.reduce((sum, s) => sum + account.holdings[s].cost, 0);
      const biggest = held.reduce((max, s) => Math.max(max, account.holdings[s].cost), 0);
      const biggestShare = invested > 0 ? biggest / invested : 0;
      const count = Math.min(held.length, 4);
      if (held.length >= 4 && biggestShare > 0.4) {
        return { current: 3, target: 4, hint: `Your biggest holding is ${Math.round(biggestShare * 100)}% of what you've invested` };
      }
      return { current: count, target: 4 };
    } },

  { id: "steady-investor", group: "investing", name: "Steady investor", xp: 75,
    goal: "Buy in 4 different weeks. Investing regularly is called dollar-cost averaging.",
    check: (account) => ({
      current: new Set(account.trades.filter((t) => t.side === "buy").map((t) => weekKey(t.time))).size,
      target: 4,
    }) },

  { id: "patient-holder", group: "investing", name: "Patient holder", xp: 100,
    goal: "Keep one investment for 30 days without selling all of it.",
    check: (account) => {
      const now = Date.now();
      const starts = Object.values(holdingStarts(account));
      const longest = starts.reduce((max, time) => Math.max(max, Math.floor((now - new Date(time)) / DAY_MS)), 0);
      return { current: longest, target: 30, unit: "days" };
    } },

  // --- Exploring ---
  { id: "watchlist", group: "exploring", name: "Watchlist", xp: 25,
    goal: "Pin 3 stocks to your dashboard.",
    check: () => ({ current: getPins().length, target: 3 }) },
];

// ===== Earned badges =====
function getEarned() {
  try {
    const saved = JSON.parse(localStorage.getItem(CHALLENGE_KEY));
    return saved && typeof saved === "object" ? saved : {};
  } catch (error) {
    return {};
  }
}

// Check every challenge. Newly completed ones are saved (with the date) and returned in "newlyEarned".
function checkChallenges() {
  const account = getAccount();
  const earned = getEarned();
  const newlyEarned = [];

  const results = CHALLENGES.map((challenge) => {
    const result = challenge.check(account);
    const doneNow = result.current >= result.target;
    if (doneNow && !earned[challenge.id]) {
      earned[challenge.id] = new Date().toISOString();
      newlyEarned.push(challenge);
    }
    const done = Boolean(earned[challenge.id]);
    // A kept badge shows as complete even if your data has changed since (e.g. after a portfolio reset)
    return { challenge, ...result, current: done ? result.target : Math.min(result.current, result.target), done, earnedAt: earned[challenge.id] };
  });

  if (newlyEarned.length) {
    localStorage.setItem(CHALLENGE_KEY, JSON.stringify(earned));
    window.dispatchEvent(new CustomEvent("challengechange"));
  }
  return { results, newlyEarned };
}

function challengeXP() {
  const earned = getEarned();
  return CHALLENGES.reduce((sum, challenge) => sum + (earned[challenge.id] ? challenge.xp : 0), 0);
}

// ===== Investor levels: all your XP (Learn levels + badges) adds up to a level =====
const LEVELS = [
  { level: 1, name: "Beginner",        xp: 0 },
  { level: 2, name: "Saver",           xp: 100 },
  { level: 3, name: "Planner",         xp: 300 },
  { level: 4, name: "Investor",        xp: 600 },
  { level: 5, name: "Strategist",      xp: 1000 },
  { level: 6, name: "Master Investor", xp: 1600 },
];

function allXP() {
  return totalXP() + challengeXP();
}

// Your level for an XP total, plus how far you are towards the next one
function levelFor(xp) {
  const current = [...LEVELS].reverse().find((l) => xp >= l.xp);
  const next = LEVELS.find((l) => l.xp > xp) || null;
  const progress = next ? (xp - current.xp) / (next.xp - current.xp) : 1;
  return { ...current, next, progress };
}
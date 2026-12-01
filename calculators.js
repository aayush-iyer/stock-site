// ===== Calculators: see the maths from the Learn levels with your own numbers =====
// All amounts are in SGD. Returns are examples you choose, never a promise.

const sgd = new Intl.NumberFormat("en-SG", { style: "currency", currency: "SGD", maximumFractionDigits: 0 });
const money = (value) => sgd.format(Math.round(value));

// Read a number box, keeping it inside its min/max. Empty or invalid → the fallback.
function readNumber(id, fallback) {
  const input = document.getElementById(id);
  const value = parseFloat(input.value);
  if (!Number.isFinite(value)) return fallback;
  const min = parseFloat(input.min);
  const max = parseFloat(input.max);
  return Math.min(Math.max(value, Number.isFinite(min) ? min : value), Number.isFinite(max) ? max : value);
}

function chartColours() {
  const css = getComputedStyle(document.documentElement);
  const colour = (name) => css.getPropertyValue(name).trim();
  return { colour, gold: colour("--gold"), muted: colour("--text-muted"), border: colour("--border"), raised: colour("--surface-raised"), text: colour("--text") };
}

// ===== 1. Compound interest / regular investing =====
// Grows month by month: last month's balance earns 1/12 of the yearly return, then this month's top-up goes in.
function growth(start, monthly, yearlyReturn, years) {
  const rate = yearlyReturn / 100 / 12;
  let balance = start;
  let paidIn = start;
  const rows = [{ year: 0, paidIn, balance }];
  for (let month = 1; month <= years * 12; month++) {
    balance = balance * (1 + rate) + monthly;
    paidIn += monthly;
    if (month % 12 === 0) rows.push({ year: month / 12, paidIn, balance });
  }
  return rows;
}

let compoundChart = null;

function updateCompound() {
  const start = readNumber("cg-start", 0);
  const monthly = readNumber("cg-monthly", 0);
  const yearlyReturn = readNumber("cg-return", 0);
  const years = Math.round(readNumber("cg-years", 1));

  const rows = growth(start, monthly, yearlyReturn, years);
  const last = rows[rows.length - 1];
  const gain = last.balance - last.paidIn;

  document.getElementById("cg-final").textContent = money(last.balance);
  document.getElementById("cg-paid").textContent = money(last.paidIn);
  document.getElementById("cg-gain").textContent = money(gain);
  document.getElementById("cg-gain").classList.toggle("up", gain >= 0);
  document.getElementById("cg-gain").classList.toggle("down", gain < 0);

  // Same plan, started 10 years later (only shown when there's time for it)
  const lateNote = document.getElementById("cg-late");
  if (years > 10) {
    const late = growth(start, monthly, yearlyReturn, years - 10);
    const lateEnd = late[late.length - 1].balance;
    lateNote.textContent = `Start the same plan 10 years later and you'd end with about ${money(lateEnd)}, ${money(last.balance - lateEnd)} less.`;
    lateNote.hidden = false;
  } else {
    lateNote.hidden = true;
  }

  drawCompoundChart(rows);
}

function drawCompoundChart(rows) {
  const c = chartColours();
  const data = rows.slice(1);   // year 1 onwards

  if (compoundChart) compoundChart.destroy();
  compoundChart = new Chart(document.getElementById("cg-chart"), {
    type: "bar",
    data: {
      labels: data.map((r) => `Year ${r.year}`),
      datasets: [
        { label: "Money you put in", data: data.map((r) => r.paidIn), backgroundColor: c.muted, borderRadius: 3 },
        { label: "Growth", data: data.map((r) => Math.max(r.balance - r.paidIn, 0)), backgroundColor: c.gold, borderRadius: 3 },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { labels: { color: c.text, boxWidth: 12 } },
        tooltip: {
          backgroundColor: c.raised,
          borderColor: c.gold,
          borderWidth: 1,
          padding: 10,
          cornerRadius: 10,
          titleColor: c.gold,
          bodyColor: c.text,
          callbacks: {
            label: (item) => `${item.dataset.label}: ${money(item.parsed.y)}`,
            footer: (items) => `Total: ${money(data[items[0].dataIndex].balance)}`,
          },
        },
      },
      scales: {
        x: { stacked: true, grid: { display: false }, ticks: { color: c.muted, maxRotation: 0, autoSkip: true, maxTicksLimit: 10 } },
        y: { stacked: true, grid: { color: c.border }, ticks: { color: c.muted, callback: (value) => money(value) } },
      },
    },
  });
}

document.getElementById("compound-form").addEventListener("input", updateCompound);
window.addEventListener("themechange", updateCompound);
updateCompound();

// ===== 2. Goal planner =====
// How much to save each month (at the end of each month) to reach a goal, given what you've already saved.
// Uses the same monthly growth as the compound calculator, so the two always agree.
function monthlyNeeded(goal, saved, yearlyReturn, years) {
  const months = years * 12;
  const rate = yearlyReturn / 100 / 12;
  if (rate === 0) return (goal - saved) / months;
  const grow = Math.pow(1 + rate, months);
  return (goal - saved * grow) * rate / (grow - 1);
}

function updateGoal() {
  const goal = readNumber("gp-goal", 0);
  const saved = readNumber("gp-saved", 0);
  const yearlyReturn = readNumber("gp-return", 0);
  const years = Math.round(readNumber("gp-years", 1));

  const monthly = monthlyNeeded(goal, saved, yearlyReturn, years);
  const cashMonthly = monthlyNeeded(goal, saved, 0, years);
  const monthlyEl = document.getElementById("gp-monthly");
  const paidEl = document.getElementById("gp-paid");
  const growthEl = document.getElementById("gp-growth");
  const note = document.getElementById("gp-note");

  if (monthly <= 0) {
    // Already enough: what you've saved will reach the goal on its own
    const rows = growth(saved, 0, yearlyReturn, years);
    monthlyEl.textContent = money(0);
    paidEl.textContent = money(saved);
    growthEl.textContent = money(Math.max(rows[rows.length - 1].balance - saved, 0));
    note.textContent = `Good news: what you've already saved should reach ${money(goal)} on its own at this return.`;
    return;
  }

  const paidIn = saved + monthly * years * 12;
  monthlyEl.textContent = money(monthly);
  paidEl.textContent = money(paidIn);
  growthEl.textContent = money(Math.max(goal - paidIn, 0));

  note.textContent = yearlyReturn > 0
    ? `Keeping it all in cash at 0%, you'd need about ${money(cashMonthly)} a month instead, ${money(cashMonthly - monthly)} more.`
    : "At 0% the goal is simply split evenly over the months. Try a small return to see how growth helps.";
}

document.getElementById("goal-form").addEventListener("input", updateGoal);
updateGoal();

// ===== 3. Fee impact =====
// A yearly fee is taken off the return, so the money grows at (return − fee) instead.
let feeChart = null;

function updateFee() {
  const start = readNumber("fi-start", 0);
  const monthly = readNumber("fi-monthly", 0);
  const yearlyReturn = readNumber("fi-return", 0);
  const years = Math.round(readNumber("fi-years", 1));
  const feeA = readNumber("fi-fee-low", 0);
  const feeB = readNumber("fi-fee-high", 0);
  const lowFee = Math.min(feeA, feeB);
  const highFee = Math.max(feeA, feeB);

  const lowRows = growth(start, monthly, yearlyReturn - lowFee, years);
  const highRows = growth(start, monthly, yearlyReturn - highFee, years);
  const lowEnd = lowRows[lowRows.length - 1].balance;
  const highEnd = highRows[highRows.length - 1].balance;
  const paidIn = lowRows[lowRows.length - 1].paidIn;
  const cost = lowEnd - highEnd;

  document.getElementById("fi-low-label").textContent = `With a ${lowFee}% fee`;
  document.getElementById("fi-high-label").textContent = `With a ${highFee}% fee`;
  document.getElementById("fi-low").textContent = money(lowEnd);
  document.getElementById("fi-high").textContent = money(highEnd);
  document.getElementById("fi-cost").textContent = money(cost);

  document.getElementById("fi-note").textContent = cost > 0 && lowEnd > 0
    ? `That's ${Math.round((cost / lowEnd) * 100)}% less money at the end, from the same ${money(paidIn)} put in.`
    : "Set two different fees to see the gap.";

  drawFeeChart(lowRows, highRows, lowFee, highFee);
}

function drawFeeChart(lowRows, highRows, lowFee, highFee) {
  const c = chartColours();

  if (feeChart) feeChart.destroy();
  feeChart = new Chart(document.getElementById("fi-chart"), {
    type: "line",
    data: {
      labels: lowRows.map((r) => (r.year === 0 ? "Start" : `Year ${r.year}`)),
      datasets: [
        { label: `${lowFee}% fee`, data: lowRows.map((r) => r.balance), borderColor: c.gold, backgroundColor: c.gold, borderWidth: 2, pointRadius: 0, tension: 0.25 },
        { label: `${highFee}% fee`, data: highRows.map((r) => r.balance), borderColor: c.muted, backgroundColor: c.muted, borderWidth: 2, borderDash: [6, 4], pointRadius: 0, tension: 0.25 },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { labels: { color: c.text, boxWidth: 12 } },
        tooltip: {
          backgroundColor: c.raised,
          borderColor: c.gold,
          borderWidth: 1,
          padding: 10,
          cornerRadius: 10,
          titleColor: c.gold,
          bodyColor: c.text,
          callbacks: { label: (item) => `${item.dataset.label}: ${money(item.parsed.y)}` },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.muted, maxRotation: 0, autoSkip: true, maxTicksLimit: 8 } },
        y: { grid: { color: c.border }, ticks: { color: c.muted, callback: (value) => money(value) } },
      },
    },
  });
}

document.getElementById("fee-form").addEventListener("input", updateFee);
window.addEventListener("themechange", updateFee);
updateFee();
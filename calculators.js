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

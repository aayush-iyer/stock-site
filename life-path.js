// ===== Life path: a choose-your-path money story from age 19 to 30 =====
// Needs lessons.js (for level titles). Nothing is saved; the story restarts on reload.
// Facts come only from levels that were already checked against official sources (see each scene's "learn" links):
//   NS allowance $715 + $300 (ns-money, OneNS); CPF 20% employee rate, $2,500 → $2,000 take-home (first-job,
//   MoneySense); card interest ~27% a year, minimum 3% or $50 (credit-cards); emergency fund 3–6 months of expenses
//   (emergency-fund, MoneySense); a 90% meme-coin fall (crypto-risky); a 34% market fall in 2020 (risk-volatility);
//   government officials never ask you to transfer money, ScamShield 1799 (spotting-scams).
// Everything else (spending, the imaginary fund's 5% a year, the hot stock's 60% fall, the 2-year recovery) is a
// made-up illustration, labelled as such on the page. All money is worked out by the simulation below, never by hand.

const LP = {
  CARD_RATE: 0.27,               // a year (credit-cards level: "around 27–28%")
  MIN_PCT: 0.03, MIN_FLOOR: 50,  // minimum payment: 3% or $50, whichever is higher
  EXPENSES: 1600,                // made-up monthly spending once working ($2,000 take-home)
  EF_MONTHS: 3,                  // MoneySense: at least 3 to 6 months
  FUND_GROWTH: 1.05,             // imaginary fund: 5% a year in normal times (illustration only)
  CRASH_MONTH: 84,               // age 26
  CRASH_FALL: 0.34,              // like the 2020 US market fall
  RECOVERY_MONTHS: 24,           // back to the pre-crash price after 2 years (illustration only)
  ALLOWANCE_MONTHS: 20,          // NS or part-time job: 20 months of saving
  INVEST_MONTHLY: 300,
};
LP.EF_TARGET = LP.EXPENSES * LP.EF_MONTHS;   // $4,800

const lpRoot = document.querySelector("#life-root");
let S = null;        // the player's state
let sceneIndex = 0;

function lpMoney(n) {
  const v = Math.round(n);
  return `${v < 0 ? "−" : ""}$${Math.abs(v).toLocaleString("en-SG")}`;
}

function lpEsc(text) {
  return String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function freshState() {
  return {
    path: null, m: 0, cash: 0, units: 0, price: 1, hotStock: 0, debt: 0,
    monthlySave: 0, payMinOnly: false, investPlan: "none", joblessUntil: -1,
    habits: {}, notes: {}
  };
}

function lpAge(m) {
  const years = 19 + Math.floor(m / 12);
  return years;
}

function fundValue() { return S.units * S.price; }
function investedValue() { return fundValue() + S.hotStock; }

// ===== The simulation: move time forward one month at a time =====
function stepMonth() {
  // Prices of the imaginary fund
  if (S.m >= LP.CRASH_MONTH && S.m < LP.CRASH_MONTH + LP.RECOVERY_MONTHS) {
    S.price *= Math.pow(1 / (1 - LP.CRASH_FALL), 1 / LP.RECOVERY_MONTHS);
  } else {
    S.price *= Math.pow(LP.FUND_GROWTH, 1 / 12);
  }

  const jobless = S.m < S.joblessUntil;
  let pot = jobless ? 0 : S.monthlySave;   // money left over this month after spending

  // Card debt: interest first, then a payment
  if (S.debt > 0.005) {
    S.debt *= 1 + LP.CARD_RATE / 12;
    if (!jobless) {
      let pay = S.payMinOnly ? Math.max(S.debt * LP.MIN_PCT, LP.MIN_FLOOR) : pot;   // minimum, or everything spare
      pay = Math.min(pay, S.debt);
      const fromPot = Math.min(pay, pot);
      pot -= fromPot;
      const fromCash = Math.min(pay - fromPot, S.cash);
      S.cash -= fromCash;
      S.debt -= fromPot + fromCash;
    }
  } else {
    S.debt = 0;
  }

  // Saving and investing what's left
  if (pot > 0) {
    if (S.investPlan === "regular" && S.cash >= LP.EF_TARGET) {
      const inv = Math.min(LP.INVEST_MONTHLY, pot);
      S.units += inv / S.price;
      S.cash += pot - inv;
    } else {
      S.cash += pot;
    }
  }

  S.m++;
  if (S.m === LP.ALLOWANCE_MONTHS) S.monthlySave = 0;            // NS or the part-time job ends
  if (S.m === LP.CRASH_MONTH) S.price *= 1 - LP.CRASH_FALL;       // the crash
}

function advanceTo(month) {
  while (S.m < month) stepMonth();
}

// ===== Helpers for scene text =====
function learnLinks(ids) {
  const items = ids.map((id) => {
    const lesson = LESSONS.find((l) => l.id === id);
    return lesson ? `<a class="card-link" href="lesson.html?id=${id}">${lpEsc(lesson.title)} →</a>` : "";
  }).filter(Boolean);
  return items.length ? `<p class="life-learn"><span class="label">Learn more</span> ${items.join(" ")}</p>` : "";
}

// ===== The story =====
const SCENES = [
  {
    month: 0, title: "Your first steady money",
    story: () => `
      <p>You're 19. For the first time, money comes in every month. Which is closer to you?</p>`,
    choices: () => [
      { label: "🪖 Starting NS: a Private in the Infantry", apply() {
        S.path = "ns";
        return `<p>Your NS allowance is a <strong>$715</strong> rank allowance plus a <strong>$300</strong> vocation allowance: <strong>$1,015</strong> a month.</p>`;
      } },
      { label: "🎓 Studying, with a part-time job", apply() {
        S.path = "study";
        return `<p>You take home about <strong>$1,000</strong> a month from your part-time job (a made-up example).</p>`;
      } }
    ],
    learn: ["ns-money"]
  },
  {
    month: 0, title: "Pay day",
    story: () => `
      <p>${S.path === "ns" ? "Your allowance lands" : "Your pay lands"}. After food, transport and your phone bill, there's a few hundred dollars free each month. What's your plan for the next 20 months?</p>`,
    choices: () => [
      { label: "Move $200 to savings first, every pay day", apply() {
        S.monthlySave = 200; S.habits.saveFirst = true;
        return `<p>Saving first means it actually happens. <strong>$200 × 20 months = $4,000</strong>, before any interest.</p>`;
      } },
      { label: "Spend first, then save whatever's left", apply() {
        S.monthlySave = 30;
        return `<p>Most months, very little is left. Say about $30 a month: <strong>$600</strong> after 20 months.</p>`;
      } },
      { label: "Enjoy it all, it's my first real money", apply() {
        S.monthlySave = 0;
        return `<p>It's fun for now, but you'll reach 21 with <strong>no savings</strong>. A broken phone could become a debt.</p>`;
      } }
    ],
    learn: ["budgeting", "ns-money"]
  },
  {
    month: 24, title: "A friend's \"sure thing\"",
    story: () => `
      <p>You're 21 and have <strong>${lpMoney(S.cash)}</strong> saved. A friend adds you to a Telegram group: "This new coin is going to 10x. Get in before it's too late!" Everyone's posting screenshots of their gains.</p>`,
    choices: () => [
      { label: "Put in $1,000. Don't want to miss out", apply() {
        const amt = Math.min(1000, S.cash);
        S.cash -= amt * 0.9;
        S.notes.gamble = amt;
        return amt > 0
          ? `<p>The coin falls <strong>90%</strong>, as many meme coins do. Your ${lpMoney(amt)} is now <strong>${lpMoney(amt * 0.1)}</strong>.</p><p>It could have gone up, and that's the point: it was a gamble, not an investment. MAS warns crypto is highly risky and not suitable for most people.</p>`
          : `<p>You have nothing saved to put in, so you can't join. This time, that saved you: the coin falls 90%.</p>`;
      } },
      { label: "Put in $100 \"for fun\"", apply() {
        const amt = Math.min(100, S.cash);
        S.cash -= amt * 0.9;
        return `<p>The coin falls <strong>90%</strong>. You lose ${lpMoney(amt * 0.9)}. Keeping it small limited the damage, but it was still a gamble: it's money you could have kept.</p>`;
      } },
      { label: "Say no thanks", apply() {
        S.habits.noGamble = true;
        return `<p>The coin falls <strong>90%</strong> a few weeks later. "Get in before it's too late" and screenshots of gains are classic warning signs of hype, and often of scams.</p>`;
      } }
    ],
    learn: ["crypto-risky", "investing-not-gambling"]
  },
  {
    month: 36, title: "Your first full-time job",
    story: () => `
      <p>You're 22 and start your first job at <strong>$2,500</strong> a month. <strong>20%</strong> goes to your CPF first, so you take home <strong>$2,000</strong>. Your employer adds another $425 to your CPF on top.</p>
      <p>Your spending will be about <strong>${lpMoney(LP.EXPENSES)}</strong> a month. How will you save?</p>`,
    choices: () => [
      { label: "Set up an automatic transfer of $400 on pay day", apply() {
        S.monthlySave = 400; S.habits.automate = true;
        return `<p>That's 20% of your take-home pay, saved before you can spend it. You barely notice it's gone.</p>`;
      } },
      { label: "Save whatever's left at the end of the month", apply() {
        S.monthlySave = 100;
        return `<p>A new phone here, Grab rides there. Most months, about <strong>$100</strong> is left to save.</p>`;
      } }
    ],
    learn: ["first-job", "payslip"]
  },
  {
    month: 36, title: "A credit card offer",
    story: () => `
      <p>Your bank offers you a credit card with a sign-up gift. You've also been dreaming of a <strong>$2,000</strong> holiday.</p>`,
    choices: () => [
      { label: "Get the card, but only spend what I have and pay in full by GIRO", apply() {
        S.habits.cardFull = true;
        return `<p>Paid in full every month, a card costs you no interest. You save up for the holiday first.</p>`;
      } },
      { label: "Book the holiday on the card and pay the minimum", apply() {
        S.debt += 2000; S.payMinOnly = true;
        return `<p>The minimum is only 3% or $50, whichever is higher. But the rest is charged interest of about <strong>27% a year</strong>, so the debt shrinks very slowly. We'll see how it's going later.</p>`;
      } },
      { label: "No card for now", apply() {
        S.habits.cardFull = true;
        return `<p>Fine too. No card means no card debt. You save up for the holiday first.</p>`;
      } }
    ],
    learn: ["credit-cards", "good-bad-debt"]
  },
  {
    month: 48, title: "Time to invest?",
    story: () => `
      <p>You're 23, with <strong>${lpMoney(S.cash)}</strong> in savings${S.debt > 0 ? ` and <strong>${lpMoney(S.debt)}</strong> still on your credit card` : ""}. Three months of spending would be <strong>${lpMoney(LP.EF_TARGET)}</strong>.</p>
      <p>Colleagues keep talking about investing. A video says one company's shares are "about to explode".</p>`,
    choices: () => [
      { label: `${S.debt > 0 ? "Clear my card debt and build " : "Build "}${lpMoney(LP.EF_TARGET)} of emergency savings first, then invest $300 a month in a diversified fund`, apply() {
        S.investPlan = "regular"; S.habits.regular = true;
        const hadDebt = S.debt > 0;
        S.payMinOnly = false;   // all spare money goes to the 27% debt until it's gone
        const ready = S.cash >= LP.EF_TARGET;
        return `<p>${hadDebt ? "First, all your spare money goes to the card, because 27% interest beats any likely investment return. " : ""}${ready ? "Your emergency fund is already there, so " + (hadDebt ? "once the card is cleared, " : "") + "you start investing." : "Then your savings build the emergency fund. Once it reaches " + lpMoney(LP.EF_TARGET) + ", $300 a month goes into the fund automatically."}</p><p>The fund here is imaginary: thousands of companies in one, growing about 5% a year in normal times. Real funds go up and down, and nothing is guaranteed.</p>`;
      } },
      { label: "Put all my savings into that one company", apply() {
        const amt = S.cash;
        S.cash = 0; S.hotStock = amt * 0.4;
        S.notes.hotStock = amt;
        return amt > 0
          ? `<p>A few months later the company has a bad year and its shares fall <strong>60%</strong>. Your ${lpMoney(amt)} is now <strong>${lpMoney(S.hotStock)}</strong>. Some single stocks recover, some never do. With everything in one, you can't tell which until it's too late.</p>`
          : `<p>You have nothing saved to put in. The shares later fall 60%.</p>`;
      } },
      { label: "Keep everything in the bank. Investing is too scary", apply() {
        return `<p>Your money is safe, but it grows slowly, and inflation eats away at what it can buy. You keep saving into your bank account.</p>`;
      } }
    ],
    learn: ["emergency-fund", "dca", "diversification"]
  },
  {
    month: 60, title: "Protecting yourself",
    story: () => `
      <p>You're 24. As a citizen, you already have <strong>MediShield Life</strong> for big hospital bills. A friend says you should "sort out insurance", but you're young and healthy.</p>`,
    choices: () => [
      { label: "Learn what I already have, then compare plans on compareFIRST before buying", apply() {
        S.habits.protected = true;
        return `<p>You check what's already covered, then compare options on the official comparison site. You buy only the cover you need. Term plans usually cost much less than whole life for the same protection.</p><p>We don't put a price on this, because premiums depend on the person and the plan.</p>`;
      } },
      { label: "Skip it. Nothing will happen to me", apply() {
        return `<p>Most years, nothing does. Insurance is for the rare big event that could wipe out your savings, and it's cheaper to get when you're young and healthy.</p>`;
      } }
    ],
    learn: ["insurance-basics", "insurance-how-much"]
  },
  {
    month: LP.CRASH_MONTH, title: "The market crashes",
    story: () => {
      const before = fundValue() / (1 - LP.CRASH_FALL);
      return investedValue() > 0.5
        ? `<p>You're 26. Bad news is everywhere: markets have fallen <strong>34%</strong>, like the US market did in early 2020.${S.units > 0 ? ` Your fund has dropped from about <strong>${lpMoney(before)}</strong> to <strong>${lpMoney(fundValue())}</strong>.` : ""}${S.hotStock > 0 ? " Your one company's shares are still down 60%." : ""}</p><p>What do you do?</p>`
        : `<p>You're 26. Markets have fallen <strong>34%</strong>, like the US market did in early 2020. You don't have any investments, so nothing changes for you, but you also can't benefit when prices recover.</p>`;
    },
    choices: () => (S.units > 0 ? [
      { label: "Stay calm and keep investing every month", apply() {
        S.habits.stayCalm = true;
        return `<p>Your $300 a month now buys more of the fund, because it's cheaper. In this story, prices take about 2 years to get back to where they were. Real recoveries can be faster or much slower.</p>`;
      } },
      { label: "Sell everything before it gets worse", apply() {
        const got = fundValue();
        S.cash += got; S.units = 0; S.investPlan = "none";
        return `<p>You sell for <strong>${lpMoney(got)}</strong> and lock in the loss. When prices recover, you're not in the fund to recover with them.</p>`;
      } },
      { label: "Keep what I have, but stop adding for now", apply() {
        S.habits.stayCalm = true; S.investPlan = "hold";
        return `<p>You don't lock in the loss, which is the most important thing. But you miss out on buying while prices are low. Your $300 goes to savings instead.</p>`;
      } }
    ] : []),
    auto: () => `<p>${S.hotStock > 0 ? "Your one company's shares don't recover. " : ""}Markets recover over the next 2 years in this story.</p>`,
    learn: ["risk-volatility", "brain-vs-market"]
  },
  {
    month: 96, title: "You lose your job",
    story: () => `
      <p>You're 27. Your company cuts jobs and yours is one of them. It takes <strong>3 months</strong> to find a new one, and you still need <strong>${lpMoney(LP.EF_TARGET)}</strong> to live on (3 × ${lpMoney(LP.EXPENSES)}).</p>
      <p>You have <strong>${lpMoney(S.cash)}</strong> in savings.</p>`,
    choices: () => {
      S.joblessUntil = 99;
      if (S.cash >= LP.EF_TARGET) return [];
      const short = LP.EF_TARGET - S.cash;
      const options = [];
      if (investedValue() > 0.5) {
        options.push({ label: `Sell investments to cover the ${lpMoney(short)} gap`, apply() {
          S.cash = 0;
          let need = short;
          const fromFund = Math.min(need, fundValue());
          if (fromFund > 0) { S.units -= fromFund / S.price; need -= fromFund; }
          const fromHot = Math.min(need, S.hotStock);
          S.hotStock -= fromHot; need -= fromHot;
          if (need > 0.005) S.debt += need;
          return `<p>You sell ${lpMoney(short - need)} of investments${need > 0.005 ? ` and put the last ${lpMoney(need)} on your credit card` : ""}. Selling while prices are still recovering hurts, which is why an emergency fund comes before investing.</p>`;
        } });
      }
      options.push({ label: `Put the ${lpMoney(short)} gap on my credit card`, apply() {
        S.cash = 0; S.debt += short;
        return `<p>You get by, but now owe <strong>${lpMoney(S.debt)}</strong> at about 27% a year. One bad month has turned into many.</p>`;
      } });
      return options;
    },
    auto: () => {
      S.cash -= LP.EF_TARGET; S.habits.emergency = true;
      return `<p>Your emergency fund covers all 3 months. It's stressful, but you don't borrow a cent or sell investments at a bad time. That's exactly what it's for. You start topping it back up as soon as you're working again.</p>`;
    },
    learn: ["emergency-fund"]
  },
  {
    month: 108, title: "A call from the \"police\"",
    story: () => `
      <p>You're 28. Your phone rings. "This is the police. Your bank account is linked to a money-laundering case. To protect your savings, transfer them to a safe account now. Don't tell anyone."</p>`,
    choices: () => [
      { label: "Hang up and call the ScamShield Helpline, 1799", apply() {
        S.habits.scamSafe = true;
        return `<p>Right call. Government officials, including the police, will <strong>never</strong> ask you to transfer money, and never tell you to keep it secret.</p>`;
      } },
      { label: "Transfer $3,000 to be safe", apply() {
        if (S.cash < 100) return `<p>It was a scam. You have no savings to send, so the "officer" tells you to use your credit card or take a loan. Luckily, you stop and call 1799 first. Next time, hang up straight away.</p>`;
        const lost = Math.min(3000, S.cash);
        S.cash -= lost;
        return `<p>It was a scam. You lose <strong>${lpMoney(lost)}</strong>. If this happens, call your bank immediately, then make a police report. Speed matters, but the money often can't be recovered.</p>`;
      } }
    ],
    learn: ["spotting-scams"]
  }
];
const END_MONTH = 132;   // age 30

const HABITS = [
  { id: "saveFirst", text: "Saved first on pay day", learn: "budgeting" },
  { id: "noGamble", text: "Said no to a hyped-up gamble", learn: "crypto-risky" },
  { id: "automate", text: "Automated saving at your first job", learn: "first-job" },
  { id: "cardFull", text: "Never carried credit card debt by choice", learn: "credit-cards" },
  { id: "regular", text: "Planned to invest regularly in something diversified, after an emergency fund", learn: "dca" },
  { id: "protected", text: "Checked and compared insurance", learn: "insurance-basics" },
  { id: "stayCalm", text: "Didn't panic-sell in the crash", learn: "risk-volatility" },
  { id: "emergency", text: "Had an emergency fund when it mattered", learn: "emergency-fund" },
  { id: "scamSafe", text: "Hung up on a scam call", learn: "spotting-scams" }
];

// ===== Drawing the screens =====
function statusBar() {
  return `
    <dl class="life-stats">
      <div><dt>Age</dt><dd>${lpAge(S.m)}</dd></div>
      <div><dt>Savings</dt><dd>${lpMoney(S.cash)}</dd></div>
      <div><dt>Investments</dt><dd>${lpMoney(investedValue())}</dd></div>
      <div><dt>Card debt</dt><dd class="${S.debt > 0.5 ? "down" : ""}">${lpMoney(S.debt)}</dd></div>
    </dl>`;
}

function show(html) {
  lpRoot.innerHTML = html;
  const heading = lpRoot.querySelector("h2");
  if (heading) heading.focus({ preventScroll: true });
  lpRoot.scrollIntoView({ block: "start", behavior: "auto" });
}

let currentChoices = [];

function showScene() {
  const scene = SCENES[sceneIndex];
  advanceTo(scene.month);
  const story = scene.story();
  currentChoices = scene.choices();
  const choicesHtml = currentChoices.length
    ? `<div class="quiz-options life-choices">${currentChoices.map((c, i) => `<button type="button" class="quiz-option" data-choice="${i}">${lpEsc(c.label)}</button>`).join("")}</div>`
    : `<div class="lesson-nav"><span></span><button type="button" class="btn-gold" data-action="auto">What happens? →</button></div>`;
  show(`
    <div class="lesson-top">
      <span class="level-number">Chapter ${sceneIndex + 1} of ${SCENES.length}</span>
    </div>
    ${statusBar()}
    <h2 class="lesson-title life-title" tabindex="-1">${lpEsc(scene.title)}</h2>
    <div class="lesson-body">${story}</div>
    ${choicesHtml}
    <div id="life-outcome" class="quiz-feedback" hidden aria-live="polite"></div>`);
}

function showOutcome(html, chosenIndex) {
  const scene = SCENES[sceneIndex];
  lpRoot.querySelectorAll("[data-choice]").forEach((btn) => {
    btn.disabled = true;
    if (Number(btn.dataset.choice) === chosenIndex) btn.classList.add("life-picked");
  });
  const autoBtn = lpRoot.querySelector("[data-action='auto']");
  if (autoBtn) autoBtn.closest(".lesson-nav").remove();
  const last = sceneIndex === SCENES.length - 1;
  const box = lpRoot.querySelector("#life-outcome");
  box.innerHTML = `
    <div class="lesson-body">${html}</div>
    ${learnLinks(scene.learn)}
    <button type="button" class="btn-gold" data-action="next">${last ? "See where you are at 30 →" : "Next chapter →"}</button>`;
  box.hidden = false;
  // Update the numbers shown at the top straight away
  const stats = lpRoot.querySelector(".life-stats");
  if (stats) stats.outerHTML = statusBar();
  box.querySelector("[data-action='next']").focus({ preventScroll: true });
}

function showEnd() {
  advanceTo(END_MONTH);
  const invested = investedValue();
  const net = S.cash + invested - S.debt;
  const kept = HABITS.filter((h) => S.habits[h.id]);
  const missed = HABITS.filter((h) => !S.habits[h.id]);
  const verdict = kept.length >= 8 ? "Steady builder. These habits will carry you a long way."
    : kept.length >= 5 ? "Good foundations. A couple of habits would make a big difference."
    : "You learned some lessons the hard way, which is exactly what practice is for.";
  show(`
    <div class="result">
      <p class="level-number">Life path · age 30</p>
      <h2 class="greeting" tabindex="-1">${kept.length} of ${HABITS.length} good habits</h2>
      <p class="result-score">${verdict}</p>
      ${statusBar()}
      <p class="life-net">Everything you own minus what you owe: <strong>${lpMoney(net)}</strong>${S.debt > 0.5 ? `, including <strong>${lpMoney(S.debt)}</strong> of card debt at about 27% a year` : ""}.</p>
      <div class="result-mission">
        <p class="label">Your habits</p>
        <ul class="life-habits">
          ${kept.map((h) => `<li class="life-kept"><span aria-hidden="true">✓</span> ${h.text}</li>`).join("")}
          ${missed.map((h) => {
            const lesson = LESSONS.find((l) => l.id === h.learn);
            return `<li class="life-missed"><span aria-hidden="true">○</span> <span class="sr-only">Missed: </span>${h.text}${lesson ? ` · <a class="card-link" href="lesson.html?id=${h.learn}">${lpEsc(lesson.title)} →</a>` : ""}</li>`;
          }).join("")}
        </ul>
      </div>
      <p class="ch-status">Habits matter more than the final number: the same choices with different luck would give a different total. Try another path to see how each choice changes the story.</p>
      <div class="lesson-nav result-actions">
        <button type="button" class="range-btn" data-action="restart">Play again</button>
        <a class="range-btn" href="learn.html">Back to Learn</a>
      </div>
    </div>`);
}

function startStory() {
  S = freshState();
  sceneIndex = 0;
  showScene();
}

lpRoot.addEventListener("click", (event) => {
  const choice = event.target.closest("[data-choice]");
  if (choice && !choice.disabled) {
    const i = Number(choice.dataset.choice);
    const outcome = currentChoices[i].apply();
    return showOutcome(outcome, i);
  }
  const action = event.target.closest("[data-action]");
  if (!action) return;
  const what = action.dataset.action;
  if (what === "start" || what === "restart") return startStory();
  if (what === "auto") return showOutcome(SCENES[sceneIndex].auto(), -1);
  if (what === "next") {
    if (sceneIndex < SCENES.length - 1) {
      sceneIndex++;
      showScene();
    } else {
      showEnd();
    }
  }
});

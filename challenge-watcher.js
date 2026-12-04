// ===== Challenge watcher: checks challenges whenever something changes, and celebrates new badges and levels =====
// Loaded on pages where you can earn badges: Home, a Learn level, a stock page and your Portfolio.
// Needs lessons.js, portfolio.js, pins.js and challenges.js loaded first.

const LEVEL_KEY = "investorLevel";   // the last level we celebrated, so each level-up shows once
const toastQueue = [];
let toastShowing = false;

// Show one pop-up at a time, so several at once don't pile on top of each other
function showNextToast() {
  if (toastShowing || !toastQueue.length) return;
  toastShowing = true;

  const toast = document.createElement("a");
  toast.className = "toast badge-toast";
  toast.href = "challenges.html";
  toast.setAttribute("role", "status");   // screen readers announce it
  toast.innerHTML = toastQueue.shift();
  document.body.append(toast);

  setTimeout(() => {
    toast.remove();
    toastShowing = false;
    showNextToast();
  }, 3500);
}

// celebrateLevel is false when the page first loads, so logging in (which reloads the page with your
// account's progress) doesn't show a "Level up" for levels you'd already reached before.
function watchChallenges(celebrateLevel = true) {
  const { newlyEarned } = checkChallenges();
  newlyEarned.forEach((challenge) => {
    toastQueue.push(`<span aria-hidden="true">🏅</span> Badge earned: <strong>${challenge.name}</strong> · +${challenge.xp} XP`);
  });

  // Level up? Remember your level either way, but only celebrate when something you just did raised it.
  const level = levelFor(allXP());
  const lastLevel = Number(localStorage.getItem(LEVEL_KEY)) || 0;
  if (celebrateLevel && lastLevel && level.level > lastLevel) {
    const article = /^[AEIOU]/.test(level.name) ? "an" : "a";
    toastQueue.push(`<span aria-hidden="true">⭐</span> Level up! You're now ${article} <strong>${level.name}</strong>`);
  }
  if (level.level !== lastLevel) localStorage.setItem(LEVEL_KEY, String(level.level));

  showNextToast();
}

// Quiz results, trades and resets, and pins
["progresschange", "accountchange", "pinchange"].forEach((name) => window.addEventListener(name, () => watchChallenges(true)));

watchChallenges(false);
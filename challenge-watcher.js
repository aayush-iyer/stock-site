// ===== Challenge watcher: checks challenges whenever something changes, and celebrates new badges =====
// Loaded on pages where you can earn badges: Home, a Learn level, a stock page and your Portfolio.
// Needs lessons.js, portfolio.js, pins.js and challenges.js loaded first.

const badgeQueue = [];
let badgeShowing = false;

// Show one "Badge earned" pop-up at a time, so several new badges don't pile on top of each other
function showNextBadge() {
  if (badgeShowing || !badgeQueue.length) return;
  badgeShowing = true;
  const challenge = badgeQueue.shift();

  const toast = document.createElement("a");
  toast.className = "toast badge-toast";
  toast.href = "challenges.html";
  toast.setAttribute("role", "status");   // screen readers announce it
  toast.innerHTML = `<span aria-hidden="true">🏅</span> Badge earned: <strong>${challenge.name}</strong> · +${challenge.xp} XP`;
  document.body.append(toast);

  setTimeout(() => {
    toast.remove();
    badgeShowing = false;
    showNextBadge();
  }, 3500);
}

function watchChallenges() {
  const { newlyEarned } = checkChallenges();
  newlyEarned.forEach((challenge) => badgeQueue.push(challenge));
  showNextBadge();
}

// Quiz results, trades and resets, and pins
["progresschange", "accountchange", "pinchange"].forEach((name) => window.addEventListener(name, watchChallenges));

watchChallenges();
// ===== Account page: your investor level and the badges you've earned =====
// Needs lessons.js and challenges.js loaded first.

function renderAccountBadges() {
  const box = document.querySelector("#account-badges");
  if (!box) return;

  const xp = allXP();
  const level = levelFor(xp);
  const earned = getEarned();
  const badges = CHALLENGES
    .filter((challenge) => earned[challenge.id])
    .sort((a, b) => String(earned[a.id]).localeCompare(String(earned[b.id])));   // oldest first

  const list = badges.length
    ? `<ul class="badge-list">${badges.map((challenge) => `
        <li class="chip badge-chip" title="Earned ${new Date(earned[challenge.id]).toLocaleDateString("en-SG", { day: "numeric", month: "short", year: "numeric" })}">
          <span aria-hidden="true">🏅</span> ${challenge.name}
        </li>`).join("")}</ul>`
    : `<p class="auth-hint">No badges yet. Your first one is a quiz or a practice trade away.</p>`;

  box.innerHTML = `
    <p class="label">Your progress</p>
    <p class="account-level"><span aria-hidden="true">⭐</span> ${level.name} · Level ${level.level} of ${LEVELS.length} · ${xp} XP</p>
    <p class="auth-hint">${badges.length} of ${CHALLENGES.length} badges earned</p>
    ${list}
    <a href="challenges.html" class="card-link">See all challenges →</a>`;
}

window.addEventListener("challengechange", renderAccountBadges);
window.addEventListener("progresschange", renderAccountBadges);
window.addEventListener("storage", renderAccountBadges);

renderAccountBadges();
// ===== Challenges page: draws every challenge with its progress =====

function renderChallenges() {
  const { results } = checkChallenges();
  const earnedCount = results.filter((r) => r.done).length;
  const learnXP = totalXP();
  const badgeXP = challengeXP();

  document.querySelector("#badges-earned").textContent = `${earnedCount} / ${CHALLENGES.length}`;
  document.querySelector("#challenge-xp").textContent = `${badgeXP} XP`;
  document.querySelector("#all-xp").textContent = `${learnXP + badgeXP} XP`;

  document.querySelector("#challenge-groups").innerHTML = CHALLENGE_GROUPS.map((group) => {
    const cards = results.filter((r) => r.challenge.group === group.id).map((r) => {
      const percent = Math.round((r.current / r.target) * 100);
      const count = r.unit ? `${r.current} / ${r.target} ${r.unit}` : `${r.current} / ${r.target}`;
      const status = r.done
        ? `<p class="ch-status done">Earned ${new Date(r.earnedAt).toLocaleDateString("en-SG", { day: "numeric", month: "short", year: "numeric" })}</p>`
        : `<p class="ch-status">${count}${r.hint ? ` · ${r.hint}` : ""}</p>`;
      return `
        <article class="card ch-card${r.done ? " is-done" : ""}">
          <div class="ch-top">
            <span class="ch-badge" aria-hidden="true">${r.done ? "🏅" : group.icon}</span>
            <span class="chip ch-xp">+${r.challenge.xp} XP</span>
          </div>
          <h3 class="ch-name">${r.challenge.name}</h3>
          <p class="ch-goal">${r.challenge.goal}</p>
          <div class="ch-bar" role="progressbar" aria-label="${r.challenge.name} progress" aria-valuemin="0" aria-valuemax="${r.target}" aria-valuenow="${r.current}">
            <span style="width: ${percent}%"></span>
          </div>
          ${status}
        </article>`;
    }).join("");

    return `
      <section class="ch-group" aria-labelledby="group-${group.id}">
        <h2 id="group-${group.id}" class="stats-title">${group.icon} ${group.name}</h2>
        <p class="ch-group-blurb">${group.blurb}</p>
        <div class="ch-grid">${cards}</div>
      </section>`;
  }).join("");
}

// Redraw if your progress, trades or pins change (in this tab, another tab, or after logging in)
["progresschange", "accountchange", "challengechange"].forEach((name) => window.addEventListener(name, renderChallenges));
window.addEventListener("storage", renderChallenges);

renderChallenges();
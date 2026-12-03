// ===== Home page: "Continue learning" card =====
// Shows your next Learn level (carrying on in the world you last played), plus your investor level, XP, stars and levels passed.
// Needs lessons.js and challenges.js loaded first.

// The next level to play: the next open, unfinished level in the world you last passed a level in,
// otherwise the first open, unfinished level in any world. Returns null when every level is passed.
function nextLevel() {
  const progress = getProgress();
  const playable = (lesson) => lesson.ready && isUnlocked(lesson) && starsEarned(lesson.id) === 0;

  // Your most recent passed level (by date)
  const recent = LESSONS
    .filter((lesson) => starsEarned(lesson.id) > 0)
    .sort((a, b) => String(progress[b.id].date).localeCompare(String(progress[a.id].date)))[0];

  if (recent) {
    const sameWorld = LESSONS.find((lesson) => lesson.world === recent.world && playable(lesson));
    if (sameWorld) return sameWorld;
  }
  return LESSONS.find(playable) || null;
}

function levelNumber(lesson) {
  return LESSONS.filter((l) => l.world === lesson.world).findIndex((l) => l.id === lesson.id) + 1;
}

function renderContinueLearning() {
  const card = document.querySelector("#continue-learning");
  if (!card) return;

  const totalStars = LESSONS.reduce((sum, lesson) => sum + starsEarned(lesson.id), 0);
  const passed = LESSONS.filter((lesson) => starsEarned(lesson.id) > 0).length;
  const percent = Math.round((passed / LESSONS.length) * 100);
  const next = nextLevel();
  const level = levelFor(allXP());

  let body;
  if (next) {
    const world = WORLDS.find((w) => w.id === next.world);
    const starting = passed === 0;
    body = `
      <p class="cl-world">${world.icon} ${world.name} · Level ${levelNumber(next)}</p>
      <h3 class="cl-title">${next.title}</h3>
      <p class="cl-summary">${next.summary}</p>
      <a class="btn-gold cl-btn" href="lesson.html?id=${next.id}">${starting ? "Start your first level" : "Continue"} · ${next.minutes} min →</a>`;
  } else {
    body = `
      <h3 class="cl-title">You've passed every level 🎉</h3>
      <p class="cl-summary">Replay levels to earn all three stars, or try the numbers yourself in the calculators.</p>
      <a class="btn-gold cl-btn" href="learn.html">See all levels →</a>`;
  }

  card.innerHTML = `
    <div class="cl-main">
      <p class="label">Continue learning</p>
      ${body}
    </div>
    <div class="cl-stats">
      <p class="cl-level"><span aria-hidden="true">⭐</span> ${level.name} · Level ${level.level}</p>
      <p><span class="cl-number">${allXP()}</span> XP</p>
      <p><span class="cl-number">${totalStars}</span> / ${LESSONS.length * 3} ★</p>
      <p><span class="cl-number">${passed}</span> / ${LESSONS.length} levels passed</p>
      <div class="cl-bar" role="progressbar" aria-label="Levels passed" aria-valuemin="0" aria-valuemax="${LESSONS.length}" aria-valuenow="${passed}">
        <span style="width: ${percent}%"></span>
      </div>
      <a href="learn.html" class="card-link">All levels →</a>
    </div>`;
}

// Redraw when progress changes (a quiz in another tab, or your account's progress arriving after login)
window.addEventListener("progresschange", renderContinueLearning);
window.addEventListener("challengechange", renderContinueLearning);   // a new badge adds XP
window.addEventListener("storage", (event) => {
  if (event.key === PROGRESS_KEY) renderContinueLearning();
});

renderContinueLearning();
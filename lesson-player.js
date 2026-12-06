// ===== Level player: cards → 5-question quiz → results (stars, XP, unlock) → optional "Go deeper" card =====
// The level's content comes from lessons/<id>.js, which calls registerLesson({...}).

const lessonRoot = document.querySelector("#lesson-root");
const lessonId = new URLSearchParams(window.location.search).get("id");
const lessonInfo = LESSONS.find((l) => l.id === lessonId);

let content = null;     // what lessons/<id>.js registered
let cardIndex = 0;
let questions = [];     // quiz questions with shuffled options
let questionIndex = 0;
let score = 0;
let resultsHTML = "";    // the results screen, kept so "Back to results" can show it again without re-saving

function show(html) {
  lessonRoot.innerHTML = html;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  lessonRoot.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

// Sources list (folded), then when the level was last checked and a "Report a mistake" email link
function sourcesHTML(list) {
  return (list || []).length
    ? `<details class="lesson-sources"><summary>Sources</summary><ul>${list
        .map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.title}</a></li>`).join("")}</ul></details>`
    : "";
}

// checked: the date to show. A Go deeper card can have its own (deeper.checked); otherwise the level's date is used.
function checkedHTML(part, checked = lessonInfo.checked) {
  const date = checked
    ? new Date(checked + "T00:00:00").toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric" })
    : "";
  const subject = encodeURIComponent(`Mistake in "${lessonInfo.title}"${part ? ` (${part})` : ""}`);
  const body = encodeURIComponent("What's wrong, and where (which card or question)?\n\n\nA source that shows the right information (if you have one):\n");
  return `<p class="lesson-checked">${date ? `Facts last checked ${date} · ` : ""}<a href="mailto:thetradingroom.sg@gmail.com?subject=${subject}&amp;body=${body}">Report a mistake</a> · <a href="about.html#editorial">How we check lessons</a></p>`;
}

// Mix up the answer order each time, so replays test understanding, not memory of positions
function shuffledQuestion(q) {
  const options = q.options.map((text, i) => ({ text, correct: i === q.answer }));
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return { q: q.q, options, explain: q.explain };
}

function nextLevelInWorld() {
  const inWorld = LESSONS.filter((l) => l.world === lessonInfo.world);
  return inWorld[inWorld.findIndex((l) => l.id === lessonInfo.id) + 1] || null;
}

// ===== Cards =====
function showCard() {
  const card = content.cards[cardIndex];
  const total = content.cards.length;
  const dots = content.cards.map((_, i) => `<span class="lesson-dot ${i <= cardIndex ? "on" : ""}"></span>`).join("");
  show(`
    <div class="lesson-top">
      <span class="level-number">${lessonInfo.title} · Card ${cardIndex + 1} of ${total}</span>
      <div class="lesson-dots" aria-hidden="true">${dots}</div>
    </div>
    <h1 class="greeting lesson-title">${card.title}</h1>
    <div class="lesson-body">${card.body}</div>
    <div class="lesson-nav">
      ${cardIndex > 0 ? `<button type="button" class="range-btn" data-action="prev">← Back</button>` : "<span></span>"}
      <button type="button" class="btn-gold" data-action="next">${cardIndex === total - 1 ? "Start the quiz →" : "Next →"}</button>
    </div>`);
}

// ===== Quiz =====
function startQuiz() {
  questions = content.quiz.map(shuffledQuestion);
  questionIndex = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  const q = questions[questionIndex];
  show(`
    <div class="lesson-top">
      <span class="level-number">Quiz · Question ${questionIndex + 1} of ${questions.length}</span>
      <span class="level-number">Score: ${score}</span>
    </div>
    <h2 class="lesson-question">${q.q}</h2>
    <div class="quiz-options">
      ${q.options.map((o, i) => `<button type="button" class="quiz-option" data-option="${i}">${o.text}</button>`).join("")}
    </div>
    <div id="quiz-feedback" class="quiz-feedback" hidden></div>`);
}

function answer(optionIndex) {
  const q = questions[questionIndex];
  const buttons = lessonRoot.querySelectorAll(".quiz-option");
  if (!buttons.length || buttons[0].disabled) return;   // already answered

  const right = q.options[optionIndex].correct;
  if (right) score++;
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (q.options[i].correct) btn.classList.add("correct");
    else if (i === optionIndex) btn.classList.add("wrong");
  });

  const last = questionIndex === questions.length - 1;
  const feedback = lessonRoot.querySelector("#quiz-feedback");
  feedback.innerHTML = `
    <p class="quiz-verdict ${right ? "up" : "down"}">${right ? "✓ Correct!" : "✗ Not quite."}</p>
    <p>${q.explain}</p>
    <button type="button" class="btn-gold" data-action="next-question">${last ? "See my result →" : "Next question →"}</button>`;
  feedback.hidden = false;
}

// ===== Results =====
function showResults() {
  const total = questions.length;
  const stars = saveQuizResult(lessonInfo.id, score, total);
  const best = starsEarned(lessonInfo.id);
  const passed = stars > 0;
  const next = nextLevelInWorld();

  const starIcons = [1, 2, 3].map((n) => `<span class="result-star ${n <= stars ? "on" : ""}">★</span>`).join("");
  const message = stars === 3 ? "Perfect score!" : passed ? "Level passed!" : "So close. You need 3 correct to pass.";

  let nextHTML = "";
  if (passed && next) {
    nextHTML = next.ready
      ? `<a class="btn-gold result-btn" href="lesson.html?id=${next.id}">Next level: ${next.title} →</a>`
      : `<p class="result-note">Next level unlocked: <strong>${next.title}</strong> (coming soon).</p>`;
  } else if (passed) {
    nextHTML = `<p class="result-note">You've finished this world! 🎉</p>`;
  }

  const mission = passed && content.mission
    ? `<div class="result-mission"><p class="label">Try it</p><p>${content.mission.text}</p>
       <a class="card-link" href="${content.mission.link}">${content.mission.label} →</a></div>`
    : "";

  // Optional extra card on how to actually do it in real life (only some levels have one)
  const deeper = passed && content.deeper
    ? `<div class="result-mission result-deeper"><p class="label">Go deeper · optional</p><p>${content.deeper.teaser}</p>
       <button type="button" class="range-btn" data-action="deeper">${content.deeper.title} →</button></div>`
    : "";

  const sources = sourcesHTML(content.sources) + checkedHTML();

  resultsHTML = `
    <div class="result">
      <p class="level-number">${lessonInfo.title}</p>
      <div class="result-stars" aria-label="${stars} of 3 stars">${starIcons}</div>
      <h1 class="greeting">${message}</h1>
      <p class="result-score">${score} out of ${total} correct · +${stars * XP_PER_STAR} XP${best > stars ? ` · your best is still ${best}★` : ""}</p>
      ${nextHTML}
      ${mission}
      ${deeper}
      <div class="lesson-nav result-actions">
        <button type="button" class="range-btn" data-action="retry">${passed ? "Replay for more stars" : "Try the quiz again"}</button>
        <button type="button" class="range-btn" data-action="review">Review the cards</button>
        <a class="range-btn" href="learn.html">All levels</a>
      </div>
      ${sources}
    </div>`;
  show(resultsHTML);
}

// ===== Go deeper: one extra card, reached from the results screen =====
function showDeeper() {
  const d = content.deeper;
  const sources = sourcesHTML(d.sources) + checkedHTML("Go deeper", d.checked || lessonInfo.checked);
  show(`
    <div class="lesson-top">
      <span class="level-number">${lessonInfo.title} · Go deeper</span>
    </div>
    <h1 class="greeting lesson-title">${d.title}</h1>
    <div class="lesson-body">${d.body}</div>
    ${sources}
    <div class="lesson-nav">
      <button type="button" class="range-btn" data-action="back-to-results">← Back to results</button>
      <span></span>
    </div>`);
}

// ===== One click handler for every button in the player =====
lessonRoot.addEventListener("click", (event) => {
  const option = event.target.closest("[data-option]");
  if (option) return answer(Number(option.dataset.option));

  const action = event.target.closest("[data-action]");
  if (!action) return;
  switch (action.dataset.action) {
    case "prev": cardIndex--; showCard(); break;
    case "next":
      if (cardIndex < content.cards.length - 1) { cardIndex++; showCard(); } else startQuiz();
      break;
    case "next-question":
      if (questionIndex < questions.length - 1) { questionIndex++; showQuestion(); } else showResults();
      break;
    case "retry": startQuiz(); break;
    case "review": cardIndex = 0; showCard(); break;
    case "deeper": showDeeper(); break;
    case "back-to-results": show(resultsHTML); break;
  }
});

// ===== Loading the level =====
// lessons/<id>.js calls this when it loads
function registerLesson(data) {
  if (!data || data.id !== lessonId) return;
  content = data;
  document.title = `${lessonInfo.title} · The Trading Room`;
  cardIndex = 0;
  showCard();
}

function startLevel() {
  if (!lessonInfo) {
    show(`<p class="quote-message">That level doesn't exist. <a class="card-link" href="learn.html">See all levels</a></p>`);
    return;
  }
  if (!lessonInfo.ready) {
    show(`<h1 class="greeting">${lessonInfo.title}</h1><p class="quote-message">This level is coming soon.</p>`);
    return;
  }
  if (!isUnlocked(lessonInfo)) {
    show(`<h1 class="greeting">🔒 ${lessonInfo.title}</h1>
      <p class="quote-message">Pass the level before this one to unlock it.</p>
      <a class="card-link" href="learn.html">Back to all levels →</a>`);
    return;
  }
  const script = document.createElement("script");
  script.src = `lessons/${lessonInfo.id}.js`;
  script.onerror = () => show(`<p class="quote-message">Couldn't load this level. Please refresh and try again.</p>`);
  document.head.append(script);
}

startLevel();
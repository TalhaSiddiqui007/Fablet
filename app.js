"use strict";

const DATA_URL = "frames/frames.json";
const POINTS_GUESS = 100;

const state = {
  frames: [],
  answers: new Map(),
  filter: "Movie",
  deck: [],
  index: 0,
  score: 0,
  streak: 0,
  results: []
};

const el = {
  homeLink: document.getElementById("homeLink"),
  hud: document.getElementById("hud"),
  hudRound: document.getElementById("hudRound"),
  hudScore: document.getElementById("hudScore"),
  hudStreak: document.getElementById("hudStreak"),
  startScreen: document.getElementById("startScreen"),
  gameScreen: document.getElementById("gameScreen"),
  resultScreen: document.getElementById("resultScreen"),
  startBtn: document.getElementById("startBtn"),
  loadStatus: document.getElementById("loadStatus"),
  progressFill: document.getElementById("progressFill"),
  frameType: document.getElementById("frameType"),
  frameId: document.getElementById("frameId"),
  frameImage: document.getElementById("frameImage"),
  guessForm: document.getElementById("guessForm"),
  guessInput: document.getElementById("guessInput"),
  guessButton: document.querySelector("#guessForm button[type='submit']"),
  hintBtn: document.getElementById("hintBtn"),
  skipBtn: document.getElementById("skipBtn"),
  hintBox: document.getElementById("hintBox"),
  feedback: document.getElementById("guessFeedback"),
  nextRow: document.getElementById("nextFrameRow"),
  nextBtn: document.getElementById("nextFrameBtn"),
  resultHeadline: document.getElementById("resultHeadline"),
  finalScore: document.getElementById("finalScore"),
  finalFrames: document.getElementById("finalFrames"),
  breakdown: document.getElementById("breakdownList"),
  playAgainBtn: document.getElementById("playAgainBtn"),
  backHomeBtn: document.getElementById("backHomeBtn")
};

function normalize(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim();
}

function showScreen(screen) {
  [el.startScreen, el.gameScreen, el.resultScreen].forEach((item) => item.classList.add("hidden"));
  screen.classList.remove("hidden");
  el.hud.classList.toggle("hidden", screen !== el.gameScreen);
}

async function loadData() {
  let payload;
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    payload = await response.json();
    el.loadStatus.textContent = `${payload.frames.length} frames ready`;
  } catch (error) {
    payload = window.FABLET_FALLBACK_DATA;
    if (!payload) {
      el.loadStatus.textContent = "Could not load the game data. Open this folder through a local web server.";
      el.startBtn.disabled = true;
      return;
    }
    el.loadStatus.textContent = `${payload.frames.length} frames ready (local mode)`;
  }

  state.frames = Array.isArray(payload.frames) ? payload.frames : [];
  state.answers = new Map(Object.entries(payload.answers || {}));
  if (!state.frames.length) {
    el.loadStatus.textContent = "No frames found in the game data.";
    el.startBtn.disabled = true;
  }
}

function currentFrame() { return state.deck[state.index]; }
function currentAnswer() { const frame = currentFrame(); return frame && state.answers.get(frame.id); }

function updateHud() {
  el.hudRound.textContent = `${state.index + 1} / ${state.deck.length}`;
  el.hudScore.textContent = state.score;
  el.hudStreak.textContent = state.streak;
  el.progressFill.style.width = `${(state.index / state.deck.length) * 100}%`;
}

function startGame() {
  const pool = state.frames.filter((frame) => frame.type === "Movie");
  if (!pool.length) return;
  state.deck = [...pool].sort(() => Math.random() - 0.5);
  state.index = 0;
  state.score = 0;
  state.streak = 0;
  state.results = [];
  showScreen(el.gameScreen);
  renderRound();
}

function renderRound() {
  const frame = currentFrame();
  if (!frame) return renderResults();
  const answer = state.answers.get(frame.id);
  el.frameType.textContent = frame.type || "Frame";
  el.frameId.textContent = `Frame ${state.index + 1}`;
  el.frameImage.onerror = () => { el.frameImage.alt = "Frame image could not be loaded"; };
  el.frameImage.src = frame.image;
  el.frameImage.alt = `Mystery frame from a ${String(frame.type || "movie").toLowerCase()}`;
  el.guessInput.value = "";
  el.guessInput.disabled = false;
  el.guessButton.disabled = false;
  el.hintBtn.disabled = false;
  el.skipBtn.disabled = false;
  el.hintBox.textContent = "";
  el.hintBox.classList.add("hidden");
  el.feedback.className = "feedback hidden";
  el.feedback.textContent = "";
  el.nextRow.classList.add("hidden");
  if (!answer) {
    el.loadStatus.textContent = `No answer is configured for ${frame.id}.`;
  }
  updateHud();
  window.setTimeout(() => el.guessInput.focus(), 30);
}

function finishGuess(isCorrect, skipped = false) {
  const frame = currentFrame();
  const answer = currentAnswer();
  if (!frame || !answer || el.guessInput.disabled) return;
  [el.guessInput, el.guessButton, el.hintBtn, el.skipBtn].forEach((control) => { control.disabled = true; });

  if (isCorrect) {
    const earned = POINTS_GUESS;
    state.score += earned;
    state.streak += 1;
    el.feedback.className = "feedback correct";
    el.feedback.innerHTML = `<strong>Correct! +${earned} points</strong>${answer.title}${answer.year ? ` (${answer.year})` : ""}`;
  } else {
    state.streak = 0;
    el.feedback.className = "feedback wrong";
    el.feedback.innerHTML = `<strong>${skipped ? "Answer revealed" : "Not quite"}</strong>${answer.title}${answer.year ? ` (${answer.year})` : ""}`;
  }
  el.feedback.classList.remove("hidden");
  el.nextBtn.textContent = state.index === state.deck.length - 1 ? "See results →" : "Next frame →";
  el.nextRow.classList.remove("hidden");
  state.results.push({ frame, answer, guessed: isCorrect });
  updateHud();
}

function isTitleCorrect(frameId, title) {
  const answer = state.answers.get(frameId);
  if (!answer) return false;
  const accepted = [answer.title, ...(answer.aliases || [])].map(normalize);
  return accepted.includes(normalize(title));
}

function completeRound() {
  state.index += 1;
  if (state.index >= state.deck.length) renderResults();
  else renderRound();
}

function renderResults() {
  el.progressFill.style.width = "100%";
  showScreen(el.resultScreen);
  const correct = state.results.filter((result) => result.guessed).length;
  el.resultHeadline.textContent = correct === state.results.length ? "Perfect run!" : correct ? "Nice guessing!" : "Good game!";
  el.finalScore.textContent = state.score;
  el.finalFrames.textContent = `${correct} / ${state.results.length}`;
  el.breakdown.innerHTML = "";
  state.results.forEach(({ frame, answer, guessed }) => {
    const row = document.createElement("div");
    row.className = "breakdown-item";
    const image = document.createElement("img");
    image.className = "breakdown-thumb";
    image.src = frame.image;
    image.alt = `${answer.title} frame`;
    const info = document.createElement("div");
    info.className = "breakdown-info";
    const title = document.createElement("div");
    title.className = "breakdown-title";
    title.textContent = `${answer.title}${answer.year ? ` (${answer.year})` : ""}`;
    const meta = document.createElement("div");
    meta.className = "breakdown-meta";
    meta.textContent = `${frame.id} · ${frame.type}`;
    info.append(title, meta);
    const status = document.createElement("span");
    status.className = `breakdown-pill ${guessed ? "hit" : "miss"}`;
    status.textContent = guessed ? "Guessed" : "Missed";
    row.append(image, info, status);
    el.breakdown.appendChild(row);
  });
}

el.homeLink.addEventListener("click", (event) => { event.preventDefault(); showScreen(el.startScreen); });
el.startBtn.addEventListener("click", startGame);
el.guessForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const frame = currentFrame();
  if (frame && el.guessInput.value.trim()) finishGuess(isTitleCorrect(frame.id, el.guessInput.value));
});
el.hintBtn.addEventListener("click", () => {
  const frame = currentFrame();
  if (!frame || el.guessInput.disabled) return;
  el.hintBox.textContent = frame.hint || "No hint is available for this frame.";
  el.hintBox.classList.remove("hidden");
  el.hintBtn.disabled = true;
});
el.skipBtn.addEventListener("click", () => finishGuess(false, true));
el.nextBtn.addEventListener("click", completeRound);
el.playAgainBtn.addEventListener("click", startGame);
el.backHomeBtn.addEventListener("click", () => showScreen(el.startScreen));

loadData();

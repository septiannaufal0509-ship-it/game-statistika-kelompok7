const QUESTION_BANK = [
  { q: "Rata-rata dari 4, 6, 8, 10 adalah ...", options: [7, 8, 9, 10], answer: 1 },
  { q: "Median dari 2, 4, 6, 8, 10 adalah ...", options: [4, 5, 6, 7], answer: 2 },
  { q: "Modus dari 3, 4, 4, 5, 6 adalah ...", options: [3, 4, 5, 6], answer: 1 },
  { q: "Jangkauan/range dari 5, 9, 12, 17 adalah ...", options: [8, 10, 12, 17], answer: 2 },
  { q: "Rata-rata dari 10, 20, 30 adalah ...", options: [15, 20, 25, 30], answer: 1 },
  { q: "Median dari 7, 8, 9, 10 adalah ...", options: [8, 8.5, 9, 9.5], answer: 1 },
  { q: "Modus dari 1, 1, 2, 3, 3, 3, 4 adalah ...", options: [1, 2, 3, 4], answer: 2 },
  { q: "Rata-rata dari 12, 14, 16, 18 adalah ...", options: [14, 15, 16, 17], answer: 1 },
  { q: "Median dari 1, 3, 5, 7, 9, 11, 13 adalah ...", options: [5, 6, 7, 8], answer: 2 },
  { q: "Jangkauan data 20, 22, 25, 31 adalah ...", options: [9, 10, 11, 12], answer: 2 },
  { q: "Rata-rata dari 5, 5, 5, 5 adalah ...", options: [4, 5, 6, 7], answer: 1 },
  { q: "Modus dari 2, 2, 3, 3, 4 adalah ...", options: ["2 saja", "3 saja", "2 dan 3", 4], answer: 2 },
  { q: "Median dari 6, 8, 10, 12, 14 adalah ...", options: [8, 9, 10, 11], answer: 2 },
  { q: "Rata-rata dari 3, 6, 9, 12, 15 adalah ...", options: [8, 9, 10, 11], answer: 1 },
  { q: "Jangkauan data 4, 7, 11, 13, 15 adalah ...", options: [9, 10, 11, 12], answer: 2 },
  { q: "Median dari 2, 2, 5, 7, 9 adalah ...", options: [2, 4, 5, 7], answer: 2 },
  { q: "Rata-rata dari 11, 13, 15 adalah ...", options: [12, 13, 14, 15], answer: 1 },
  { q: "Modus dari 7, 8, 8, 9, 10 adalah ...", options: [7, 8, 9, 10], answer: 1 },
  { q: "Median dari 4, 5, 6, 7 adalah ...", options: [5, 5.5, 6, 6.5], answer: 1 },
  { q: "Rata-rata dari 2, 4, 6, 8, 10, 12 adalah ...", options: [6, 7, 8, 9], answer: 1 },
  { q: "Jangkauan data 30, 33, 35, 39 adalah ...", options: [7, 8, 9, 10], answer: 2 },
  { q: "Median dari 1, 4, 4, 6, 8 adalah ...", options: [4, 5, 6, 7], answer: 0 },
  { q: "Rata-rata dari 9, 9, 12, 12 adalah ...", options: [9, 10, 10.5, 11], answer: 2 },
  { q: "Modus dari 5, 6, 6, 7, 7, 7, 8 adalah ...", options: [5, 6, 7, 8], answer: 2 },
  { q: "Median dari 3, 5, 7, 9, 11, 13 adalah ...", options: [7, 8, 9, 10], answer: 1 },
  { q: "Rata-rata dari 14, 16, 18, 20 adalah ...", options: [16, 17, 18, 19], answer: 1 },
  { q: "Jangkauan data 2, 5, 8, 10, 12 adalah ...", options: [8, 9, 10, 11], answer: 2 },
  { q: "Modus dari 1, 2, 2, 4, 4 adalah ...", options: [1, 2, "2 dan 4", 4], answer: 2 },
  { q: "Median dari 10, 12, 14, 16, 18 adalah ...", options: [12, 13, 14, 15], answer: 2 },
  { q: "Rata-rata dari 6, 7, 8, 9, 10 adalah ...", options: [7, 7.5, 8, 8.5], answer: 2 }
];

const TARGET_SCORE = 5;
const MAX_LIFE = 1;
const START_TIME = 180;

const state = {
  score: 0,
  life: MAX_LIFE,
  time: START_TIME,
  currentQuestion: null,
  questionIndex: 0,
  shuffledQuestions: [],
  timerId: null,
  isPlaying: false,
  isLocked: false
};

const elements = {
  lifePanel: document.getElementById("lifePanel"),
  scoreText: document.getElementById("scoreText"),
  progressText: document.getElementById("progressText"),
  timerText: document.getElementById("timerText"),
  questionText: document.getElementById("questionText"),
  questionInfo: document.getElementById("questionInfo"),
  answerFrame: document.getElementById("answerFrame"),
  character: document.getElementById("character"),
  humanScene: document.getElementById("humanScene"),
  plateCakes: document.getElementById("plateCakes"),
  bubbleText: document.getElementById("bubbleText"),
  startModal: document.getElementById("startModal"),
  endModal: document.getElementById("endModal"),
  endTitle: document.getElementById("endTitle"),
  endMessage: document.getElementById("endMessage"),
  startBtn: document.getElementById("startBtn"),
  restartBtn: document.getElementById("restartBtn"),

  bgMusic: document.getElementById("bgMusic"),
  winMusic: document.getElementById("winMusic"),
  gameOverMusic: document.getElementById("gameOverMusic")
};

function stopAllMusic() {
  const musicList = [
    elements.bgMusic,
    elements.winMusic,
    elements.gameOverMusic
  ];

  musicList.forEach((music) => {
    if (!music) return;
    music.pause();
    music.currentTime = 0;
  });
}

function playMusic(music, volume = 0.6) {
  if (!music) return;

  music.volume = volume;
  music.currentTime = 0;

  const playPromise = music.play();

  if (playPromise !== undefined) {
    playPromise.catch(() => {
      console.log("Audio belum bisa diputar sampai user klik tombol.");
    });
  }
}

function playGameMusic() {
  stopAllMusic();

  if (!elements.bgMusic) return;

  elements.bgMusic.loop = true;
  playMusic(elements.bgMusic, 0.45);
}

function playWinMusic() {
  stopAllMusic();
  playMusic(elements.winMusic, 0.75);
}

function playGameOverMusic() {
  stopAllMusic();
  playMusic(elements.gameOverMusic, 0.75);
}

function shuffleArray(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [result[i], result[randomIndex]] = [result[randomIndex], result[i]];
  }

  return result;
}

function formatTime(seconds) {
  const minute = String(Math.floor(seconds / 60)).padStart(2, "0");
  const second = String(seconds % 60).padStart(2, "0");
  return `${minute}:${second}`;
}

function updateHud() {
  elements.scoreText.textContent = state.score;
  elements.progressText.textContent = `${state.score}/${TARGET_SCORE}`;
  elements.timerText.textContent = formatTime(state.time);

  elements.lifePanel.innerHTML = "";
  for (let i = 0; i < MAX_LIFE; i++) {
    const heart = document.createElement("span");
    heart.className = i < state.life ? "heart" : "heart dead";
    heart.textContent = i < state.life ? "❤️" : "🖤";
    elements.lifePanel.appendChild(heart);
  }

  updatePlateCakes();
}

function updatePlateCakes() {
  if (!elements.plateCakes) return;

  const cakes = elements.plateCakes.querySelectorAll(".mini-serabi");
  const remainingCakes = Math.max(TARGET_SCORE - state.score, 0);

  cakes.forEach((cake, index) => {
    if (index >= remainingCakes) {
      cake.classList.add("eaten");
    } else {
      cake.classList.remove("eaten");
    }
  });
}

function setCharacter(status, text) {
  elements.character.className = `human ${status}`.trim();
  elements.bubbleText.textContent = text;
}

function playEatAnimation() {
  elements.humanScene.classList.remove("eat");
  void elements.humanScene.offsetWidth;
  elements.humanScene.classList.add("eat");

  setTimeout(() => {
    elements.humanScene.classList.remove("eat");
  }, 950);
}

function playChokeAnimation() {
  elements.humanScene.classList.remove("choke");
  void elements.humanScene.offsetWidth;
  elements.humanScene.classList.add("choke");

  setTimeout(() => {
    elements.humanScene.classList.remove("choke");
  }, 1000);
}

function makeSerabiButton(option, index) {
  const button = document.createElement("button");
  button.className = "serabi";
  button.type = "button";
  button.setAttribute("aria-label", `Pilihan ${String.fromCharCode(65 + index)}: ${option}`);

  button.innerHTML = `
    <span class="serabi-label">Pilihan ${String.fromCharCode(65 + index)}</span>
    <span class="serabi-body"></span>
    <span class="serabi-hole"></span>
    <span class="serabi-value">${option}</span>
  `;

  button.addEventListener("click", () => chooseAnswer(index, button));
  return button;
}

function renderQuestion() {
  const question = state.currentQuestion;

  elements.questionText.textContent = question.q;
  elements.questionInfo.textContent = `Soal acak ke-${state.questionIndex} dari 30 | Target benar ${state.score}/${TARGET_SCORE}`;

  elements.answerFrame.innerHTML = "";
  question.options.forEach((option, index) => {
    elements.answerFrame.appendChild(makeSerabiButton(option, index));
  });
}

function nextQuestion() {
  if (state.score >= TARGET_SCORE) {
    finishGame(true, `Kamu berhasil makan ${TARGET_SCORE} serabi dengan benar.`);
    return;
  }

  if (state.questionIndex >= state.shuffledQuestions.length) {
    finishGame(false, "Soal habis sebelum target 5 benar tercapai.");
    return;
  }

  state.currentQuestion = state.shuffledQuestions[state.questionIndex];
  state.questionIndex += 1;
  state.isLocked = false;

  setCharacter("", "Pilih serabi yang jawabannya benar ya!");
  renderQuestion();
}

function disableAllAnswers() {
  const buttons = elements.answerFrame.querySelectorAll("button");
  buttons.forEach((button) => {
    button.disabled = true;
  });
}

function chooseAnswer(selectedIndex, selectedButton) {
  if (!state.isPlaying || state.isLocked) return;

  state.isLocked = true;
  disableAllAnswers();

  const correctIndex = state.currentQuestion.answer;

  if (selectedIndex === correctIndex) {
    state.score += 1;
    selectedButton.classList.add("correct");
    setCharacter("happy", `Benar! Serabi ke-${state.score} berhasil dimakan 😋`);
    updateHud();

    playEatAnimation();

    setTimeout(() => {
      nextQuestion();
    }, 1000);

    return;
  }

  state.life = 0;
  selectedButton.classList.add("wrong");
  setCharacter("choke dead", "Uhuk! Salah pilih serabi... tersedak 😵");
  updateHud();

  playChokeAnimation();

  setTimeout(() => {
    finishGame(false, "Jawaban salah. Karakter tersedak serabi. Game Over.");
  }, 1050);
}

function startTimer() {
  clearInterval(state.timerId);

  state.timerId = setInterval(() => {
    state.time -= 1;

    if (state.time <= 0) {
      state.time = 0;
      updateHud();
      finishGame(false, "Waktu 3 menit habis. Game Over.");
      return;
    }

    updateHud();
  }, 1000);
}

function startGame() {
  clearInterval(state.timerId);

  state.score = 0;
  state.life = MAX_LIFE;
  state.time = START_TIME;
  state.questionIndex = 0;
  state.shuffledQuestions = shuffleArray(QUESTION_BANK);
  state.currentQuestion = null;
  state.isPlaying = true;
  state.isLocked = false;

  elements.startModal.classList.add("hidden");
  elements.endModal.classList.add("hidden");

  elements.humanScene.classList.remove("eat", "choke");

  updateHud();
  playGameMusic();
  startTimer();
  nextQuestion();
}

function finishGame(isWin, message) {
  if (!state.isPlaying && state.time !== 0) return;

  state.isPlaying = false;
  state.isLocked = true;
  clearInterval(state.timerId);
  disableAllAnswers();

  if (isWin) {
    playWinMusic();
    setCharacter("happy", "Aku kenyang! 5 serabi habis 🎉");
    elements.endTitle.textContent = "🎉 Kamu Menang!";
  } else {
    playGameOverMusic();

    if (state.time === 0) {
      setCharacter("choke dead", "Waktu habis... game over ⏰");
      playChokeAnimation();
    }

    elements.endTitle.textContent = "💥 Game Over";
  }

  elements.endMessage.innerHTML = `
    ${message}<br><br>
    <strong>Score akhir:</strong> ${state.score}<br>
    <strong>Sisa waktu:</strong> ${formatTime(state.time)}
  `;
  elements.endModal.classList.remove("hidden");
}

function renderPreviewSerabi() {
  elements.answerFrame.innerHTML = "";
  ["?", "?", "?", "?"].forEach((option, index) => {
    const button = makeSerabiButton(option, index);
    button.disabled = true;
    elements.answerFrame.appendChild(button);
  });
}

elements.startBtn.addEventListener("click", startGame);
elements.restartBtn.addEventListener("click", startGame);

updateHud();
renderPreviewSerabi();
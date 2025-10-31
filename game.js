const playBtn = document.getElementById('playBtn');
const gameContainer = document.getElementById('gameContainer');
const target = document.getElementById('target');
const scoreEl = document.getElementById('score');
const bestEl = document.getElementById('best');
const photoEl = document.getElementById('photo');

let score = 0;
let best = Number(localStorage.getItem('sivi_best') || 0);
bestEl.textContent = `Best: ${best}`;
let gameInterval;
let photoShown = false;

function randomPos() {
  const rect = gameContainer.getBoundingClientRect();
  const x = Math.random() * (rect.width - 50);
  const y = Math.random() * (rect.height - 50);
  target.style.left = `${x}px`;
  target.style.top = `${y}px`;
}

function startGame() {
  playBtn.classList.add('hidden');
  gameContainer.classList.remove('hidden');
  score = 0;
  scoreEl.textContent = `Score: ${score}`;
  randomPos();
  photoShown = false;
  photoEl.classList.add('hidden');

  gameInterval = setInterval(() => {
    randomPos();
  }, 1000);
}

target.addEventListener('click', () => {
  score++;
  scoreEl.textContent = `Score: ${score}`;
  if (score > best) {
    best = score;
    localStorage.setItem('sivi_best', best);
    bestEl.textContent = `Best: ${best}`;
  }

  if (score >= 50 && !photoShown) {
    photoShown = true;
    photoEl.classList.remove('hidden');
  }

  randomPos();
});

playBtn.addEventListener('click', startGame);
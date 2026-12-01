function addPoints(scoreId, points) {
  const scoreElement = document.getElementById(scoreId);
  const currentScore = Number(scoreElement.textContent);

  scoreElement.textContent = currentScore + points;
  updateLeader();
}

function newGame() {
  document.getElementById("btn-one").textContent = 0;
  document.getElementById("btn-two").textContent = 0;
  updateLeader();
}

function updateLeader() {
  const homeScore = Number(document.getElementById("btn-one").textContent);
  const guestScore = Number(document.getElementById("btn-two").textContent);

  document
    .getElementById("home-team")
    .classList.toggle("team--leading", homeScore > guestScore);
  document
    .getElementById("guest-team")
    .classList.toggle("team--leading", guestScore > homeScore);
}

updateLeader();

let timerInterval = null;
let timeInSeconds = 12 * 60;

function incrementPeriod() {
  const period = document.getElementById("period");
  period.textContent = Number(period.textContent) + 1;
}

function decrementPeriod() {
  const period = document.getElementById("period");
  const current = Number(period.textContent);
  if (current > 1) period.textContent = current - 1;
}

function incrementFouls() {
  const fouls = document.getElementById("fouls");
  fouls.textContent = Number(fouls.textContent) + 1;
}

function decrementFouls() {
  const fouls = document.getElementById("fouls");
  const current = Number(fouls.textContent);
  if (current > 0) fouls.textContent = current - 1;
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function updateTimerDisplay() {
  document.getElementById("timer").textContent = formatTime(timeInSeconds);
}

function toggleTimer() {
  const timerBtn = document.getElementById("timer-btn");
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    timerBtn.textContent = "Start";
  } else {
    timerInterval = setInterval(() => {
      if (timeInSeconds > 0) {
        timeInSeconds--;
        updateTimerDisplay();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        timerBtn.textContent = "Start";
      }
    }, 1000);
    timerBtn.textContent = "Stop";
  }
}

function resetTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    document.getElementById("timer-btn").textContent = "Start";
  }
  timeInSeconds = 12 * 60;
  updateTimerDisplay();
}

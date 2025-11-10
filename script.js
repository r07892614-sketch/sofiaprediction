// Countdown Timer (60 Seconds)
let timeLeft = 60;
const timerElement = document.getElementById("timer");

const countdown = setInterval(() => {
  timeLeft--;
  timerElement.textContent = timeLeft;

  if (timeLeft <= 0) {
    clearInterval(countdown);
    timerElement.textContent = "Ready!";
  }
}, 1000);

// Button fade animation
const joinBtn = document.getElementById("joinBtn");
let fade = true;
setInterval(() => {
  joinBtn.style.opacity = fade ? "0.7" : "1";
  fade = !fade;
}, 1000);

// Redirect to Telegram
joinBtn.addEventListener("click", () => {
  window.open("https://t.me/+1T7snGmiSu8wNjU1", "_blank");
});

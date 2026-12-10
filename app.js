const releaseTime = document.querySelector('#release-time');
const launchAt = Date.parse(releaseTime.dateTime);
const countdown = document.querySelector('#countdown');
const launchStatus = document.querySelector('#launch-status');
const countdownUnits = [
  [document.querySelector('#days'), 86_400, Infinity],
  [document.querySelector('#hours'), 3_600, 24],
  [document.querySelector('#minutes'), 60, 60],
  [document.querySelector('#seconds'), 1, 60],
];

let timerId;

function updateCountdown() {
  const remainingSeconds = Math.max(0, Math.ceil((launchAt - Date.now()) / 1000));

  for (const [element, divisor, cycle] of countdownUnits) {
    const value = Math.floor(remainingSeconds / divisor) % cycle;
    const formatted = String(value).padStart(2, '0');
    if (element.textContent !== formatted) element.textContent = formatted;
  }

  if (remainingSeconds === 0) {
    countdown.hidden = true;
    launchStatus.hidden = false;
    window.clearInterval(timerId);
  }
}

updateCountdown();
if (!countdown.hidden) timerId = window.setInterval(updateCountdown, 250);

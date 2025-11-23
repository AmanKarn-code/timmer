let seconds = 0, minutes = 0, hours = 0;

// List of colors to cycle
const colors = [
  "#FF3C38", "#38FF6A", "#38D4FF", "#FF38F1", "#FFD338",
  "#FF5733", "#33FF57", "#3357FF", "#FF33A6", "#A633FF",
  "#33FFF6", "#FF8633", "#FF3333", "#33FF83", "#3383FF",
  "#FF33D1", "#D1FF33", "#33FFD1", "#FFB533", "#B533FF",
  "#33FFB5", "#FF6E33", "#6E33FF", "#33FF6E", "#FF336E",
  "#33B5FF", "#B5FF33", "#FF33B5", "#33FF6E", "#FF9633",
  "#9633FF", "#33FF96", "#FF3396", "#3396FF", "#96FF33"
];

let colorIndex = 0;

function updateDigit(id, newValue) {
  const el = document.getElementById(id);
  if (el.innerText !== newValue) {
    el.innerHTML = `<span class="animate">${newValue}</span>`;
  }
}

setInterval(() => {
  seconds++;

  if (seconds === 60) {
    seconds = 0;
    minutes++;

    // Update seconds color on every new minute
    colorIndex = (colorIndex + 1) % colors.length;
    document.getElementById("seconds").style.color = colors[colorIndex];

    updateDigit("minutes", minutes < 10 ? "0" + minutes : String(minutes));
  }

  if (minutes === 60) {
    minutes = 0;
    hours++;
    updateDigit("hours", hours < 10 ? "0" + hours : String(hours));
  }

  // Animate seconds every tick
  updateDigit("seconds", seconds < 10 ? "0" + seconds : String(seconds));

}, 1000);

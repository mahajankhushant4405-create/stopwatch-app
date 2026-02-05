let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
let lapCount = 1;

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

function formatTime(ms) {
    let totalSeconds = Math.floor(ms / 1000);
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    let milliseconds = Math.floor((ms % 1000) / 10);

    return (
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + ":" +
        String(milliseconds).padStart(2, "0")
    );
}

function updateDisplay() {
    display.textContent = formatTime(elapsedTime);
}

startPauseBtn.addEventListener("click", () => {
    if (!running) {
        running = true;
        startPauseBtn.textContent = "Pause";
        startTime = Date.now() - elapsedTime;

        timerInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay();
        }, 10);
    } else {
        running = false;
        startPauseBtn.textContent = "Start";
        clearInterval(timerInterval);
    }
});

resetBtn.addEventListener("click", () => {
    running = false;
    clearInterval(timerInterval);
    elapsedTime = 0;
    lapCount = 1;
    updateDisplay();
    startPauseBtn.textContent = "Start";
    laps.innerHTML = "";
});

lapBtn.addEventListener("click", () => {
    if (!running) return;

    const li = document.createElement("li");
    li.textContent = `Lap ${lapCount}: ${formatTime(elapsedTime)}`;
    laps.appendChild(li);
    lapCount++;
});

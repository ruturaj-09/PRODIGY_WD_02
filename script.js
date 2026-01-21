let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;

const timeDisplay = document.getElementById("timeDisplay");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsList = document.getElementById("lapsList");

function formatTime(time) {
    let date = new Date(time);
    let minutes = String(date.getUTCMinutes()).padStart(2, '0');
    let seconds = String(date.getUTCSeconds()).padStart(2, '0');
    let milliseconds = String(Math.floor(date.getUTCMilliseconds() / 10)).padStart(2, '0');
    return `${minutes}:${seconds}:${milliseconds}`;
}

function updateDisplay() {
    let currentTime = Date.now();
    let time = (currentTime - startTime) + elapsedTime;
    timeDisplay.textContent = formatTime(time);
}

startBtn.addEventListener("click", () => {
    if (!isRunning) {
        startTime = Date.now();
        timerInterval = setInterval(updateDisplay, 10);
        isRunning = true;
        startBtn.style.display = "none";
        pauseBtn.style.display = "inline-block";
    }
});

pauseBtn.addEventListener("click", () => {
    if (isRunning) {
        elapsedTime += Date.now() - startTime;
        clearInterval(timerInterval);
        isRunning = false;
        startBtn.style.display = "inline-block";
        pauseBtn.style.display = "none";
        startBtn.textContent = "RESUME";
    }
});

resetBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    timeDisplay.textContent = "00:00:00";
    lapsList.innerHTML = "";
    startBtn.style.display = "inline-block";
    pauseBtn.style.display = "none";
    startBtn.textContent = "START";
});

lapBtn.addEventListener("click", () => {
    if (isRunning || elapsedTime > 0) {
        let currentTime = isRunning ? (Date.now() - startTime) + elapsedTime : elapsedTime;
        const li = document.createElement("li");
        li.innerHTML = `<span>Lap ${lapsList.childElementCount + 1}</span> <span>${formatTime(currentTime)}</span>`;
        lapsList.insertBefore(li, lapsList.firstChild);
    }
});

pauseBtn.style.display = "none";
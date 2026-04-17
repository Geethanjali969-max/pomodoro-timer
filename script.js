let time = 25 * 60;
let timer;
let isRunning = false;
let isBreak = false;

function updateDisplay() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    document.getElementById("timer").innerText =
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (isRunning) return;

    isRunning = true;

    timer = setInterval(() => {
        time--;

        if (time < 0) {
            clearInterval(timer);
            isRunning = false;

            if (!isBreak) {
                alert("Break Time! 5 minutes");
                time = 5 * 60;
                isBreak = true;
            } else {
                alert("Back to Work! 25 minutes");
                time = 25 * 60;
                isBreak = false;
            }

            updateMode();
            startTimer();
        }

        updateDisplay();
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timer);
    time = 25 * 60;
    isRunning = false;
    isBreak = false;
    updateMode();
    updateDisplay();
}

function updateMode() {
    document.getElementById("mode").innerText =
        isBreak ? "Break Time" : "Focus Time";

    document.body.style.background =
        isBreak ? "#2ecc71" : "#1e1e2f";
}

updateDisplay();
updateMode();
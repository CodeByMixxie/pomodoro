//stopwatch
let display = document.getElementById("sw-display");
let startbtn = document.getElementById("sw-start");
let pausebtn = document.getElementById("sw-pause");
let resetbtn = document.getElementById("sw-reset");
let lapbtn = document.getElementById("sw-lap");
let lapList = document.getElementById("sw-laps");

let savedTime = 0;
let elapsed = 0;
let intervalId = null;

startbtn.addEventListener("click", function() {
    if (intervalId !== null) return;
    startbtn.textContent = "Start";
    const startTime = Date.now() - savedTime;
    intervalId = setInterval(() => {
        elapsed = Date.now() - startTime;
        let totalSeconds = Math.floor(elapsed / 1000);
        let minutes = Math.floor(totalSeconds / 60);
        let seconds = totalSeconds % 60;
        display.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }, 100);
});

pausebtn.addEventListener("click", function() {
    if (intervalId === null) return;
    clearInterval(intervalId);
    intervalId = null;
    savedTime = elapsed;
    startbtn.textContent = "Resume";
});

resetbtn.addEventListener("click", function() {
    clearInterval(intervalId);
    intervalId = null;
    savedTime = 0;
    elapsed = 0;
    startbtn.textContent = "Start";
    display.textContent = "00:00";
    lapList.textContent = "";
});

lapbtn.addEventListener("click", function() {
    if (intervalId === null) return;
    let lapItem = document.createElement("li");
    lapList.appendChild(lapItem);
    lapItem.textContent = `Lap ${lapList.children.length}: ${display.textContent}`;
});

//timer
let timerdisplay = document.getElementById("timer-display");
let timerstartbtn = document.getElementById("timer-start");
let timerId = null;
let timerPauseBtn = document.getElementById("timer-pause");
let timerSaved = 0;
let timerElapsed = 0;
let timerResetBtn = document.getElementById("timer-reset");
let audioCtx = null;

function beep() {
    const osc = audioCtx.createOscillator();
    osc.frequency.value = 880;
    osc.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.5);
}

timerstartbtn.addEventListener("click", function() {
    if (timerId !== null) return;
    if (audioCtx === null) audioCtx = new AudioContext();
    timerstartbtn.textContent = "Start";

    const startTime = Date.now() - timerSaved;
    let timerMinutes = Number(document.getElementById("timer-minutes").value);
    let timerSeconds = Number(document.getElementById("timer-seconds").value);
    let timerms = (timerMinutes * 60 + timerSeconds) * 1000;
    if (timerms === 0) return;

    timerId = setInterval(() => {
        timerElapsed = Date.now() - startTime;
        let remaining = timerms - timerElapsed;
        if (remaining <= 0) {
            remaining = 0;
            clearInterval(timerId);
            timerId = null;
            timerSaved = 0;
            beep();
        }

        let totalSeconds = Math.ceil(remaining / 1000);
        let minutes = Math.floor(totalSeconds / 60);
        let seconds = totalSeconds % 60;
        timerdisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }, 100);
});

timerPauseBtn.addEventListener(("click"), function() {
    if (timerId === null) return;
    clearInterval(timerId);
    timerId = null;
    timerSaved = timerElapsed;
    timerstartbtn.textContent = "Resume";
})

timerResetBtn.addEventListener("click", function() {
    clearInterval(timerId);
    timerId = null;
    timerSaved = 0;
    timerElapsed = 0;
    let mins = Number(document.getElementById("timer-minutes").value);
    let secs = Number(document.getElementById("timer-seconds").value);
    timerdisplay.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    timerstartbtn.textContent = "Start";   // 👈 new line
});
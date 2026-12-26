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
//timer
let timerdisplay = document.getElementById("timer-display");
let timerstartbtn = document.getElementById("timer-start");
let timerId = null;

timerstartbtn.addEventListener("click", function() {
    if (timerId !== null) return;

    const startTime = Date.now();
    let timerMinutes = Number(document.getElementById("timer-minutes").value);
    let timerms = timerMinutes * 60000;

    timerId = setInterval(() => {
        let remaining = timerms - (Date.now() - startTime);
        if (remaining <= 0) {
            remaining = 0;
            clearInterval(timerId);
            timerId = null;
        }

        let totalSeconds = Math.ceil(remaining / 1000);
        let minutes = Math.floor(totalSeconds / 60);
        let seconds = totalSeconds % 60;
        timerdisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }, 100);
});
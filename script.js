let display = document.getElementById("display");
let startbtn = document.getElementById("start");
let pausebtn = document.getElementById("pause");
let resetbtn = document.getElementById("reset");
let lapbtn = document.getElementById("lap");
let lapList = document.getElementById("laps");

let savedTime = 0;
let elapsed = 0;
let intervalId = null;

startbtn.addEventListener(("click"), function() {
    if(intervalId != null){
        return; 
    }
    startbtn.textContent = "Start";
    const startTime = Date.now() - savedTime;
    intervalId = setInterval(() => {
        elapsed = Date.now() - startTime;
        let totalSeconds = Math.floor(elapsed/1000);
        let minutes = Math.floor(totalSeconds/60);
        let seconds = totalSeconds % 60;
        display.textContent = `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`
    }, 100);
})

pausebtn.addEventListener(("click"), function() {
    if (intervalId === null) return;
    clearInterval(intervalId);
    intervalId = null;
    savedTime = elapsed;
    startbtn.textContent = "Resume";
    lapList.textContent = "";
})

resetbtn.addEventListener(("click"), function() {
    clearInterval(intervalId);
    intervalId = null;
    savedTime = 0;
    elapsed = 0;
    startbtn.textContent = "Start";
    display.textContent = `00:00`;
    lapList.textContent = "";
})

lapbtn.addEventListener(("click"), function(){
    if (intervalId === null) return;
    let laps = document.createElement("li");
    lapList.appendChild(laps);
    laps.textContent = `Lap ${lapList.children.length}: ${display.textContent}`;
})
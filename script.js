let display = document.getElementById("display");
let startbtn = document.getElementById("start");
let intervalId = null;
startbtn.addEventListener(("click"), function() {
    if(intervalId != null){
        return; 
    }
    const startTime = Date.now();
    intervalId = setInterval(() => {
        let elapsed = Date.now() - startTime;
        let totalSeconds = Math.floor(elapsed/1000);
        let minutes = Math.floor(totalSeconds/60);
        let seconds = totalSeconds % 60;
        display.textContent = `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`
    }, 1000);
})
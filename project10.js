let timer=document.querySelector(".timer");
let startBtn=document.querySelector(".button-start");
let lapBtn=document.querySelector(".button-lap");
let resetBtn=document.querySelector(".button-reset");
let lapDisplay=document.querySelector(".lap-display");
let btnSection=document.querySelector(".stopwatch-button")
let startTime;
let elapsedTime=0;
let timeInterval;
let isRunning=false;
let count=0;
let laps=[];
lapBtn.disabled = true;
resetBtn.disabled = true;
lapDisplay.textContent="No laps recorded";
startBtn.addEventListener("click",()=>{
    if(!isRunning)
    {
        lapBtn.disabled = false;
        resetBtn.disabled = false;
        lapDisplay.textContent="";
        startTime=Date.now()-elapsedTime;
        startBtn.textContent="Stop";
        isRunning=true;
       clearInterval(timeInterval);
        timeInterval=setInterval(()=>{
        elapsedTime=Date.now()-startTime;
        let minutes=Math.floor(elapsedTime/60000);
        let seconds=Math.floor((elapsedTime%60000)/1000);
        let millisecond=elapsedTime%1000;
        timer.textContent=String(minutes).padStart(2, "0")+":"+String(seconds).padStart(2, "0")+":"+String(millisecond).padStart(3, "0");
        },10);
    }
    else{
        clearInterval(timeInterval);
        isRunning=false;
        startBtn.textContent="Start";
    }
})
resetBtn.addEventListener("click",()=>{
    lapBtn.disabled = true;
    resetBtn.disabled = true;
    clearInterval(timeInterval);
    elapsedTime=0;
    startTime=0;
    isRunning=false;
    timer.textContent="00:00:000";
    startBtn.textContent="Start";
    lapDisplay.textContent="No laps recorded";
    count=0;
    laps=[];
    localStorage.removeItem("laps");
})
lapBtn.addEventListener("click",()=>{
    count++;
    let currentTime=elapsedTime;
    let minutes=Math.floor(currentTime/60000);
    let seconds=Math.floor((currentTime%60000)/1000);
    let millisecond=currentTime%1000;

    let lapCount=document.createElement("div");
    lapCount.textContent="Lap" + count;
    let lapTime=document.createElement("div");
    lapTime.textContent=String(minutes).padStart(2, "0")+":"+String(seconds).padStart(2, "0")+":"+String(millisecond).padStart(3, "0");
    let lapDiv=document.createElement("div");
    lapDiv.classList.add("lapdiv");
    lapDiv.appendChild(lapCount);
    lapDiv.appendChild(lapTime);
    lapDisplay.prepend(lapDiv);
    laps.push({
        id:count,
        time:elapsedTime,
    });
    localStorage.setItem("laps",JSON.stringify(laps));
})
let savedLaps=JSON.parse(localStorage.getItem("laps"));
if (savedLaps) {
    laps = savedLaps;
    count = savedLaps.length;
    lapDisplay.textContent="";
    laps.forEach(lap=>{
        let minutes=Math.floor(lap.time/60000);
        let seconds=Math.floor((lap.time%60000)/1000);
        let millisecond=lap.time%1000;
        let lapCount=document.createElement("div");
        lapCount.textContent="Lap" + lap.id;
        let lapTime=document.createElement("div");
        lapTime.textContent=String(minutes).padStart(2, "0")+":"+String(seconds).padStart(2, "0")+":"+String(millisecond).padStart(3, "0");
        let lapDiv=document.createElement("div");
        lapDiv.classList.add("lapdiv");
        lapDiv.appendChild(lapCount);
        lapDiv.appendChild(lapTime);
        lapDisplay.prepend(lapDiv);
    });
}

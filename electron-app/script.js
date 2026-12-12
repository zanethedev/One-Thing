//cd electron-app
//npm run start

//timer variables
let selectedTime = 25;
let remaningTime = selectedTime*60;
let timerInterval = null;
let isRunning = false;

//html stufffff
const timerDisplay = document.getElementById("timerDisplay")
const startButt = document.getElementById("startButt")
const resetButt = document.getElementById("resetButt")
const durationButtons = document.querySelectorAll(".duration-butt")
const taskInput = document.getElementById("taskInput")

function updateScreen() {
    let minutes = Math.floor(remaningTime/60);
    let secounds = removeEventListener % 60

    let formattedMinutes = String(minutes).padStart(2,"0")
    let formattedSecounds = String(secounds).padStart(2,"0")

    timerDisplay.textContent = `${formattedMinutes}:${formattedSecounds}`
}

updateScreen();

function startClock() {
    if (isRunning) {
        return;
    }

    isRunning = true;
    startButt.textContent = "PAUSE"

    let endTime = Date.now() + remainingTime*1000;

    timerInterval = setInterval(() => {
        remainingTime = Math.max(0,Math.ceil((endTime-Date.now())/1000)
        );

        updateScreen();

        if (remainingTime <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            isRunning = false;

            startButt.textContent = "LOCK IN!";
            alert("TIME'S DONE!")
        }
    },259);
    
}

startButt.addEventListener("click",()=> {
    if (isRunning) {
        clearInterval(timerInterval);
        timerInterval = null;

        isRunning = false;
        startButt.textContent = "RESUME";
    } else {
        if (remaningTime > 0) {
            startTimer();
            }
        }
    });


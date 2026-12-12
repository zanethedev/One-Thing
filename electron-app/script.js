const display = document.getElementById("timerDisplay")
const startButt = document.getElementById("startButt")
const stopButt = document.getElementById("stopButt")
const resetButt = document.getElementById("resetButt")
const closeButt = document.getElementById("closeButt")

let timer = null;
let time = 25*60 //25 minutes

const updateTimer = () => {
    let minutes = Math.floor(time/60);
    let secounds = time % 60;
    display.textContent = `${minutes.toString().padStart(2,"0")}:${secounds.toString().padStart(2,"0")}`;
}

const startTimer = () => {
    if (timer !== null || time <= 0) return;

    timer = setInterval(() =>  {
        if (time <= 1) {
            clearInterval(timer)
            timer = null;
            time = 0;
            updateTimer();
            alert("Woohoo! You did it!");
            return;
        }
        time --;
        updateTimer();
    },1000);
}

const stopTimer = () => {
    if (time !== null) {
        clearInterval(timer);
        timer = null;
    }
}

const resetTimer = () => {
    stopTimer();
    time = 25*60;
    updateTimer();
}

const durationButtons = document.querySelectorAll(".duration-butt")

durationButtons.forEach((button) => {
    button.addEventListener('click',() => {
        stopTimer();
        time = Number(button.dataset.time)*60
        updateTimer();
    });
});


startButt.addEventListener('click',startTimer)
stopButt.addEventListener('click',stopTimer)
resetButt.addEventListener('click',resetTimer)
closeButt.addEventListener('click', () => {
    if (window.electronAPI) {
        window.electronAPI.closeWindow();
    } else {
        alert("Thanks for testing my app :D")
    }
});
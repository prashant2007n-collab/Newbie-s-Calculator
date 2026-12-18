function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString();
    const date = now.toDateString();

    document.getElementById("clock").textContent = time;
    document.getElementById("date").textContent = date;

}

updateClock();
setInterval(updateClock, 1000);

function updateGreeting() {
    const hour = new Date().getHours();

    let greeting;

    if (hour < 6) {
        greeting = "TakePills and Sleep"
    }


    else if (hour < 12) {
        greeting = "Good morning";
    }

    else if (hour < 17) {
        greeting = "Good afternoon";
    }

    else {
        greeting = "Good evening";
    }

    document.getElementById("greeting").textContent = greeting;}

updateGreeting();

let timeLeft = 25*60;
let currentMode = "focus";
let timerInterval = null;

function displayTime() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent = 
    `${minutes}:${String(seconds).padStart(2, "0")}`;
}

displayTime();

function startTimer() {

    if (timerInterval !== null) {
        return;
    }

    timerInterval = setInterval(function() {
        
        timeLeft--;
        displayTime();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;

            document.getElementById("timer-status").textContent=
            "Session completed! 🎉";
        }
    },1000);
}

document.getElementById("startBtn").addEventListener("click", startTimer);

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

document.getElementById("pauseBtn").addEventListener("click", pauseTimer);

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft   = 25*60;
    displayTime();

    document.getElementById("timer-status").textContent = "Ready to focus?";
}

document.getElementById("resetBtn").addEventListener("click", resetTimer);

function switchMode(mode) {
    clearInterval(timerInterval);
    timerInterval = null;

    currentMode = mode;

    if (currentMode === "focus") {
        timeLeft = 10;
        document.getElementById("timer-status").textContent = "Time to focus! 🎯";

    }
    else {
        timeLeft = 5 * 60;
        document.getElementById("timer-status").textContent = "Take a short break! ☕";
    }

    displayTime();

}

document.getElementById("focusBtn").addEventListener("click", function() {
    switchMode("focus");
});


document.getElementById("breakBtn").addEventListener("click", function() {
    switchMode("break");
});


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

    document.getElementById("greeting").textContent = $(greeting);}

updateGreeting();

let timeLeft = 25*60;
let timerInterval = null;

function displayTime() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent = 
    `$`{minutes}:${String(seconds).padStart(2, "0")};
}

displayTime();

function startTimer() {

    if (timerInterval) !== null {
        return;
    }

    timerInterval = setInterval(function() {
        
        if (timeLeft > 0) {
            timeLeft--;
            displayTime();
        }
        else {
            clearInterval(timerInterval);
            timerInterval = null;

            document.getElementById("time-status").textContent=
            "Session completed! 🎉";
        }
    },1000);
}

document.getElementById("startBtn").addEventListener("click", startTimer);
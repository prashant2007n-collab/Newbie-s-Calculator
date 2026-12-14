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

    document.getElementById("greeting").textContent = `$(greeting);}
    }

updateGreeting();
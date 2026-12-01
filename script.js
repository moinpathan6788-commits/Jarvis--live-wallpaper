
function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString("en-GB", {
        hour12: false
    });

    const date = now.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    document.getElementById("clock").textContent = time;

    document.getElementById("date").textContent =
        date.toUpperCase().replace(/,/g, "");
}

updateClock();

setInterval(updateClock, 1000);

console.log("JARVIS IRON INITIALIZED");
console.log("ARC REACTOR ONLINE");
console.log("ALL SYSTEMS OPERATIONAL");

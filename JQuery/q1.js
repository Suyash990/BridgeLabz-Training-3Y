// Get the HTML elements
const message = document.getElementById("message");
const greetingBox = document.getElementById("greeting");

const changeBtn = document.getElementById("changeBtn");
const toggleBtn = document.getElementById("toggleBtn");
const alertBtn = document.getElementById("alertBtn");

// Scenario 1: Display greeting based on current time
function showGreeting() {
    let hour = new Date().getHours();

    if (hour < 12) {
        message.innerText = "Good Morning! Have a great day!";
    }
    else if (hour < 17) {
        message.innerText = "Good Afternoon! Keep working hard!";
    }
    else {
        message.innerText = "Good Evening! Relax and enjoy!";
    }
}

// Call greeting function when page loads
showGreeting();

// Scenario 2: Change greeting to motivational quotes
const quotes = [
    "Believe in yourself!",
    "Never give up!",
    "Success starts with effort!",
    "Dream big and work hard!"
];

let index = 0;

changeBtn.addEventListener("click", function() {
    message.innerText = quotes[index];

    index++;

    if (index === quotes.length) {
        index = 0;
    }
});

// Scenario 3: Toggle visibility
toggleBtn.addEventListener("click", function() {
    if (greetingBox.style.display === "none") {
        greetingBox.style.display = "block";
    }
    else {
        greetingBox.style.display = "none";
    }
});

// Scenario 4: Show alert when greeting is clicked
greetingBox.addEventListener("click", function() {
    alert("Welcome! We're happy to have you here.");
});

// Additional scenario: Alert button
alertBtn.addEventListener("click", function() {
    alert(message.innerText);
});
let display;
let sosTimer;

window.onload = function () {
    display = document.getElementById("display");
};

// 🎧 Sound
const clickSound = new Audio("https://www.soundjay.com/buttons/sounds/button-16.mp3");

function press(value) {
    clickSound.play();

    if (display.value === "0") {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = "0";
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

// 🚨 LONG PRESS SOS
function startSOS() {
    sosTimer = setTimeout(() => {
        triggerSOS();
    }, 2000); // 2 seconds hold
}

function cancelSOS() {
    clearTimeout(sosTimer);
}

// 🚨 SOS FUNCTION
function triggerSOS() {
    alert("🚨 SOS ACTIVATED!");

    sendLocation();
    sendEmail();
}

// 📍 GET LOCATION
function sendLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            let lat = position.coords.latitude;
            let lon = position.coords.longitude;

            console.log("Location:", lat, lon);

            alert("📍 Location captured!");
        });
    } else {
        alert("Location not supported");
    }
}

// 📩 EMAIL (using EmailJS)
function sendEmail() {
    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        message: "SOS Alert! I need help.",
    }).then(() => {
        alert("📩 SOS Email Sent!");
    });
}
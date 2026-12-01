
let currentIndex = 0;

const slides = document.querySelectorAll(".slide");
const indicators = document.querySelectorAll(".indicators span");

function goToSlide(index) {
    currentIndex = index;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
    });

    indicators.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });

    document.getElementById("slideNumber").textContent =
        `0${index + 1} / 05`;
}

function changeSlide(direction) {
    let next = (currentIndex + direction + slides.length) % slides.length;
    goToSlide(next);
}

// LOGIN
function openLogin() {
    document.getElementById("loginModal").classList.add("show");
}

function closeLogin() {
    document.getElementById("loginModal").classList.remove("show");
}

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    if (
        username === "muhfi12@#" &&
        password === "muhfi syahrial"
    ) {
        sessionStorage.setItem("loggedIn", "true");
        sessionStorage.setItem("username", username);

        showDashboard();
    } else {
        message.style.color = "red";
        message.textContent = "Username atau password salah!";
    }
});

// DASHBOARD
function showDashboard() {
    document.getElementById("dashboard").classList.add("show");

    document.getElementById("welcomeUser").textContent =
        "Selamat datang, " + sessionStorage.getItem("username");

    document.querySelector("main").style.display = "none";
    document.querySelector(".slide-navigation").style.display = "none";
    document.querySelector("footer").style.display = "none";

    closeLogin();
    window.scrollTo(0, 0);
}

// LOGOUT
function logout() {
    sessionStorage.clear();

    document.getElementById("dashboard").classList.remove("show");
    document.querySelector("main").style.display = "block";
    document.querySelector(".slide-navigation").style.display = "flex";
    document.querySelector("footer").style.display = "block";

    document.getElementById("loginForm").reset();

    goToSlide(0);
}

// CEK SESSION
if (sessionStorage.getItem("loggedIn") === "true") {
    showDashboard();
}

// SLIDE AWAL
goToSlide(0);

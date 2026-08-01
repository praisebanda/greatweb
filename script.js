// Exercise 01

const myName = "Praise";
const favouriteTech = "CSS";
const careerGoal = "Become a Full Stack Web Developer";

console.log(myName);
console.log(favouriteTech);
console.log(careerGoal);

// Mobile Navigation

const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("navlinks");

navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

document.querySelectorAll("#navlinks a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

// Dark Mode

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");
    } else {
        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon");
    }

});

// Email Validation

const emailInput = document.getElementById("email");

emailInput.addEventListener("invalid", () => {
    emailInput.setCustomValidity("Please enter a valid email address.");
});

emailInput.addEventListener("input", () => {
    emailInput.setCustomValidity("");
});
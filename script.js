window.addEventListener("load", function () {
    console.log("Welcome to my Portfolio Website!");
});
document.querySelectorAll("nav a").forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("Navigation clicked: " + link.textContent);
    });
});
const themeButton = document.getElementById("themeToggle");
if (themeButton) {
    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        if (document.body.classList.contains("dark-mode")) {
            themeButton.textContent = "☀️ Light Mode";
        } else {
            themeButton.textContent = "🌙 Dark Mode";
        }
    });
}
const contactForm = document.querySelector("form");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = contactForm.querySelector(
            'input[type="text"]'
        ).value.trim();
        const email = contactForm.querySelector(
            'input[type="email"]'
        ).value.trim();
        const message = contactForm.querySelector(
            "textarea"
        ).value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (name === "" || email === "" || message === "") {
            alert("Please fill in all fields.");
        } else if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
        } else {
            alert("Thank you, " + name + "! Your message has been received.");
            contactForm.reset();
        }
    });
}
const backToTop = document.getElementById("backToTop");
if (backToTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    });
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        "© " + new Date().getFullYear() +
        " My Portfolio. All Rights Reserved.";
}

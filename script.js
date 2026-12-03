// 1. Welcome message
window.addEventListener("load", function () {
    console.log("Welcome to my Portfolio Website!");
});

// 2. Smooth navigation
document.querySelectorAll("nav a").forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("Navigation clicked: " + link.textContent);
    });
});

// 3. Contact form validation
const contactForm = document.querySelector("form");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = contactForm.querySelector(
        'input[type="text"]'
    ).value.trim();

    const email = contactForm.querySelector(
        'input[type="email"]'
    ).value.trim();

    const message = contactForm.querySelector("textarea").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
    } else {
        alert("Thank you, " + name + "! Your message has been received.");
        contactForm.reset();
    }
});

// 4. Current year in footer
const footer = document.querySelector("footer p");

footer.textContent =
    "© " + new Date().getFullYear() +
    " My Portfolio. All Rights Reserved.";
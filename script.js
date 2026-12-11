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
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = contactForm.querySelector(
            'input[name="name"]'
        ).value.trim();

        const email = contactForm.querySelector(
            'input[name="email"]'
        ).value.trim();

        const message = contactForm.querySelector(
            'textarea[name="message"]'
        ).value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "" || email === "" || message === "") {
            alert("Please fill in all fields.");
            return;
        }

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                alert("Thank you, " + name + "! Your message has been sent successfully.");
                contactForm.reset();
            } 
            } else {
    const errorData = await response.json().catch(() => ({}));

    alert(
        "Error " + response.status + ": " +
        (errorData.detail ||
         errorData.message ||
         errorData.errors?.map(e => e.message).join(", ") ||
         "Unknown Formspree error")
    );
}

        } catch (error) {
            alert("Network error. Please try again later.");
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

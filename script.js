
// RAMAN TECH SOLUTIONS
// Project 01 - Main JavaScript

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close navigation after clicking a link
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Automatically update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Contact form
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

// Replace this with your actual business email address
const businessEmail = "your-real-email@gmail.com";

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        formStatus.textContent = "Please complete all fields.";
        return;
    }

    if (businessEmail === "YOUR_EMAIL@example.com") {
        formStatus.textContent =
            "Please configure your business email in script.js first.";
        return;
    }

    const emailSubject = encodeURIComponent(subject);
    const emailBody = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nProject Details:\n" + message
    );

    const mailtoLink =
        "mailto:" + businessEmail +
        "?subject=" + emailSubject +
        "&body=" + emailBody;

    formStatus.textContent =
        "Opening your email application. Please send the prepared enquiry.";

    window.location.href = mailtoLink;
});

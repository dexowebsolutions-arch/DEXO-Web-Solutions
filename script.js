/* =========================================
   DEXO WEB SOLUTIONS
   Enhanced Main JavaScript
========================================= */

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.classList.toggle("open", isOpen);
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // Close the mobile menu with Escape.

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}


// HEADER SCROLL EFFECT

const header = document.getElementById("header");

function updateHeader() {
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 50);
    }
}

updateHeader();

window.addEventListener("scroll", updateHeader, {
    passive: true
});


// AUTOMATIC FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// CONTACT FORM — PREPARE A WHATSAPP MESSAGE

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const name =
            document.getElementById("name")?.value.trim() || "";

        const email =
            document.getElementById("email")?.value.trim() || "";

        const service =
            document.getElementById("service")?.value || "";

        const message =
            document.getElementById("message")?.value.trim() || "";


        // VALIDATION

        if (!name || !email || !service || !message) {
            alert("Please complete all required fields.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }


        // CREATE WHATSAPP MESSAGE

        const whatsappMessage =
`Hello DEXO Web Solutions!

I would like to inquire about your services.

Name: ${name}
Email: ${email}
Service Required: ${service}

Project Details:
${message}

I look forward to hearing from you.

Thank you!`;


        // OPEN WHATSAPP

        const whatsappURL =
            "https://wa.me/94772933601?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

    });
}


// SMOOTH SCROLLING FOR INTERNAL LINKS

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetID = link.getAttribute("href");

        if (!targetID || targetID === "#") {
            return;
        }

        const target = document.querySelector(targetID);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth",

                block: "start"
            });
        }

    });

});


// SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".service-card, .project-card, .value-item, .intro-grid, .contact-grid, .section-heading, .cta-content"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    currentObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}

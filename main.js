/* =========================
   TYPED TEXT
========================= */

document.addEventListener("DOMContentLoaded", function () {

    if (typeof Typed !== "undefined") {

        new Typed("#element", {
            strings: [
                "Web Developer",
                "Coder",
                "Problem Solver",
                "Learner",
                "Designer"
            ],
            typeSpeed: 70,
            backSpeed: 40,
            backDelay: 1200,
            loop: true
        });

    }


    /* =========================
       MOBILE MENU
    ========================= */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            if (navLinks.classList.contains("active")) {
                menuToggle.innerHTML = "✕";
            } else {
                menuToggle.innerHTML = "☰";
            }

        });


        /* Close menu after clicking a link */

        const links = navLinks.querySelectorAll("a");

        links.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");
                menuToggle.innerHTML = "☰";

            });

        });

    }


    /* =========================
       SCROLL REVEAL
    ========================= */

    const revealElements = document.querySelectorAll(
        ".about-box, .education-card, .skill-card, .project-card, .certificate-card, .soft-skill, .contact-box"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });


    const observer = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach(function (element) {
        observer.observe(element);
    });


    /* =========================
       ACTIVE NAV LINK
    ========================= */

    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", function () {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }

        });


        navItems.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === "#" + currentSection
            ) {
                link.classList.add("active");
            }

        });

    });


    /* =========================
       IMAGE ERROR HANDLING
    ========================= */

    const images = document.querySelectorAll("img");

    images.forEach(function (image) {

        image.addEventListener("error", function () {

            console.log(
                "Image not found: " + image.getAttribute("src")
            );

        });

    });


    /* =========================
       CURRENT YEAR
    ========================= */

    const footerYear = document.querySelector("footer p");

    if (footerYear) {

        const currentYear = new Date().getFullYear();

        footerYear.innerHTML =
            `© ${currentYear} Komal Yadav | CSE Student`;

    }

});
let autoScroll = true;
let scrollSpeed = 1;

function scrollPage() {
    if (autoScroll) {
        window.scrollBy(0, scrollSpeed);
    }

    if (window.innerHeight + window.scrollY >= document.body.scrollHeight) {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}


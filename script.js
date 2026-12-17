
// ========================================
// 1. MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    // Open and close mobile navigation
    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        // Change menu icon
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // Close menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });


    // Close menu when Escape key is pressed
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        }

    });

}


// ========================================
// 2. BACK TO TOP BUTTON
// ========================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    // Show button after scrolling down
    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });


    // Scroll smoothly to the top
    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


// ========================================
// 3. AUTOMATIC FOOTER YEAR
// ========================================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// ========================================
// 4. SCROLL REVEAL ANIMATIONS
// ========================================

const revealElements = document.querySelectorAll(
    ".about-section, .explore-section, .skills-section, .projects-section, .education-section, .contact-section"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach((element) => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} else {

    // Fallback for older browsers
    revealElements.forEach((element) => {

        element.classList.add("visible");

    });

}


// ========================================
// 5. ACTIVE NAVIGATION LINK
// ========================================

const sections = document.querySelectorAll("main section[id]");

const navigationLinks = document.querySelectorAll("#navLinks a");

if ("IntersectionObserver" in window && sections.length > 0) {

    const sectionObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    navigationLinks.forEach((link) => {

                        link.classList.remove("active-link");

                        if (
                            link.getAttribute("href") ===
                            `#${entry.target.id}`
                        ) {

                            link.classList.add("active-link");

                        }

                    });

                }

            });

        },

        {
            threshold: 0.4
        }

    );


    sections.forEach((section) => {

        sectionObserver.observe(section);

    });

}


// ========================================
// 6. CONSOLE MESSAGES
// ========================================

console.log("Welcome to Dattvi's Portfolio!");

console.log("Website loaded successfully!");

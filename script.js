
// Get navigation elements
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

const navigationItems = document.querySelectorAll(".nav-links a");


// Open and close mobile navigation
menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu after clicking a navigation link
navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Highlight the active navigation link
function updateActiveLink() {

    let currentSection = "";

    const sections = document.querySelectorAll("section[id]");

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}


// Update active link while scrolling
window.addEventListener("scroll", updateActiveLink);


// Set active link when page loads
window.addEventListener("load", updateActiveLink);


// Close mobile menu when screen becomes desktop size
window.addEventListener("resize", () => {

    if (window.innerWidth > 750) {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});

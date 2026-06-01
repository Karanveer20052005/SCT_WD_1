const navbar = document.getElementById("navbar");

console.log("JS Loaded");

window.addEventListener("scroll", () => {
    console.log(window.scrollY);

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
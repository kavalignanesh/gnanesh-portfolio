const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

function setNavigationOpen(isOpen) {
    nav.classList.toggle("open", isOpen);
    menu.setAttribute("aria-expanded", String(isOpen));
    menu.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
}

menu.addEventListener("click", () => {
    setNavigationOpen(menu.getAttribute("aria-expanded") !== "true");
});

nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNavigationOpen(false));
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        setNavigationOpen(false);
        menu.focus();
    }
});

const mobileNavigation = window.matchMedia("(max-width: 760px)");
mobileNavigation.addEventListener("change", (event) => {
    if (!event.matches) {
        setNavigationOpen(false);
    }
});

document.getElementById("year").textContent = new Date().getFullYear();

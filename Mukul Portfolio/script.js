// Simple scroll effect
window.addEventListener("scroll", () => {
    console.log("Scrolling...");
});
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
});

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
const viewProjectsBtn = document.getElementById("viewProjectsBtn");
const projectsSection = document.getElementById("projects");

viewProjectsBtn.addEventListener("click", () => {
    projectsSection.scrollIntoView({ behavior: "smooth" });
});
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    },
    {
        threshold: 0.15
    }
);

reveals.forEach(reveal => {
    observer.observe(reveal);
});
function copyPhone() {
    const phone = document.getElementById("phoneNumber").innerText;
    const copiedText = document.getElementById("copiedText");

    navigator.clipboard.writeText(phone).then(() => {
        copiedText.style.opacity = 1;

        setTimeout(() => {
            copiedText.style.opacity = 0;
        }, 1500);
    });
}


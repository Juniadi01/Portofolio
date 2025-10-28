// === 1. Navbar Mobile Menu ===
const menuBtn = document.querySelector('[command="show-modal"]');
const closeBtn = document.querySelector('[command="close"]');
const mobileMenu = document.getElementById("mobile-menu");

if (menuBtn && closeBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
        mobileMenu.showModal(); // buka menu
    });
    closeBtn.addEventListener("click", () => {
        mobileMenu.close(); // tutup menu
    });
}

// === 2. Smooth Scroll (backup kalau scroll-behavior tidak jalan di browser tertentu) ===
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function(e) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 1, // kasih offset lebih besar biar gak ketutupan navbar
                behavior: "smooth",
            });
        }
    });
});

// === 3. Efek Fade-in Saat Scroll ===
const fadeElements = document.querySelectorAll(".fade-in");
const revealOnScroll = () => {
    fadeElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add("visible");
        }
    });
};
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
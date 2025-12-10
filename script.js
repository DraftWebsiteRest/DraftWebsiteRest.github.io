// Existing hamburger function stays
function toggleMenu() {
    const menu = document.getElementById("menu");
    const burger = document.querySelector(".hamburger");
    menu.classList.toggle("open");
    burger.classList.toggle("open");
}

// Tab switching
const tabButtons = document.querySelectorAll(".tab-btn");
const tabs = document.querySelectorAll(".tab-content");

tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const tabTarget = btn.dataset.tab;

        tabButtons.forEach(b => b.classList.remove("active"));
        tabs.forEach(t => t.classList.remove("active"));

        btn.classList.add("active");
        document.getElementById(tabTarget).classList.add("active");
    });
});

// Animate elements on scroll
const faders = document.querySelectorAll('.fade-in-up');

const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

const navbar = document.querySelector('.navbar');
const hero = document.querySelector('.hero-image-container');
hero.style.marginTop = navbar.offsetHeight + 'px';

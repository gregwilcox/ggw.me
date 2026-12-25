// Kept in an external file (not inline) so the Content-Security-Policy
// can use script-src 'self' without 'unsafe-inline'.

// Turns on the scroll reveals and mobile menu styles in site.css.
document.documentElement.classList.add('js');

// Mobile nav toggle
const navLinks = document.getElementById('nav-links');
const navToggle = document.querySelector('.nav-toggle');

function setMenu(open) {
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
}

navToggle.addEventListener('click', () => {
    setMenu(!navLinks.classList.contains('open'));
});

navLinks.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        setMenu(false);
        navToggle.focus();
    }
});

// Nav border once the page is scrolled
const nav = document.getElementById('navbar');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 50);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Fade each section in once, then stop watching it
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

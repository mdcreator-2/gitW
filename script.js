/* ===========================================================
   SCRIPT.JS — Md Aamir Portfolio
   Handles: mobile menu toggle, active link highlighting,
   navbar background on scroll, and scroll-reveal animations.
   =========================================================== */

// ──────────────────── DOM ELEMENTS ────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const allLinks = document.querySelectorAll('.nav-link');

// ──────────────────── MOBILE MENU TOGGLE ────────────────────
// Opens / closes the mobile nav when the hamburger button is clicked.
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
});

// Close the mobile menu when a link is clicked
allLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
    });
});

// ──────────────────── NAVBAR SCROLL EFFECT ────────────────────
// Adds a solid background to the navbar once the user scrolls past 60px.
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ──────────────────── ACTIVE LINK HIGHLIGHTER ────────────────────
// Highlights the nav link that corresponds to the section currently
// visible in the viewport (using Intersection Observer).

const sections = document.querySelectorAll('section[id]');

const observerOptions = {
    root: null,               // viewport
    rootMargin: '-40% 0px -55% 0px',  // trigger around the middle of the viewport
    threshold: 0,
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('id');

            // Remove 'active' from all links, add to the matching one
            allLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${activeId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, observerOptions);

// Observe every section
sections.forEach(section => sectionObserver.observe(section));

// ──────────────────── SCROLL-REVEAL ANIMATION ────────────────────
// Elements with the class "reveal" fade-in and slide up when they
// enter the viewport. We add this class programmatically to key elements.

// Select elements that should animate on scroll
const revealTargets = document.querySelectorAll(
    '.section-title, .section-line, .about-grid, .skill-card, .contact-text, .social-grid, .contact .btn-lg'
);

// Add the "reveal" class to each target so CSS hides them initially
revealTargets.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);   // animate only once
        }
    });
}, {
    root: null,
    threshold: 0.15,   // trigger when 15% of the element is visible
});

revealTargets.forEach(el => revealObserver.observe(el));

// ──────────────────── SKILL CARD TILT EFFECT ────────────────────
// Adds a subtle 3D tilt effect when hovering over skill cards.
// Uses pointer position relative to the card to calculate rotation.

const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;   // pointer X relative to card
        const y = e.clientY - rect.top;    // pointer Y relative to card
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Calculate rotation (max ±8deg)
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';   // reset to CSS default
    });
});

// ──────────────────── CONSOLE EASTER EGG ────────────────────
console.log(
    '%c👋 Hey there! Thanks for checking out my portfolio.\n   — Md Aamir',
    'color: #7c3aed; font-size: 14px; font-weight: bold;'
);

function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    const target = document.getElementById(pageId);
    if (target) target.classList.add('active');

    window.scrollTo(0, 0);
}

function handleSubmit(event) {
    event.preventDefault();
    const successEl = document.getElementById('successMessage');
    const formEl = document.getElementById('registrationForm');

    if (successEl) successEl.style.display = 'block';
    if (formEl) formEl.reset();

    setTimeout(() => {
        if (successEl) successEl.style.display = 'none';
    }, 5000);
}

// PAGE INIT
document.addEventListener('DOMContentLoaded', () => {
    // form submit
    const form = document.getElementById('registrationForm');
    if (form) form.addEventListener('submit', handleSubmit);

    // auto carousel
    initCarousel('.carousel-viewport', { interval: 3000, gap: 16 });

    // FAQ TOGGLE
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        if (question) {
            question.addEventListener("click", () => {
                item.classList.toggle("active");
            });
        }
    });

    // Mobile nav toggle
    const navToggle = document.getElementById('navToggle');
    const navEl = document.querySelector('nav');
    if (navToggle && navEl) {
        navToggle.addEventListener('click', () => {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', String(!expanded));
            navEl.classList.toggle('nav-open');
        });

        // Close nav when a link is clicked
        const navLinks = navEl.querySelectorAll('.nav-links a');
        navLinks.forEach(a => a.addEventListener('click', () => {
            navEl.classList.remove('nav-open');
            navToggle.setAttribute('aria-expanded', 'false');
        }));
    }
});

// AUTOPLAY CAROUSEL
function startAutoCarousel() {
    const viewport = document.querySelector('.carousel-viewport');
    const track = viewport.querySelector('.carousel-track');
    let slides = Array.from(track.children);
    const gap = 10; // match CSS gap
    

    // Clone FIRST slide → append at end (for looping)
    const firstClone = slides[0].cloneNode(true);
    track.appendChild(firstClone);

    slides = Array.from(track.children);

    let index = 0;
    let slideWidth = slides[0].getBoundingClientRect().width + 
                 parseInt(getComputedStyle(slides[0]).marginRight);
    track.style.width = `${slides.length * slideWidth}px`;

    function nextSlide() {
        index++;
        track.style.transition = "transform 0.5s ease";
        track.style.transform = `translateX(-${index * slideWidth}px)`;

        // when reaching the clone
        if (index === slides.length - 2) {
            track.addEventListener("transitionend", resetToStart);
        }
    }

    function resetToStart() {
        track.removeEventListener("transitionend", resetToStart);
        track.style.transition = "none";
        index = 0;
        track.style.transform = "translateX(0px)";

        // Force reflow so next transition runs normally
        track.offsetHeight;
        track.style.transition = "transform 0.5s ease";
    }

    setInterval(nextSlide, 2500); // autoplay timing
}

document.addEventListener("DOMContentLoaded", startAutoCarousel);
function initCarousel(viewportSelector, options = {}) {
    const viewport = document.querySelector(viewportSelector);
    const track = viewport.querySelector('.carousel-track');
    let slides = Array.from(track.children);
    const gap = options.gap || 16;
}


// Smart autoplay for welcome audio: tries to play after user interaction
function enableSmartAutoplay() {
    const audio = document.getElementById("welcomeAudio");
    if (!audio) return;
    let hasPlayed = false;

    function tryPlay() {
        if (!hasPlayed) {
            audio.play()
                .then(() => {
                    hasPlayed = true;
                    document.removeEventListener("click", tryPlay);
                    document.removeEventListener("scroll", tryPlay);
                    document.removeEventListener("keydown", tryPlay);
                })
                .catch(err => {
                    console.log("Autoplay blocked:", err);
                });
        }
    }

    document.addEventListener("click", tryPlay);
    document.addEventListener("scroll", tryPlay);
    document.addEventListener("keydown", tryPlay);
}

// Initialize smart autoplay once DOM is ready
document.addEventListener('DOMContentLoaded', enableSmartAutoplay);
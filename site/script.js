// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Add active state to navigation on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// No form submission needed - contact is via phone

// Header shadow on scroll
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all class cards and program cards
document.querySelectorAll('.class-card, .program-card, .bio-section').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Keep footer copyright year current
document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });


// ===== Design preview: schedule helpers =====
(() => {
    const MONTHS = {Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11};
    const today = new Date(); today.setHours(0, 0, 0, 0);
    document.querySelectorAll('.session-dates').forEach(block => {
        const year = parseInt((block.querySelector('h4')?.textContent.match(/\d{4}/) || [])[0], 10);
        if (!year) return;
        let marked = false;
        block.querySelectorAll('li').forEach(li => {
            const m = li.textContent.match(/([A-Z][a-z]{2})\s*(\d+)\s*[–-]\s*([A-Z][a-z]{2})\s*(\d+)/);
            if (!m) return;
            const start = new Date(year, MONTHS[m[1]], +m[2]);
            const end = new Date(year, MONTHS[m[3]], +m[4]);
            if (end < today) { li.classList.add('past'); return; }
            if (!marked) {
                li.classList.add('next');
                li.dataset.label = start <= today ? 'Running now' : 'Next';
                marked = true;
            }
        });
    });
    const chips = document.querySelectorAll('.town-filter .chip');
    chips.forEach(chip => chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.toggle('active', c === chip));
        const f = chip.dataset.filter;
        document.querySelectorAll('.class-card[data-town]').forEach(card => {
            card.classList.toggle('hidden', f !== 'all' && card.dataset.town !== f);
        });
    }));
})();

// Initialize ScrollReveal
const sr = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 2000,
    reset: false
});

// Hero Section Animations
sr.reveal('.hero__title', { delay: 200 });
sr.reveal('.hero__subtitle', { delay: 400 });
sr.reveal('.btn--primary', { delay: 600 });

// About Section Animations
sr.reveal('.section.title', { delay: 200 });
sr.reveal('.about__image', { origin: 'left', delay: 400 });
sr.reveal('.about__text', { origin: 'right', delay: 600 });

// Projects Section Animations
sr.reveal('.project-card', {
    interval: 200,
    origin: 'bottom'
});

// Contact Section Animations
sr.reveal('.contact__text', { delay: 200 });
sr.reveal('.btn--large', { delay: 400 });

// Footer Animations
sr.reveal('.social-links', { delay: 200, origin: 'bottom' });
sr.reveal('.back-to-top', { delay: 400, origin: 'bottom' });

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
// UMass Robotics Club: site behaviour

// Mobile navigation toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  const closeNav = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  };

  // Close the mobile menu with Escape or after following an in-page link
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      closeNav();
      toggle.focus();
    }
  });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeNav();
  });
}

// Reveal sections as they scroll into view
const reveals = document.querySelectorAll('.reveal');

// Sections already on screen when the page opens appear at once, without
// fading, so nothing visible on load waits on the animation
reveals.forEach((el) => {
  if (el.getBoundingClientRect().top < window.innerHeight) {
    el.style.transition = 'none';
    el.classList.add('is-visible');
    void el.offsetHeight; // apply the visible state before restoring transitions
    el.style.transition = '';
  }
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -80px 0px', threshold: 0.05 });

  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}

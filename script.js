const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}));
const sections = [...document.querySelectorAll('main section[id]')];
const links = [...navigation.querySelectorAll('a[href^="#"]')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-25% 0px -60% 0px' });
  sections.forEach(section => observer.observe(section));
}

// GitHub Pages is static: hand off the inquiry to the visitor's email app.
const interestForm = document.querySelector('#interest-form');
interestForm?.addEventListener('submit', event => {
  event.preventDefault();
  if (!interestForm.reportValidity()) return;
  const email = interestForm.elements.email.value.trim();
  const notes = interestForm.elements.notes.value.trim();
  const subject = encodeURIComponent('UMass Robotics Club — Membership Inquiry');
  const body = encodeURIComponent(`From: ${email}\n\nInterests / notes:\n${notes || '(none provided)'}`);
  window.location.href = `mailto:umr-rso@umass.edu?subject=${subject}&body=${body}`;
});

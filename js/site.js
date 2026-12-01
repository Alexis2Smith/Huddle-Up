/* Huddle Up N Travel site script */
document.documentElement.classList.add('js');

/* Mobile menu: keeps aria-expanded in sync, closes on link tap or Escape */
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (menuButton && nav) {
  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  };
  menuButton.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      menuButton.focus();
    }
  });
}

/* Reveal-on-scroll. Content stays visible if this script never runs. */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  reveals.forEach((el) => revealObserver.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('visible'));
}

document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

/* Trip request prefill: index.html?trip=London#contact fills the inquiry form */
const params = new URLSearchParams(location.search);
const trip = params.get('trip');
const destination = document.getElementById('destination');
if (trip && destination) {
  destination.value = trip;
  const service = document.getElementById('service-type');
  if (service) service.value = 'Join an Upcoming Group Trip';
  const details = document.getElementById('details');
  if (details && !details.value) {
    details.value = params.get('waitlist')
      ? 'Please add me to the waitlist for ' + trip + '.'
      : 'I would like to reserve a spot on the ' + trip + ' trip.';
  }
}

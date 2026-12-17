// ---- Settings ---------------------------------------------------------------
// Where quote requests go. Put your business email here.
// Optional: to receive requests without opening the visitor's email app, sign up
// for a form service (e.g. Formspree), and paste its endpoint URL into FORM_ENDPOINT.
const CONTACT_EMAIL = 'hello@example.com';
const FORM_ENDPOINT = '';
// -----------------------------------------------------------------------------

const nav = document.getElementById('nav');
const menuBtn = document.querySelector('.menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

// Nav background once the page scrolls
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileMenu.hidden = !open;
  nav.classList.toggle('open', open);
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
mobileMenu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  io.observe(el);
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Quote form
const form = document.getElementById('quote-form');
const note = form.querySelector('.form-note');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name').trim();
  const email = data.get('email').trim();

  let firstBad = null;
  [['name', name !== ''], ['email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)]].forEach(([field, ok]) => {
    const input = form.elements[field];
    input.setAttribute('aria-invalid', String(!ok));
    if (!ok && !firstBad) firstBad = input;
  });
  if (firstBad) { note.textContent = 'Please add your name and a valid email.'; firstBad.focus(); return; }

  const needs = data.getAll('need').join(', ') || 'Not sure yet';
  const business = data.get('business').trim() || '-';
  const message = data.get('message').trim() || '-';

  if (FORM_ENDPOINT) {
    note.textContent = 'Sending…';
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: data });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      note.textContent = `Thanks, ${name}! We'll be in touch within one business day.`;
    } catch {
      note.textContent = `Something went wrong. Please email us at ${CONTACT_EMAIL}.`;
    }
    return;
  }

  // No form service set up: open the visitor's email app with the request filled in.
  const body = `Name: ${name}\nEmail: ${email}\nBusiness: ${business}\nInterested in: ${needs}\n\n${message}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Quote request from ${name}`)}&body=${encodeURIComponent(body)}`;
  note.textContent = `Opening your email app… If nothing opens, email us at ${CONTACT_EMAIL}.`;
});

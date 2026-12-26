// Edit contact details here. Every link and label on the page is filled from this object.
const CONTACT = {
  phone: '+91 00000 00000',      // PLACEHOLDER
  whatsapp: '910000000000',      // PLACEHOLDER: country code + number, digits only
  email: 'contact@example.com',  // PLACEHOLDER
  address: 'Office address, City, State, PIN', // PLACEHOLDER
  registration: 'DSA / registration details: to be added', // PLACEHOLDER: e.g. partner bank DSA code
};

const fill = {
  phone: el => { el.href = `tel:${CONTACT.phone.replace(/\s/g, '')}`; el.textContent ||= CONTACT.phone; },
  whatsapp: el => { el.href = `https://wa.me/${CONTACT.whatsapp}`; el.textContent ||= `+${CONTACT.whatsapp}`; },
  email: el => { el.href = `mailto:${CONTACT.email}`; el.textContent = CONTACT.email; },
  address: el => { el.textContent = CONTACT.address; },
  registration: el => { el.textContent = CONTACT.registration; },
};

document.querySelectorAll('[data-contact]').forEach(el => fill[el.dataset.contact](el));

const STARTED = new Date(2011, 7, 8); // 8 Aug 2011: experience is counted in full years from this date
const now = new Date();
const years = now.getFullYear() - STARTED.getFullYear()
  - (now < new Date(now.getFullYear(), STARTED.getMonth(), STARTED.getDate()) ? 1 : 0);
document.querySelectorAll('[data-years]').forEach(el => { el.textContent = `${years} years`; });
document.getElementById('year').textContent = now.getFullYear();

const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
const setMenu = open => { menu.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); };
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));

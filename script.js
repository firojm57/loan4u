// Contact details: edit here. Leave a value empty ('') to hide everything that uses it.
const CONTACT = {
  phone: '+91 96739 91917',
  whatsapp: '919673991917', // country code + number, digits only
  email: 'getplloan@gmail.com',
  address: '',
  registration: '', // e.g. "DSA code: ..." for partner banks
};
const STARTED = new Date(2011, 7, 8); // 8 Aug 2011: years of experience are counted from here

const WHATSAPP_TEXT = encodeURIComponent("Hi Naushad, I'd like help with a loan.");
const fill = {
  phone: el => { el.href = `tel:${CONTACT.phone.replace(/\s/g, '')}`; },
  whatsapp: el => { el.href = `https://wa.me/${CONTACT.whatsapp}?text=${WHATSAPP_TEXT}`; },
  email: el => { el.href = `mailto:${CONTACT.email}`; },
  address: el => { el.textContent = CONTACT.address; },
  registration: el => { el.textContent = CONTACT.registration; },
};
document.querySelectorAll('[data-contact]').forEach(el => {
  const key = el.dataset.contact;
  CONTACT[key] ? fill[key](el) : el.remove();
});
document.querySelectorAll('[data-text]').forEach(el => { el.textContent = CONTACT[el.dataset.text]; });

const now = new Date();
const years = now.getFullYear() - STARTED.getFullYear()
  - (now < new Date(now.getFullYear(), STARTED.getMonth(), STARTED.getDate()) ? 1 : 0);
document.querySelectorAll('[data-years]').forEach(el => { el.textContent = `${years} years`; });
document.getElementById('year').textContent = now.getFullYear();

const header = document.querySelector('.header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
const setMenu = open => { menu.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); };
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));

const reveal = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

// Partner logos loop on phones: a hidden copy of the list makes the scroll seamless.
const partners = document.querySelector('.partner-list');
const copy = partners.cloneNode(true);
copy.setAttribute('aria-hidden', 'true');
partners.after(copy);


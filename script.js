// Contact details: edit here. Leave a value empty ('') to hide everything that uses it.
const CONTACT = {
  phone: '+91 96739 91917',
  whatsapp: '919673991917', // country code + number, digits only
  email: '',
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

// Meteor: rests top left with a heartbeat, flies along a dip-then-climb path as the page scrolls, lands when scrolling stops.
const meteor = document.querySelector('.meteor');
const trailCanvas = document.querySelector('.meteor-trail');
const ctx = trailCanvas.getContext('2d');
const smooth = matchMedia('(prefers-reduced-motion: no-preference)').matches;
const CHART = [[0, 0], [0.12, 0.35], [0.22, 0.25], [0.34, 0.7], [0.46, 1], [0.58, 0.65], [0.68, 0.8], [0.8, 0.35], [0.9, 0.45], [1, 0.05]];
const TRAIL = 24;
let path = [], lens = [], trail = [], cur = 0, goal = 0, frame = null;

const progress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
};

const pointAt = p => {
  const len = p * lens.at(-1);
  let i = 0;
  while (i < lens.length - 2 && lens[i + 1] < len) i++;
  const f = (len - lens[i]) / (lens[i + 1] - lens[i]);
  const [x0, y0] = path[i], [x1, y1] = path[i + 1];
  return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f];
};

const drawTrail = () => {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  ctx.lineCap = 'round';
  for (let i = 1; i < trail.length; i++) {
    const t = i / trail.length;
    ctx.strokeStyle = `rgba(242, 140, 40, ${t * 0.8})`;
    ctx.lineWidth = 1 + t * 5;
    ctx.beginPath();
    ctx.moveTo(...trail[i - 1]);
    ctx.lineTo(...trail[i]);
    ctx.stroke();
  }
};

const tick = () => {
  cur += smooth ? (goal - cur) * 0.08 : goal - cur;
  if (Math.abs(goal - cur) < 0.0005) cur = goal;
  const head = pointAt(cur);
  meteor.style.transform = `translate(${head[0]}px, ${head[1]}px)`;
  if (cur !== goal) trail.push(head);
  if (trail.length > TRAIL || (cur === goal && trail.length)) trail.shift();
  drawTrail();
  if (cur === goal && !trail.length) {
    frame = null;
    meteor.classList.add('beat');
    return;
  }
  frame = requestAnimationFrame(tick);
};
const fly = () => {
  goal = progress();
  meteor.classList.remove('beat');
  frame ??= requestAnimationFrame(tick);
};

const layout = () => {
  const dpr = devicePixelRatio || 1;
  trailCanvas.width = innerWidth * dpr;
  trailCanvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const top = header.offsetHeight + 18, bottom = innerHeight - 110, left = 18, right = innerWidth - 18;
  path = CHART.map(([x, y]) => [left + (right - left) * x, top + (bottom - top) * y]);
  lens = path.map((p, i) => (i ? Math.hypot(p[0] - path[i - 1][0], p[1] - path[i - 1][1]) : 0));
  lens.forEach((_, i) => { if (i) lens[i] += lens[i - 1]; });
  trail = [];
  cur = goal = progress();
  fly();
};

addEventListener('scroll', fly, { passive: true });
addEventListener('resize', layout);
layout();

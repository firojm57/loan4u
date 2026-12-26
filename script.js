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

// Growth line: one milestone per section. The dot follows the scroll, then settles on the nearest milestone.
const growth = document.querySelector('.growth');
const line = growth.querySelector('.growth-line');
const dot = growth.querySelector('.growth-dot');
const sections = [...document.querySelectorAll('main > section')];
const smooth = matchMedia('(prefers-reduced-motion: no-preference)').matches;
const PAD = 8;
let pts = [], lens = [], cur = 0, target = 0, settled = false, frame = null, settleTimer;

const draw = len => {
  line.style.strokeDashoffset = lens.at(-1) - len;
  let i = 0;
  while (i < lens.length - 2 && lens[i + 1] < len) i++;
  const f = (len - lens[i]) / (lens[i + 1] - lens[i]);
  const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
  dot.setAttribute('transform', `translate(${x0 + (x1 - x0) * f} ${y0 + (y1 - y0) * f})`);
};

const tick = () => {
  cur += smooth ? (target - cur) * 0.12 : target - cur;
  if (Math.abs(target - cur) < 0.3) cur = target;
  draw(cur);
  frame = cur === target ? null : requestAnimationFrame(tick);
  if (!frame && settled) dot.classList.add('rest');
};
const animate = () => { frame ??= requestAnimationFrame(tick); };

const scrollTarget = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  const tops = sections.map(s => Math.min(s.offsetTop, max));
  const last = tops.length - 1;
  tops[last] = max;
  let i = 0;
  while (i < last && tops[i + 1] <= scrollY) i++;
  if (i === last) return lens[last];
  const f = Math.max(0, (scrollY - tops[i]) / (tops[i + 1] - tops[i]));
  return lens[i] + f * (lens[i + 1] - lens[i]);
};

const settle = () => {
  target = lens.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a));
  settled = true;
  animate();
};

const follow = () => {
  settled = false;
  dot.classList.remove('rest');
  target = scrollTarget();
  animate();
  clearTimeout(settleTimer);
  settleTimer = setTimeout(settle, 160);
};

const layout = () => {
  const { width: w, height: h } = growth.getBoundingClientRect();
  const last = sections.length - 1;
  growth.setAttribute('viewBox', `0 0 ${w} ${h}`);
  pts = sections.map((_, i) => {
    const rise = (i / last) ** 1.3 - (i % 2 && i < last ? 0.1 : 0); // upward trend with small dips
    return [PAD + (w - 2 * PAD) * i / last, h - PAD - (h - 2 * PAD) * Math.max(0, rise)];
  });
  lens = pts.map((p, i) => (i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0));
  lens.forEach((_, i) => { if (i) lens[i] += lens[i - 1]; });
  const points = pts.join(' ');
  growth.querySelector('.growth-track').setAttribute('points', points);
  line.setAttribute('points', points);
  line.style.strokeDasharray = lens[last];
  growth.querySelector('.growth-marks').innerHTML = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('');
  cur = target = scrollTarget();
  draw(cur);
  settle();
};

addEventListener('scroll', follow, { passive: true });
addEventListener('resize', layout);
layout();

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const reveals = document.querySelectorAll('.reveal, .section-reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
reveals.forEach(el => observer.observe(el));

const parallaxEls = document.querySelectorAll('.parallax');
const giantType = document.querySelectorAll('.giant-type');
let ticking = false;

function updateMotion(){
  const vh = window.innerHeight;
  parallaxEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    const speed = Number(el.dataset.speed || 0.15);
    const center = rect.top + rect.height / 2;
    const delta = (vh / 2 - center) * speed;
    el.style.setProperty('--parallax', `${clamp(delta, -110, 110)}px`);
  });
  const y = window.scrollY;
  giantType.forEach((el, i) => {
    const rect = el.getBoundingClientRect();
    const offset = clamp((vh / 2 - (rect.top + rect.height/2)) * (i ? .11 : -.08), -70, 70);
    el.style.transform = `translate3d(${offset}px,0,0)`;
  });
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateMotion);
    ticking = true;
  }
}, { passive: true });
updateMotion();

const menuBtn = document.querySelector('.menu-btn');
const overlay = document.querySelector('.menu-overlay');
const closeMenu = document.querySelector('.close-menu');
menuBtn?.addEventListener('click', () => {
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
});
closeMenu?.addEventListener('click', () => {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
});
overlay?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
}));

// Gentle cursor interaction for images/interactive labels.
const interactive = document.querySelectorAll('.gallery-art, .hero-art, .split-right, .contact-link');
interactive.forEach(el => {
  el.addEventListener('mousemove', e => {
    if (window.innerWidth < 901) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    el.style.setProperty('--mx', `${x * 10}px`);
    el.style.setProperty('--my', `${y * 10}px`);
    if (el.classList.contains('gallery-art') || el.classList.contains('hero-art')) {
      el.style.filter = `drop-shadow(${x * 5}px ${y * 7}px 0 rgba(8,16,38,.08))`;
    }
  });
  el.addEventListener('mouseleave', () => {
    el.style.removeProperty('--mx');
    el.style.removeProperty('--my');
    if (el.classList.contains('gallery-art') || el.classList.contains('hero-art')) el.style.removeProperty('filter');
  });
});

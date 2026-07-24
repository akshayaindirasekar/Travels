// ── ANIMATED COUNTERS ──
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = 'true';
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter-val[data-target]').forEach(el => counterObserver.observe(el));

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ── MOBILE MENU ──
function toggleMenu() {
  document.getElementById('mobileNav').classList.toggle('open');
  document.getElementById('mobileOverlay').classList.toggle('open');
}
function closeMenu() {
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('mobileOverlay').classList.remove('open');
}

// ── SCROLL REVEAL ──
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => observer.observe(el));

// ── ACTIVE NAV LINK ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--gold)' : '';
  });
});

// ── SET MIN DATE ──
const dateInput = document.getElementById('fdate');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

// ── BOOKING FORM → WHATSAPP ──
document.getElementById('bookingForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name    = document.getElementById('fname').value.trim();
  const phone   = document.getElementById('fphone').value.trim();
  const pickup  = document.getElementById('fpickup').value.trim();
  const drop    = document.getElementById('fdrop').value.trim();
  const date    = document.getElementById('fdate').value;
  const vehicle = document.getElementById('fvehicle').value;

  if (!name || !phone || !pickup || !drop || !date || !vehicle) {
    alert('Please fill in all fields before submitting.');
    return;
  }

  const msg =
    `Hello OM SAKTHI TRAVELS,%0A%0A` +
    `Name: ${encodeURIComponent(name)}%0A` +
    `Phone: ${encodeURIComponent(phone)}%0A` +
    `Pickup Location: ${encodeURIComponent(pickup)}%0A` +
    `Drop Location: ${encodeURIComponent(drop)}%0A` +
    `Travel Date: ${encodeURIComponent(date)}%0A` +
    `Vehicle: ${encodeURIComponent(vehicle)}%0A%0A` +
    `Please contact me regarding this booking.`;

  window.open(`https://wa.me/918111036803?text=${msg}`, '_blank');
});

// ── SMOOTH HERO SCROLL INDICATOR ──
const heroScroll = document.querySelector('.hero-scroll');
if (heroScroll) {
  heroScroll.addEventListener('click', () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  });
  heroScroll.style.cursor = 'pointer';
}

// ── GOLD PARTICLE TRAIL (subtle) ──
document.addEventListener('mousemove', (e) => {
  if (Math.random() > 0.85) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position:fixed; pointer-events:none; z-index:9999;
      width:4px; height:4px; border-radius:50%;
      background:var(--gold); opacity:0.6;
      left:${e.clientX}px; top:${e.clientY}px;
      transition: all 0.8s ease;
    `;
    document.body.appendChild(dot);
    setTimeout(() => { dot.style.opacity = '0'; dot.style.transform = 'scale(0)'; }, 50);
    setTimeout(() => dot.remove(), 850);
  }
});

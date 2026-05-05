/* ==========================================================
   MAIN.JS — Dhanlakshmi Group
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHamburger();
  initScrollReveal();
  initSmoothScroll();
  initScrollSpy();
  initVideoPlaceholder();
  initContactForm();
});

/* ----------------------------------------------------------
   NAVBAR — .scrolled after 60px
   ---------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const handler = () => navbar.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', handler, { passive: true });
  handler();
}

/* ----------------------------------------------------------
   HAMBURGER MENU
   ---------------------------------------------------------- */
function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const open = btn.classList.toggle('open');
    links.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      links.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ----------------------------------------------------------
   SCROLL REVEAL
   ---------------------------------------------------------- */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    }),
    { threshold: 0.10, rootMargin: '0px 0px -40px 0px' }
  );
  els.forEach(el => observer.observe(el));
}

/* ----------------------------------------------------------
   SMOOTH SCROLL — offset for fixed navbar
   ---------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const navH = document.getElementById('navbar')?.offsetHeight ?? 80;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ----------------------------------------------------------
   SCROLL SPY — highlight active nav link
   ---------------------------------------------------------- */
function initScrollSpy() {
  const sectionIds = ['hero', 'about', 'products', 'sustainability', 'clientele', 'contact'];
  const sections   = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  const links      = document.querySelectorAll('.nav-links a[data-section]');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const active = document.querySelector(`.nav-links a[data-section="${e.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    },
    { rootMargin: '-30% 0px -60% 0px' }
  );
  sections.forEach(s => observer.observe(s));
}

/* ----------------------------------------------------------
   VIDEO PLACEHOLDER — clicking opens YouTube in new tab
   or plays embedded iframe. Drop in your actual URL.
   ---------------------------------------------------------- */
function initVideoPlaceholder() {
  const placeholder = document.querySelector('.video-placeholder');
  if (!placeholder) return;

  // Replace this URL with the actual YouTube video URL
  const VIDEO_URL = 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID';

  placeholder.addEventListener('click', () => {
    // If you want to swap to an embed instead, replace the
    // placeholder with an <iframe> on click:
    const iframe = document.createElement('iframe');
    iframe.src = VIDEO_URL.replace('watch?v=', 'embed/') + '?autoplay=1&rel=0';
    iframe.allow = 'autoplay; fullscreen';
    iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:none;border-radius:inherit;';
    placeholder.appendChild(iframe);
    placeholder.querySelector('.video-play-btn').style.display = 'none';
    placeholder.querySelector('.video-label').style.display = 'none';
  });
}

/* ----------------------------------------------------------
   CONTACT FORM
   ---------------------------------------------------------- */
function initContactForm() {
  const form  = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  const msg   = document.getElementById('toastMsg');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const required = form.querySelectorAll('[required]');
    let valid = true;

    required.forEach(field => {
      const ok =
        field.value.trim() !== '' &&
        (field.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
      field.style.borderColor = ok ? '' : '#DC2626';
      if (!ok) valid = false;
    });

    if (!valid) {
      showToast('Please fill in all required fields.', false);
      return;
    }

    // Replace with your real form submission endpoint
    showToast('Enquiry sent! We\'ll be in touch within one business day.', true);
    form.reset();
    form.querySelectorAll('input, select, textarea').forEach(f => {
      f.style.borderColor = '';
    });
  });

  function showToast(message, success = true) {
    msg.textContent = message;
    const icon = toast.querySelector('svg');
    icon.style.color = success ? '#22c55e' : '#DC2626';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4800);
  }

  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => { field.style.borderColor = ''; });
  });
}

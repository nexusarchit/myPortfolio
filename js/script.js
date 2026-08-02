// ============================================
// ARCHIT ANAND — PORTFOLIO
// Vanilla JS — mobile nav + scroll animations
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Mobile nav toggle ---- */
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    siteNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Only one project card open at a time ---- */
  const projectCards = document.querySelectorAll('.proj');
  projectCards.forEach(card => {
    card.addEventListener('toggle', () => {
      if (card.open) {
        projectCards.forEach(other => { if (other !== card) other.open = false; });
      }
    });
  });

  /* ---- LinkedIn placeholder warning ---- */
  const linkedinLink = document.getElementById('linkedin-link');
  if (linkedinLink) {
    linkedinLink.addEventListener('click', (e) => {
      if (linkedinLink.getAttribute('href') === '#') {
        e.preventDefault();
        console.warn('Add your LinkedIn URL in index.html (id="linkedin-link").');
      }
    });
  }

  if (prefersReducedMotion) return; // skip all scroll-animation setup for reduced-motion users

  /* =========================================================
     SCROLL PROGRESS BAR — fills like a ruler as you read down
  ========================================================= */
  const progressBar = document.getElementById('scroll-progress');
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* =========================================================
     STAGGERED REVEAL — assign directional classes + delays
     to groups of related elements before observing them
  ========================================================= */
  const stagger = (selector, cls, delayStep = 0.08) => {
    document.querySelectorAll(selector).forEach(group => {
      Array.from(group.children).forEach((child, i) => {
        child.classList.add(cls);
        child.style.setProperty('--delay', `${i * delayStep}s`);
      });
    });
  };

  stagger('.skills-grid', 'reveal');
  stagger('.cert-grid', 'reveal');
  stagger('.timeline', 'reveal-left');
  stagger('.mini-specs', 'reveal');

  // project cards alternate left / right for a bit of rhythm
  document.querySelectorAll('#work .grid').forEach(group => {
    Array.from(group.children).forEach((child, i) => {
      child.classList.add(i % 2 === 0 ? 'reveal-left' : 'reveal-right');
      child.style.setProperty('--delay', `${i * 0.1}s`);
    });
  });

  // hero: headline block fades/slides up, spec panel slides in from the right
  const heroText = document.querySelector('.hero-grid > div:first-child');
  const heroAnnotation = document.querySelector('.hero .annotation');
  if (heroText) heroText.classList.add('reveal');
  if (heroAnnotation) { heroAnnotation.classList.add('reveal-right'); heroAnnotation.style.setProperty('--delay', '0.15s'); }

  // about lead + mini-specs
  const aboutLead = document.querySelector('.about-grid .lead');
  if (aboutLead) aboutLead.classList.add('reveal');

  // contact block
  const contactText = document.querySelector('.contact-grid > div:first-child');
  const contactAnnotation = document.querySelector('.contact-grid .annotation');
  if (contactText) contactText.classList.add('reveal');
  if (contactAnnotation) { contactAnnotation.classList.add('reveal-right'); contactAnnotation.style.setProperty('--delay', '0.15s'); }

  /* =========================================================
     INTERSECTION OBSERVER — trigger the reveals + line-draws
  ========================================================= */
  const revealTargets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => revealObserver.observe(el));

  // section-head divider lines draw outward on scroll
  const headObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('line-drawn');
        headObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('.section-head').forEach(el => headObserver.observe(el));

});

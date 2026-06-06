/* ============================================================
   HELO DIGITAL — main.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // Dispara apenas uma vez
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => revealObserver.observe(el));


  /* ── 2. STAGGER EM GRIDS ── */
  const staggerSelectors = [
    '.levels__grid   .level-card',
    '.services__grid .service-card',
    '.regions__grid  .region-item',
  ];

  staggerSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.07}s`;
    });
  });


  /* ── 3. NAV: FUNDO AO ROLAR ── */
  const nav = document.querySelector('.nav');

  const updateNav = () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();


  /* ── 4. MENU MOBILE ── */
  const hamburger = document.querySelector('.nav__hamburger');
  const navLinks  = document.querySelector('.nav__links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('nav__links--open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Fechar ao clicar em link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('nav__links--open');
        hamburger.setAttribute('aria-expanded', false);
      });
    });
  }


  /* ── 5. LINK ATIVO NA NAV AO ROLAR ── */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach(a => {
            a.classList.toggle('nav__link--active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(sec => sectionObserver.observe(sec));


  /* ── 6. CONTADOR ANIMADO NOS STATS ── */
  const counters = document.querySelectorAll('[data-count]');

  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el     = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const duration = 1400;
        const start  = performance.now();

        const step = (now) => {
          const elapsed  = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Easing out quart
          const eased    = 1 - Math.pow(1 - progress, 4);
          const value    = Math.round(eased * target);
          el.textContent = value + suffix;
          if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
        countObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => countObserver.observe(el));

});
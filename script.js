/* ═══════════════════════════════════════════════════
   PORTFOLIO — script.js
═══════════════════════════════════════════════════ */

/* ─── Custom Cursor ─────────────────────────────── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Follower lags behind using lerp
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover effect on interactive elements
  const interactives = 'a, button, .bento-card, .skill-pill, .social-link';
  document.querySelectorAll(interactives).forEach(el => {
    el.addEventListener('mouseenter', () => follower.classList.add('hovering'));
    el.addEventListener('mouseleave', () => follower.classList.remove('hovering'));
  });

  document.addEventListener('mousedown', () => follower.classList.add('clicking'));
  document.addEventListener('mouseup',   () => follower.classList.remove('clicking'));
})();


/* ─── Scroll Reveal ─────────────────────────────── */
(function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('visible'), delay);
      observer.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
})();


/* ─── Navbar: hide on scroll down, show on scroll up ─ */
(function initNavBehavior() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;
    if (currentY > lastScrollY && currentY > 80) {
      navbar.classList.add('hidden');
    } else {
      navbar.classList.remove('hidden');
    }
    lastScrollY = currentY;
  }, { passive: true });
})();


/* ─── Active Nav Link on Scroll ─────────────────── */
(function initActiveNav() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  if (!navLinks.length || !sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));
})();


/* ─── Hero Parallax ─────────────────────────────── */
(function initParallax() {
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (!parallaxEls.length) return;

  function onScroll() {
    const scrollY = window.scrollY;
    parallaxEls.forEach(el => {
      const rate = parseFloat(el.dataset.parallax || 0.1);
      el.style.transform = `translateY(${scrollY * rate}px)`;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();



/* ─── Project Filter ────────────────────────────── */
(function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.bento-card');
  if (!filterBtns.length || !cards.length) return;

  // Repeating 6-cycle bento span pattern: [5,4,3, 3,5,4]
  const SPANS = [5, 4, 3, 3, 5, 4];

  function applyFilter(category) {
    const all = [...cards];

    // Phase 1: fade everything out
    all.forEach(card => {
      card.style.opacity   = '0';
      card.style.transform = 'translateY(8px) scale(0.97)';
    });

    setTimeout(() => {
      // Phase 2: reassign layout while invisible
      let idx = 0;
      all.forEach(card => {
        const match = category === 'all' || card.dataset.category === category;
        if (match) {
          card.classList.remove('bento-col-5', 'bento-col-4', 'bento-col-3');
          card.classList.add(`bento-col-${SPANS[idx % 6]}`);
          card.style.display = '';
          idx++;
        } else {
          card.style.display   = 'none';
          card.style.opacity   = '';
          card.style.transform = '';
        }
      });

      // Phase 3: fade visible cards back in
      requestAnimationFrame(() => requestAnimationFrame(() => {
        all.forEach(card => {
          if (card.style.display !== 'none') {
            card.style.opacity   = '';
            card.style.transform = '';
          }
        });
      }));
    }, 300);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
    });
  });
})();


/* ─── Mobile Nav Toggle ─────────────────────────── */
(function initMobileNav() {
  const menuBtn = document.getElementById('nav-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  if (!menuBtn || !mobileNav) return;

  function toggleMenu() {
    const isOpen = mobileNav.classList.toggle('open');
    menuBtn.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMenu() {
    mobileNav.classList.remove('open');
    menuBtn.classList.remove('open');
    document.body.style.overflow = '';
  }

  menuBtn.addEventListener('click', toggleMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));
})();

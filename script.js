/* ==========================================================
   OLHA SHAPARENKO — script.js  v2
   ========================================================== */

(function () {
  'use strict';

  // ── SCROLL REVEAL ──────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          revealObserver.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));


  // ── NAV: shadow + hide-on-scroll-down / show-on-scroll-up ──
  const nav = document.getElementById('nav');
  let lastY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;
    const diff     = currentY - lastY;

    // Add shadow when not at top
    nav.classList.toggle('scrolled', currentY > 20);

    // Scrolling DOWN → hide (ease out upward)
    // Scrolling UP   → show
    // Never hide when near the top (< 80px) so the logo stays visible on load
    if (diff > 4 && currentY > 80) {
      nav.classList.add('nav--hidden');
    } else if (diff < -4) {
      nav.classList.remove('nav--hidden');
    }

    lastY = currentY;
  }, { passive: true });


  // ── MOBILE MENU ────────────────────────────────────────
  const burger = document.getElementById('navBurger');
  const links  = document.getElementById('navLinks');
  let menuOpen = false;

  function openMenu() {
    menuOpen = true;
    links.classList.add('open');
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.transform = 'translateY(-7px) rotate(-45deg)';
  }
  function closeMenu() {
    menuOpen = false;
    links.classList.remove('open');
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.transform = '';
  }
  burger.addEventListener('click', () => menuOpen ? closeMenu() : openMenu());
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('click', (e) => { if (menuOpen && !nav.contains(e.target)) closeMenu(); });


  // ── ACTIVE NAV LINK ────────────────────────────────────
  const sections   = document.querySelectorAll('section[id], footer[id]');
  const navAnchors = document.querySelectorAll('.nav__link');
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const id = e.target.getAttribute('id');
          navAnchors.forEach((a) => {
            a.classList.toggle('nav__link--active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.35 }
  );
  sections.forEach((s) => sectionObserver.observe(s));


  // ── EXPERIENCE ACCORDION ───────────────────────────────
  // Uses CSS grid-template-rows: 0fr → 1fr trick for smooth height animation.
  // Each .exp-item__body must have exactly one direct child div to work.
  const expItems = document.querySelectorAll('.exp-item');

  expItems.forEach((item) => {
    const header = item.querySelector('.exp-item__header');
    const body   = item.querySelector('.exp-item__body');

    // Wrap body children in an inner div (required for the 0fr trick)
    const inner = document.createElement('div');
    while (body.firstChild) inner.appendChild(body.firstChild);
    body.appendChild(inner);

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all others
      expItems.forEach((other) => other.classList.remove('open'));
      // Toggle current
      if (!isOpen) item.classList.add('open');
    });
  });


  // ── CAROUSEL DRAG-TO-SCROLL ────────────────────────────
  const track = document.getElementById('carouselTrack');
  if (track) {
    let isDown = false;
    let startX, scrollLeft;

    track.addEventListener('mousedown', (e) => {
      isDown = true;
      track.classList.add('dragging');
      startX     = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });

    const stopDrag = () => {
      isDown = false;
      track.classList.remove('dragging');
    };
    track.addEventListener('mouseleave', stopDrag);
    track.addEventListener('mouseup',    stopDrag);

    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x    = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.8;
      track.scrollLeft = scrollLeft - walk;
    });

    // Prevent link clicks when dragging
    track.addEventListener('click', (e) => {
      if (Math.abs(track.scrollLeft - scrollLeft) > 5) e.preventDefault();
    });
  }

})();

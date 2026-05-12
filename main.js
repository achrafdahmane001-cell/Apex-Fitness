/* ============================================================
   IRONFORGE GYM — main.js
   Custom cursor · Nav scroll · Scroll reveal · Counter anim
   Mobile menu · Active nav links · Smooth interactions
   ============================================================ */

(function () {
  'use strict';

  /* ── Utils ─────────────────────────────────────────────── */
  const qs  = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const on  = (el, ev, fn) => el && el.addEventListener(ev, fn);

  /* ── Custom Cursor ─────────────────────────────────────── */
  const cursor     = qs('.cursor');
  const cursorRing = qs('.cursor-ring');

  if (cursor && cursorRing) {
    let mx = 0, my = 0;
    let rx = 0, ry = 0;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';
    });

    // Ring lags behind with lerp
    (function animRing() {
      rx += (mx - rx) * 0.11;
      ry += (my - ry) * 0.11;
      cursorRing.style.left = rx + 'px';
      cursorRing.style.top  = ry + 'px';
      requestAnimationFrame(animRing);
    })();

    const hoverEls = 'a, button, [data-hover], .prog-card, .trainer-card, .price-card, .testi-card';

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverEls)) {
        cursor.classList.add('is-hover');
        cursorRing.classList.add('is-hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverEls)) {
        cursor.classList.remove('is-hover');
        cursorRing.classList.remove('is-hover');
      }
    });

    document.addEventListener('mousedown', () => cursor.classList.add('is-click'));
    document.addEventListener('mouseup',   () => cursor.classList.remove('is-click'));

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      cursorRing.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
      cursorRing.style.opacity = '1';
    });
  }

  /* ── Nav — scroll state ─────────────────────────────────── */
  const nav = qs('.nav');

  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('is-scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Nav — active link on scroll ───────────────────────── */
  const sections  = qsa('section[id]');
  const navLinks  = qsa('.nav__links a[href^="#"]');

  if (sections.length && navLinks.length) {
    const markActive = () => {
      const scrollY = window.scrollY + 120;
      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
          navLinks.forEach((a) => a.classList.remove('is-active'));
          const match = navLinks.find((a) => a.getAttribute('href') === '#' + sec.id);
          if (match) match.classList.add('is-active');
        }
      });
    };
    window.addEventListener('scroll', markActive, { passive: true });
    markActive();
  }

  /* ── Mobile Burger ─────────────────────────────────────── */
  const burger = qs('.nav__burger');
  const drawer = qs('.nav__drawer');
  const drawerLinks = qsa('.nav__drawer a');

  if (burger && drawer) {
    on(burger, 'click', () => {
      const open = drawer.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    drawerLinks.forEach((link) => {
      on(link, 'click', () => {
        drawer.classList.remove('is-open');
        burger.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });

    // Close on backdrop click
    document.addEventListener('click', (e) => {
      if (drawer.classList.contains('is-open') && !drawer.contains(e.target) && !burger.contains(e.target)) {
        drawer.classList.remove('is-open');
        burger.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ── Scroll Reveal ─────────────────────────────────────── */
  const revealEls = qsa('.reveal, .reveal-grid');

  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    // Fallback: show all immediately
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ── Animated Counters ─────────────────────────────────── */
  const counterEls = qsa('[data-count]');

  if (counterEls.length && 'IntersectionObserver' in window) {
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const animateCounter = (el) => {
      const target   = parseFloat(el.dataset.count);
      const suffix   = el.dataset.suffix || '';
      const prefix   = el.dataset.prefix || '';
      const duration = 1800;
      const start    = performance.now();
      const isFloat  = target % 1 !== 0;

      (function tick(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const value    = easeOut(progress) * target;
        el.textContent = prefix + (isFloat ? value.toFixed(1) : Math.round(value)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      })(start);
    };

    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            cio.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counterEls.forEach((el) => cio.observe(el));
  }

  /* ── Pricing tab toggle (monthly / annual) ──────────────── */
  const pricingToggle = qs('#pricing-toggle');
  const priceNums     = qsa('[data-monthly][data-annual]');

  if (pricingToggle) {
    on(pricingToggle, 'change', () => {
      const annual = pricingToggle.checked;
      priceNums.forEach((el) => {
        el.textContent = annual ? el.dataset.annual : el.dataset.monthly;
      });
    });
  }

  /* ── Programs filter ────────────────────────────────────── */
  const filterBtns  = qsa('[data-filter]');
  const filterCards = qsa('[data-category]');

  if (filterBtns.length) {
    filterBtns.forEach((btn) => {
      on(btn, 'click', () => {
        const cat = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        filterCards.forEach((card) => {
          const show = cat === 'all' || card.dataset.category === cat;
          card.style.opacity    = show ? '1' : '0.25';
          card.style.transform  = show ? 'scale(1)' : 'scale(0.97)';
          card.style.pointerEvents = show ? '' : 'none';
        });
      });
    });
  }

  /* ── Smooth anchor scroll ───────────────────────────────── */
  qsa('a[href^="#"]').forEach((anchor) => {
    on(anchor, 'click', (e) => {
      const id  = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });

  /* ── Parallax hero shapes ───────────────────────────────── */
  const shapes = qsa('.hero__shape');

  if (shapes.length) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          shapes.forEach((s, i) => {
            const speed = 0.04 + i * 0.025;
            s.style.transform = `translateY(${y * speed}px) rotate(${45 + y * 0.01}deg)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ── Testimonial carousel (mobile) ─────────────────────── */
  const testiGrid = qs('.testi__grid');

  if (testiGrid && window.innerWidth < 768) {
    let startX = 0;
    testiGrid.style.overflowX  = 'auto';
    testiGrid.style.scrollSnapType = 'x mandatory';
    testiGrid.style.display    = 'flex';
    testiGrid.style.gap        = '16px';

    qsa('.testi-card', testiGrid).forEach((c) => {
      c.style.flex         = '0 0 85%';
      c.style.scrollSnapAlign = 'start';
    });
  }

  console.info('%cIRONFORGE 🔥 — built with passion', 'color:#e8002d;font-size:14px;font-weight:bold;');
})();

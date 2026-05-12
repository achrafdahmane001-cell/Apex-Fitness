/* ============================================================
   IRONFORGE GYM — animations.js
   Advanced entrance animations · Typing effect · Counters
   Magnetic buttons · Hero title split · Scroll progress bar
   ============================================================ */

(function () {
  'use strict';

  const qs  = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ── Scroll Progress Bar ────────────────────────────────── */
  function initScrollProgress() {
    const bar = document.createElement('div');
    Object.assign(bar.style, {
      position:  'fixed',
      top:       '0',
      left:      '0',
      height:    '2px',
      width:     '0%',
      background:'var(--red)',
      zIndex:    '10000',
      transition:'width .1s linear',
      pointerEvents:'none',
    });
    document.body.appendChild(bar);

    window.addEventListener('scroll', () => {
      const total  = document.documentElement.scrollHeight - window.innerHeight;
      const pct    = total > 0 ? (window.scrollY / total) * 100 : 0;
      bar.style.width = pct + '%';
    }, { passive: true });
  }

  /* ── Hero Title — letter split animation ────────────────── */
  function initHeroTitleSplit() {
    const titleLines = qsa('.hero__title .line');

    titleLines.forEach((line, li) => {
      const text   = line.textContent;
      const isGhost = line.classList.contains('hero__title-ghost');
      line.textContent = '';
      line.style.overflow = 'hidden';
      line.style.display = 'block';

      [...text].forEach((char, ci) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        Object.assign(span.style, {
          display:          'inline-block',
          opacity:          '0',
          transform:        'translateY(110%)',
          transition:       `opacity .5s ease, transform .5s ease`,
          transitionDelay:  `${li * 0.12 + ci * 0.025 + 0.25}s`,
        });
        if (isGhost) {
          span.style['-webkit-text-stroke'] = '1px rgba(240,237,232,.18)';
          span.style.color = 'transparent';
        }
        line.appendChild(span);
      });
    });

    // Trigger after short delay
    requestAnimationFrame(() => {
      setTimeout(() => {
        qsa('.hero__title .line span').forEach((s) => {
          s.style.opacity   = '1';
          s.style.transform = 'translateY(0)';
        });
      }, 100);
    });
  }

  /* ── Magnetic Button Effect ─────────────────────────────── */
  function initMagneticBtns() {
    qsa('[data-magnetic]').forEach((btn) => {
      const strength = parseFloat(btn.dataset.magnetic) || 0.35;

      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const cx   = rect.left + rect.width  / 2;
        const cy   = rect.top  + rect.height / 2;
        const dx   = (e.clientX - cx) * strength;
        const dy   = (e.clientY - cy) * strength;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transition = 'transform .4s ease';
        btn.style.transform  = 'translate(0, 0)';
        setTimeout(() => { btn.style.transition = ''; }, 400);
      });
    });
  }

  /* ── Typewriter Effect ──────────────────────────────────── */
  function initTypewriter() {
    const el = qs('[data-typewriter]');
    if (!el) return;

    const phrases = el.dataset.typewriter.split('|');
    const speed   = { type: 75, delete: 40, pause: 1800 };
    let pi = 0, ci = 0, deleting = false;

    el.style.borderRight = '2px solid var(--red)';
    el.style.paddingRight = '3px';
    el.style.animation = 'blink .75s step-end infinite';

    // Add blink keyframe
    if (!qs('#blink-style')) {
      const s = document.createElement('style');
      s.id = 'blink-style';
      s.textContent = '@keyframes blink { 0%,100%{border-color:var(--red)} 50%{border-color:transparent} }';
      document.head.appendChild(s);
    }

    function tick() {
      const phrase = phrases[pi];
      if (deleting) {
        ci--;
        el.textContent = phrase.slice(0, ci);
        if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 400); return; }
        setTimeout(tick, speed.delete);
      } else {
        ci++;
        el.textContent = phrase.slice(0, ci);
        if (ci === phrase.length) { deleting = true; setTimeout(tick, speed.pause); return; }
        setTimeout(tick, speed.type);
      }
    }
    tick();
  }

  /* ── Number Counter with Suffix ─────────────────────────── */
  function initCounters() {
    const els = qsa('[data-count]');
    if (!els.length || !('IntersectionObserver' in window)) return;

    const easeOut = t => 1 - Math.pow(1 - t, 3);

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el      = entry.target;
        const target  = parseFloat(el.dataset.count);
        const suffix  = el.dataset.suffix || '';
        const prefix  = el.dataset.prefix || '';
        const dur     = 1800;
        const isFloat = target % 1 !== 0;
        const t0      = performance.now();

        (function frame(now) {
          const p = Math.min((now - t0) / dur, 1);
          const v = easeOut(p) * target;
          el.textContent = prefix + (isFloat ? v.toFixed(1) : Math.round(v)) + suffix;
          if (p < 1) requestAnimationFrame(frame);
        })(t0);

        io.unobserve(el);
      });
    }, { threshold: 0.6 });

    els.forEach(el => io.observe(el));
  }

  /* ── Card tilt on hover ─────────────────────────────────── */
  function initTilt() {
    qsa('[data-tilt]').forEach((card) => {
      const intensity = parseFloat(card.dataset.tilt) || 8;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x    = (e.clientX - rect.left) / rect.width  - 0.5;
        const y    = (e.clientY - rect.top)  / rect.height - 0.5;
        card.style.transform = `perspective(600px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg) translateZ(6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform .5s ease';
        card.style.transform  = 'perspective(600px) rotateY(0) rotateX(0) translateZ(0)';
        setTimeout(() => { card.style.transition = ''; }, 500);
      });
    });
  }

  /* ── Stagger line reveal for section titles ─────────────── */
  function initLineReveal() {
    qsa('.reveal-lines').forEach((el) => {
      const lines = qsa('*', el);
      lines.forEach((line, i) => {
        line.style.opacity   = '0';
        line.style.transform = 'translateY(20px)';
        line.style.transition = `opacity .6s ease ${i * 0.1}s, transform .6s ease ${i * 0.1}s`;
      });

      if (!('IntersectionObserver' in window)) {
        lines.forEach(l => { l.style.opacity = '1'; l.style.transform = 'none'; });
        return;
      }

      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            qsa('*', entry.target).forEach(l => { l.style.opacity = '1'; l.style.transform = 'none'; });
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      io.observe(el);
    });
  }

  /* ── Init all ───────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initMagneticBtns();
    initTypewriter();
    initCounters();
    initTilt();
    initLineReveal();

    // Only run split if .line spans exist
    if (qs('.hero__title .line')) {
      initHeroTitleSplit();
    }
  });

})();

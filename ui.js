/* =========================================================
   O'yinlar Olami — interaktiv effektlar (3D tilt, reveal, parallax)
   Barcha sahifalarda ishlaydi.
   ========================================================= */

(function () {
  'use strict';

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===== HEADER HOLATI ===== */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ===== SCROLL REVEAL ===== */
  const revealItems = document.querySelectorAll('[data-reveal]');
  if (revealItems.length) {
    if (!('IntersectionObserver' in window) || reducedMotion) {
      revealItems.forEach(el => el.classList.add('in'));
    } else {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
      revealItems.forEach(el => observer.observe(el));
    }
  }

  /* ===== 3D TILT + SPOTLIGHT ===== */
  if (finePointer && !reducedMotion) {
    const TILT_SELECTOR = '[data-tilt], .game-card, .category-card';

    const reset = card => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.classList.remove('is-tilting');
    };

    document.addEventListener('pointermove', event => {
      const card = event.target.closest(TILT_SELECTOR);
      if (!card) return;

      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      card.classList.add('is-tilting');
      card.style.setProperty('--ry', `${(x - 0.5) * 14}deg`);
      card.style.setProperty('--rx', `${(y - 0.5) * -12}deg`);
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
    }, { passive: true });

    document.addEventListener('pointerout', event => {
      const card = event.target.closest(TILT_SELECTOR);
      if (!card) return;
      if (card.contains(event.relatedTarget)) return;
      reset(card);
    }, { passive: true });

    window.addEventListener('blur', () => {
      document.querySelectorAll('.is-tilting').forEach(reset);
    });
  }

  /* ===== HERO 3D PARALLAX ===== */
  const hero = document.querySelector('.hero');
  const heroStage = document.getElementById('heroStage');
  if (hero && heroStage && finePointer && !reducedMotion) {
    hero.addEventListener('pointermove', event => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroStage.style.setProperty('--sx', `${x * 12}deg`);
      heroStage.style.setProperty('--sy', `${y * -9}deg`);
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
      heroStage.style.setProperty('--sx', '0deg');
      heroStage.style.setProperty('--sy', '0deg');
    });
  }

  /* ===== MODAL OCHILGANDA FON TILTINI TO'XTATISH ===== */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) document.querySelectorAll('.is-tilting').forEach(resetCard => {
      resetCard.classList.remove('is-tilting');
      resetCard.style.setProperty('--rx', '0deg');
      resetCard.style.setProperty('--ry', '0deg');
    });
  });
})();

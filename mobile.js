// mobile.js – shared mobile enhancements

(function () {
  'use strict';

  // ── Fix 1 / Fix 15: Nav drawer ──────────────────────────────────────────
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMobile    = document.getElementById('navMobile');
  const navOverlay   = document.getElementById('navOverlay');

  function openNav() {
    hamburgerBtn && hamburgerBtn.classList.add('active');
    navMobile    && navMobile.classList.add('active');
    navOverlay   && navOverlay.classList.add('active');
    document.body.classList.add('nav-open');
  }
  function closeNav() {
    hamburgerBtn && hamburgerBtn.classList.remove('active');
    navMobile    && navMobile.classList.remove('active');
    navOverlay   && navOverlay.classList.remove('active');
    document.body.classList.remove('nav-open');
  }
  function toggleNav() { navMobile && navMobile.classList.contains('active') ? closeNav() : openNav(); }

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', toggleNav);
  if (navOverlay)   navOverlay.addEventListener('click', closeNav);

  const navClose = document.getElementById('navClose');
  if (navClose) navClose.addEventListener('click', closeNav);

  document.querySelectorAll('.nav-mobile-links a').forEach(a => a.addEventListener('click', closeNav));

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });

  // ── Fix 10: Footer accordion (mobile only) ──────────────────────────────
  function initFooterAccordion() {
    if (window.innerWidth > 768) return;
    document.querySelectorAll('.footer-col-title').forEach(title => {
      if (title.dataset.footerAccordionBound === 'true') return;
      const list = title.nextElementSibling;
      if (!list || !list.classList.contains('footer-links')) return;
      // Start collapsed on mobile
      list.style.maxHeight = '0';
      list.style.overflow  = 'hidden';
      list.style.transition = 'max-height .3s ease';
      title.dataset.footerAccordionBound = 'true';
      title.addEventListener('click', () => {
        const open = title.classList.toggle('open');
        list.style.maxHeight = open ? list.scrollHeight + 'px' : '0';
      });
    });
  }
  initFooterAccordion();

  // ── Fix 15: Ticker pause on touch ───────────────────────────────────────
  const tickerTrack = document.querySelector('.ticker-track');
  if (tickerTrack) {
    let resumeTimer = null;
    tickerTrack.addEventListener('touchstart', () => {
      tickerTrack.style.animationPlayState = 'paused';
      clearTimeout(resumeTimer);
    }, { passive: true });
    tickerTrack.addEventListener('touchend', () => {
      resumeTimer = setTimeout(() => {
        tickerTrack.style.animationPlayState = 'running';
      }, 1500);
    }, { passive: true });
  }

})();

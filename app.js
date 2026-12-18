/* ============================================================
   SE_BOT GAMES — app.js
   헤더 스크롤 상태 · 스크롤 등장 · 스크린샷 라이트박스
   ============================================================ */
(function () {
  'use strict';

  var header = document.querySelector('.site-header');

  /* ---------- 헤더 스크롤 상태 ---------- */
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 12) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 스크롤 등장 ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 라이트박스 ---------- */
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot[data-lightbox]'));
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');

  if (lightbox && lbImg && shots.length) {
    var items = shots.map(function (btn) {
      var img = btn.querySelector('img');
      return {
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') || '' : '',
        caption: btn.getAttribute('data-caption') || ''
      };
    });
    var current = -1;

    function render(idx) {
      if (idx < 0) idx = items.length - 1;
      if (idx >= items.length) idx = 0;
      current = idx;
      var it = items[current];
      lbImg.src = it.src;
      lbImg.alt = it.alt;
      lbCap.textContent = it.caption;
    }

    function open(idx) {
      render(idx);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus({ preventScroll: true });
    }

    function close() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (current >= 0 && shots[current]) shots[current].focus({ preventScroll: true });
    }

    shots.forEach(function (btn, idx) {
      btn.addEventListener('click', function () { open(idx); });
    });
    if (lbClose) lbClose.addEventListener('click', close);
    if (lbPrev) lbPrev.addEventListener('click', function () { render(current - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { render(current + 1); });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') { close(); }
      else if (e.key === 'ArrowLeft') { render(current - 1); }
      else if (e.key === 'ArrowRight') { render(current + 1); }
    });
  }

  /* ---------- 바닥글 연도(자동)는 고정 표기 유지 ---------- */
})();

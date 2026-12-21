/* ============================================================
   SE_BOT GAMES — app.js
   헤더 스크롤 상태 · 스크롤 등장 · 스크린샷 라이트박스
   · 개발일지 필터/정렬/상세 모달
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
  var dlModalEl = document.getElementById('dlModal');

  function syncBodyLock() {
    var lbOpen = lightbox && lightbox.classList.contains('open');
    var dlOpen = dlModalEl && dlModalEl.classList.contains('open');
    document.body.style.overflow = (lbOpen || dlOpen) ? 'hidden' : '';
  }

  if (lightbox && lbImg) {
    var baseItems = shots.map(function (btn) {
      var img = btn.querySelector('img');
      return {
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') || '' : '',
        caption: btn.getAttribute('data-caption') || ''
      };
    });
    var items = baseItems;
    var current = -1;
    var lastTrigger = null;

    function render(idx) {
      if (!items.length) return;
      if (idx < 0) idx = items.length - 1;
      if (idx >= items.length) idx = 0;
      current = idx;
      var it = items[current];
      lbImg.src = it.src;
      lbImg.alt = it.alt;
      lbCap.textContent = it.caption;
    }

    function openSet(list, idx, trigger) {
      if (!list || !list.length) return;
      items = list;
      lastTrigger = trigger || null;
      render(idx);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      syncBodyLock();
      if (lbClose) lbClose.focus({ preventScroll: true });
    }

    function close() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      syncBodyLock();
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus({ preventScroll: true });
      } else if (items === baseItems && current >= 0 && shots[current]) {
        shots[current].focus({ preventScroll: true });
      }
      items = baseItems;
      lastTrigger = null;
    }

    shots.forEach(function (btn, idx) {
      btn.addEventListener('click', function (e) { openSet(baseItems, idx, e.currentTarget); });
    });
    if (lbClose) lbClose.addEventListener('click', close);
    if (lbPrev) lbPrev.addEventListener('click', function () {
      lastTrigger = null;
      render(current - 1);
    });
    if (lbNext) lbNext.addEventListener('click', function () {
      lastTrigger = null;
      render(current + 1);
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') { close(); }
      else if (e.key === 'ArrowLeft') { render(current - 1); }
      else if (e.key === 'ArrowRight') { render(current + 1); }
      else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    });

    /* 모달에서도 같은 라이트박스를 연다 */
    window.sebotOpenLightbox = function (list, idx, trigger) {
      openSet(list, idx, trigger);
    };
  }

  /* ---------- 개발일지 ---------- */
  var DL = window.SEBOT_DEVLOG;
  var dlGrid = document.getElementById('dlGrid');
  var dlModal = document.getElementById('dlModal');

  if (DL && dlGrid && dlModal) {
    var posts = (DL.posts || []).slice().sort(function (a, b) { return a.num - b.num; });
    var byId = {};
    var byNum = {};
    posts.forEach(function (p) { byId[p.id] = p; byNum[p.num] = p; });

    var filtersEl = document.getElementById('dlFilters');
    var sortEl = document.getElementById('dlSort');
    var statusEl = document.getElementById('dlStatus');
    var modalBody = document.getElementById('dlModalBody');
    var modalTitle = document.getElementById('dlModalTitle');
    var modalShort = document.getElementById('dlModalShort');
    var modalMeta = document.getElementById('dlModalMeta');
    var modalTags = document.getElementById('dlModalTags');
    var modalLinks = document.getElementById('dlModalLinks');
    var modalClose = document.getElementById('dlModalClose');
    var dlPrev = document.getElementById('dlPrev');
    var dlNext = document.getElementById('dlNext');

    var state = { filter: 'all', sort: 'desc' };
    var currentId = null;
    var cardTrigger = null;

    function escHtml(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
      });
    }

    function tagClass(group) {
      if (group === 'moonshade') return 'tag tag-moon';
      if (group === 'loopmart') return 'tag tag-loop';
      return 'tag tag-notice';
    }

    function countOf(filter) {
      if (filter === 'all') return posts.length;
      return posts.filter(function (p) { return p.group === filter; }).length;
    }

    function renderFilters() {
      if (!filtersEl) return;
      var html = '';
      (DL.filters || []).forEach(function (f) {
        html += '<button type="button" class="dl-filter" data-filter="' + escHtml(f.id) + '" aria-pressed="' +
          (state.filter === f.id ? 'true' : 'false') + '">' + escHtml(f.label) +
          ' <span class="dl-count">' + countOf(f.id) + '</span></button>';
      });
      filtersEl.innerHTML = html;
    }

    function visiblePosts() {
      var list = posts.filter(function (p) {
        return state.filter === 'all' || p.group === state.filter;
      });
      list.sort(function (a, b) {
        return state.sort === 'asc' ? a.num - b.num : b.num - a.num;
      });
      return list;
    }

    function renderGrid() {
      var list = visiblePosts();
      if (!list.length) {
        dlGrid.innerHTML = '<p class="dl-empty">해당하는 개발일지가 없습니다.</p>';
      } else {
        var html = '';
        list.forEach(function (p) {
          html += '<article class="dl-card dl-card--' + escHtml(p.group) + '">' +
            '<button type="button" class="dl-card-btn' + (p.coverIsWide ? ' is-wide' : '') + '" data-post="' + escHtml(p.id) + '" aria-label="' +
            escHtml(p.no + ' ' + p.title + ' — 전체 본문 읽기') + '">' +
            '<span class="dl-thumb">' +
            (p.cover ? '<img src="' + escHtml(p.cover) + '" alt="" loading="lazy" decoding="async">' : '') +
            '<span class="dl-no">' + escHtml(String(p.num)) + '호</span>' +
            '</span>' +
            '<span class="dl-card-body">' +
            '<span class="dl-card-tags"><span class="' + tagClass(p.group) + '">' + escHtml(p.catLabel) + '</span></span>' +
            '<span class="dl-card-title">' + escHtml(p.title) + '</span>' +
            (p.short ? '<span class="dl-card-short">' + escHtml(p.short) + '</span>' : '') +
            '<span class="dl-card-more">전체 본문 읽기 <span aria-hidden="true">→</span></span>' +
            '</span></button></article>';
        });
        dlGrid.innerHTML = html;
      }
      if (statusEl) {
        var label = '';
        (DL.filters || []).forEach(function (f) { if (f.id === state.filter) label = f.label; });
        statusEl.textContent = label + ' 개발일지 ' + list.length + '편' + (state.filter === 'all' && posts.length ? ' (1호~' + posts[posts.length - 1].num + '호)' : '');
      }
    }

    function updateNav() {
      var p = byId[currentId];
      if (!p) return;
      var prev = byNum[p.num - 1];
      var next = byNum[p.num + 1];
      if (dlPrev) {
        dlPrev.disabled = !prev;
        dlPrev.textContent = prev ? '← ' + prev.num + '호' : '←';
        dlPrev.setAttribute('aria-label', prev ? prev.num + '호 ' + prev.title + ' 보기' : '이전 글 없음');
        dlPrev.setAttribute('data-goto', prev ? prev.id : '');
      }
      if (dlNext) {
        dlNext.disabled = !next;
        dlNext.textContent = next ? next.num + '호 →' : '→';
        dlNext.setAttribute('aria-label', next ? next.num + '호 ' + next.title + ' 보기' : '다음 글 없음');
        dlNext.setAttribute('data-goto', next ? next.id : '');
      }
    }

    function openPost(id, trigger) {
      var p = byId[id];
      if (!p) return;
      currentId = id;
      cardTrigger = trigger || null;

      modalMeta.innerHTML = '<span class="' + tagClass(p.group) + '">' + escHtml(p.catLabel) + '</span>' +
        '<span class="dl-modal-no">' + escHtml(p.no) + '</span>';
      modalTitle.textContent = p.title;
      modalShort.textContent = p.short || '';
      modalTags.innerHTML = (p.tags || []).map(function (t) { return '<span class="dl-hash">#' + escHtml(t) + '</span>'; }).join('');
      if (modalLinks) {
        var links = p.links || [];
        modalLinks.innerHTML = links.map(function (l) {
          return '<a class="dl-source dl-source--' + escHtml(l.type || 'link') + '" href="' + escHtml(l.url) + '" target="_blank" rel="noopener noreferrer">' +
            escHtml(l.label || l.url) + ' <span aria-hidden="true">↗</span></a>';
        }).join('');
        modalLinks.hidden = !links.length;
      }
      modalBody.innerHTML = p.html;
      modalBody.scrollTop = 0;
      updateNav();

      dlModal.hidden = false;
      dlModal.classList.add('open');
      dlModal.setAttribute('aria-hidden', 'false');
      syncBodyLock();
      if (modalClose) modalClose.focus({ preventScroll: true });
      if (history.replaceState) {
        try { history.replaceState(null, '', '#devlog-' + p.id); } catch (e) {}
      }
    }

    function closePost() {
      if (!dlModal.classList.contains('open')) return;
      dlModal.classList.remove('open');
      dlModal.hidden = true;
      dlModal.setAttribute('aria-hidden', 'true');
      syncBodyLock();
      var trigger = cardTrigger || (currentId && dlGrid.querySelector('[data-post="' + currentId + '"]'));
      currentId = null;
      cardTrigger = null;
      if (history.replaceState && /^#devlog-b\d+$/.test(location.hash)) {
        try { history.replaceState(null, '', '#devlog'); } catch (e) {}
      }
      if (trigger && document.body.contains(trigger)) trigger.focus({ preventScroll: true });
    }

    /* filters */
    if (filtersEl) {
      filtersEl.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('.dl-filter') : null;
        if (!btn) return;
        var f = btn.getAttribute('data-filter');
        if (!f || f === state.filter) return;
        state.filter = f;
        Array.prototype.forEach.call(filtersEl.querySelectorAll('.dl-filter'), function (b) {
          b.setAttribute('aria-pressed', b.getAttribute('data-filter') === f ? 'true' : 'false');
        });
        renderGrid();
      });
    }

    /* sort */
    if (sortEl) {
      sortEl.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('.dl-sort-btn') : null;
        if (!btn) return;
        var s = btn.getAttribute('data-sort');
        if (!s || s === state.sort) return;
        state.sort = s;
        Array.prototype.forEach.call(sortEl.querySelectorAll('.dl-sort-btn'), function (b) {
          b.setAttribute('aria-pressed', b.getAttribute('data-sort') === s ? 'true' : 'false');
        });
        renderGrid();
      });
    }

    /* card clicks */
    dlGrid.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.dl-card-btn') : null;
      if (!btn) return;
      openPost(btn.getAttribute('data-post'), btn);
    });

    /* modal close */
    dlModal.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.closest && t.closest('[data-dl-close]')) { closePost(); }
    });
    if (modalClose) modalClose.addEventListener('click', closePost);
    if (dlPrev) dlPrev.addEventListener('click', function () {
      var id = dlPrev.getAttribute('data-goto');
      if (id) openPost(id, null);
    });
    if (dlNext) dlNext.addEventListener('click', function () {
      var id = dlNext.getAttribute('data-goto');
      if (id) openPost(id, null);
    });

    /* modal body image -> lightbox */
    modalBody.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || t.tagName !== 'IMG' || !window.sebotOpenLightbox) return;
      var figs = Array.prototype.slice.call(modalBody.querySelectorAll('.dl-figure'));
      var list = [];
      var idx = -1;
      figs.forEach(function (fig) {
        var img = fig.querySelector('img');
        if (!img) return;
        if (img === t) idx = list.length;
        var cap = fig.querySelector('figcaption');
        list.push({ src: img.getAttribute('src'), alt: img.getAttribute('alt') || '', caption: cap ? cap.textContent : '' });
      });
      if (idx >= 0) window.sebotOpenLightbox(list, idx, t);
    });

    /* Esc to close modal (lightbox handles its own Esc first) */
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!dlModal.classList.contains('open')) return;
      if (lightbox && lightbox.classList.contains('open')) return;
      closePost();
    });

    renderFilters();
    renderGrid();

    /* deep link: #devlog-b12 */
    if (/^#devlog-b\d+$/.test(location.hash)) {
      var hid = location.hash.replace('#devlog-', '');
      if (byId[hid]) {
        openPost(hid, null);
      }
    }
  }

  /* ---------- 바닥글 연도(자동)는 고정 표기 유지 ---------- */
})();

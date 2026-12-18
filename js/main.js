(function () {
  'use strict';

  var DATA = window.SITE_DATA;
  if (!DATA) return;

  /* ---------- 小工具 ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function pad2(n) { return String(n).padStart(2, '0'); }

  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var DAY_MS = 86400000;
  var WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function parseYMD(str) {
    var p = String(str).split('-').map(Number);
    if (p.length === 3) return new Date(p[0], p[1] - 1, p[2]);
    return null;
  }
  function diffDays(a, b) { return Math.round((startOfDay(a) - startOfDay(b)) / DAY_MS); }
  function fmtCN(d) { return d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日'; }
  function fmtDot(d) { return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate()); }

  /* ---------- 站点信息绑定 ---------- */
  var site = DATA.site || {};
  var start = parseYMD(site.startDate) || new Date(2022, 4, 20);

  function setText(sel, val) {
    if (!val) return;
    $$(sel).forEach(function (el) { el.textContent = val; });
  }

  function bindSite() {
    if (site.title) document.title = site.title + (site.subtitle ? ' · ' + site.subtitle : '');
    setText('[data-site="title"]', site.title);
    setText('[data-site="tagline"]', site.tagline);
    setText('[data-site="nameA"]', site.names && site.names[0]);
    setText('[data-site="nameB"]', site.names && site.names[1]);
    setText('[data-site="startCN"]', fmtCN(start));
    setText('[data-site="startDot"]', fmtDot(start));
    setText('[data-site="year"]', String(new Date().getFullYear()));
  }
  bindSite();

  /* ---------- 滚动入场 ---------- */
  var revealObserver = null;
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -4% 0px' });
  }
  function watchReveal(scope) {
    $$('.reveal', scope || document).forEach(function (el) {
      if (el.dataset.revealWatched) return;
      el.dataset.revealWatched = '1';
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add('is-visible');
    });
  }

  /* ---------- 在一起计时 ---------- */
  var elDays = $('#days');
  var elHeroDays = $('#heroDays');
  var elHH = $('#hh');
  var elMM = $('#mm');
  var elSS = $('#ss');

  function updateClock() {
    var now = new Date();
    var elapsed = Math.max(0, now.getTime() - start.getTime());
    var days = Math.floor(elapsed / DAY_MS);
    var rem = elapsed % DAY_MS;
    if (elDays) elDays.textContent = String(days);
    if (elHeroDays) elHeroDays.textContent = String(days);
    if (elHH) elHH.textContent = pad2(Math.floor(rem / 3600000));
    if (elMM) elMM.textContent = pad2(Math.floor((rem % 3600000) / 60000));
    if (elSS) elSS.textContent = pad2(Math.floor((rem % 60000) / 1000));
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ---------- 纪念日计算 ---------- */
  function getAnniversaryInfo(item) {
    var today = startOfDay(new Date());
    var parts = String(item.date).split('-').map(Number);
    var info = { kind: 'upcoming', days: 0, nth: null, next: null, anchor: null };

    if (parts.length === 3) {
      var anchor = new Date(parts[0], parts[1] - 1, parts[2]);
      info.anchor = anchor;
      if (item.repeat === 'yearly') {
        var next = new Date(today.getFullYear(), anchor.getMonth(), anchor.getDate());
        if (next < today) next = new Date(today.getFullYear() + 1, anchor.getMonth(), anchor.getDate());
        info.next = next;
        info.days = diffDays(next, today);
        var nth = next.getFullYear() - anchor.getFullYear();
        info.nth = nth > 0 ? nth : null;
      } else {
        var passed = diffDays(today, anchor);
        if (passed > 0) {
          info.kind = 'past';
          info.days = passed;
        } else {
          info.days = -passed;
          info.next = anchor;
        }
      }
    } else {
      var next2 = new Date(today.getFullYear(), parts[0] - 1, parts[1]);
      if (next2 < today) next2 = new Date(today.getFullYear() + 1, parts[0] - 1, parts[1]);
      info.next = next2;
      info.days = diffDays(next2, today);
    }
    return info;
  }

  function renderUpcoming() {
    var list = $('#upcomingList');
    if (!list) return;
    var items = (DATA.anniversaries || []).map(function (a) {
      return { item: a, info: getAnniversaryInfo(a) };
    }).filter(function (x) {
      return x.info.kind !== 'past';
    }).sort(function (a, b) {
      return a.info.days - b.info.days;
    }).slice(0, 3);

    list.innerHTML = items.map(function (x) {
      var i = x.info, it = x.item;
      var daysHtml = i.days === 0
        ? '<span class="up-num is-text">今天</span>'
        : '<span class="up-num">' + i.days + '</span><span class="up-unit">天后</span>';
      var dateText = fmtDot(i.next || i.anchor) + (i.nth ? ' · 第 ' + i.nth + ' 个' : '');
      return '<li class="upcoming-item">' +
        '<div class="up-days">' + daysHtml + '</div>' +
        '<strong class="up-name">' + escapeHTML(it.title) + '</strong>' +
        '<span class="up-date">' + dateText + '</span>' +
      '</li>';
    }).join('');
  }

  function renderDates() {
    var grid = $('#datesGrid');
    if (!grid) return;
    var items = (DATA.anniversaries || []).map(function (a) {
      return { item: a, info: getAnniversaryInfo(a) };
    });
    items.sort(function (a, b) {
      var ga = a.info.kind === 'past' ? 1 : 0;
      var gb = b.info.kind === 'past' ? 1 : 0;
      if (ga !== gb) return ga - gb;
      return a.info.days - b.info.days;
    });

    grid.innerHTML = items.map(function (x, idx) {
      var it = x.item, i = x.info;
      var kindLabel = it.repeat === 'yearly' ? '每年' : '那一天';
      var target, big, statusClass = '';
      if (i.kind === 'past') {
        target = '始于 ' + fmtDot(i.anchor);
        big = '<span class="date-num">' + i.days + '</span><span class="date-unit">天前</span>';
      } else if (i.days === 0) {
        statusClass = ' is-today';
        target = fmtDot(i.next || i.anchor) + (i.nth ? ' · 第 ' + i.nth + ' 个' : '');
        big = '<span class="date-num is-text">今天</span>';
      } else {
        target = '下一次 ' + fmtDot(i.next || i.anchor) + (i.nth ? ' · 第 ' + i.nth + ' 个' : '');
        big = '<span class="date-num">' + i.days + '</span><span class="date-unit">天后</span>';
      }
      var cls = 'date-card' + (it.major ? ' is-major' : '') + statusClass;
      return '<div class="date-cell reveal" style="--reveal-delay:' + Math.min(idx * 70, 350) + 'ms">' +
        '<article class="' + cls + '">' +
          '<div class="date-card-top">' +
            '<span class="date-kind">' + kindLabel + '</span>' +
            '<span class="date-index">NO.' + pad2(idx + 1) + '</span>' +
          '</div>' +
          '<h3 class="date-title">' + escapeHTML(it.title) + '</h3>' +
          '<p class="date-target">' + target + '</p>' +
          '<div class="date-big">' + big + '</div>' +
          '<p class="date-note">“' + escapeHTML(it.note || '') + '”</p>' +
        '</article>' +
      '</div>';
    }).join('');
    watchReveal(grid);
  }

  /* ---------- 照片数据 ---------- */
  var photos = (DATA.photos || []).map(function (p) {
    return {
      id: p.id,
      src: p.src,
      caption: p.caption,
      date: parseYMD(p.date) || new Date(),
      category: p.category || '日常'
    };
  });
  var photoById = {};
  photos.forEach(function (p) { photoById[p.id] = p; });

  /* ---------- 日记 ---------- */
  var diary = (DATA.diary || []).map(function (e, idx) {
    return {
      id: e.id || ('d' + idx),
      date: parseYMD(e.date) || new Date(),
      title: e.title || '',
      mood: e.mood || '',
      tags: e.tags || [],
      photos: e.photos || [],
      paragraphs: e.paragraphs || []
    };
  }).sort(function (a, b) { return b.date - a.date; });

  var diariesById = {};
  diary.forEach(function (e) { diariesById[e.id] = e; });

  var timelineEl = $('#timeline');
  var diaryState = { year: 'all', query: '' };

  function renderYearChips() {
    var wrap = $('#yearChips');
    if (!wrap) return;
    var years = [];
    diary.forEach(function (e) {
      var y = String(e.date.getFullYear());
      if (years.indexOf(y) === -1) years.push(y);
    });
    years.sort(function (a, b) { return Number(b) - Number(a); });
    wrap.innerHTML = ['all'].concat(years).map(function (y) {
      var active = diaryState.year === y;
      return '<button type="button" class="chip' + (active ? ' is-active' : '') + '" data-year="' + y + '" aria-pressed="' + active + '">' +
        (y === 'all' ? '全部' : y) + '</button>';
    }).join('');
  }

  function getFilteredDiary() {
    var q = diaryState.query;
    return diary.filter(function (e) {
      if (diaryState.year !== 'all' && String(e.date.getFullYear()) !== diaryState.year) return false;
      if (!q) return true;
      var hay = (e.title + ' ' + e.paragraphs.join(' ') + ' ' + e.tags.join(' ')).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function renderTimeline() {
    if (!timelineEl) return;
    var list = getFilteredDiary();
    var countEl = $('#diaryCount');
    if (countEl) countEl.textContent = String(list.length);

    timelineEl.classList.toggle('is-empty', !list.length);
    if (!diary.length) {
      timelineEl.innerHTML = '<p class="timeline-empty">还没有写下第一篇手账。<br>日子还长，慢慢来。</p>';
      return;
    }
    if (!list.length) {
      timelineEl.innerHTML = '<p class="timeline-empty">没有找到相关的记录。<br>换个词，或者换一年再看看。</p>';
      return;
    }

    var html = '';
    var lastYear = null;
    list.forEach(function (e, idx) {
      var y = e.date.getFullYear();
      if (y !== lastYear) {
        html += '<div class="year-divider"><span>' + y + '</span></div>';
        lastYear = y;
      }
      var thumb = '';
      var firstPhoto = e.photos.length ? photoById[e.photos[0]] : null;
      if (firstPhoto) {
        thumb = '<div class="entry-thumb"><img src="' + escapeHTML(firstPhoto.src) + '" alt="' + escapeHTML(firstPhoto.caption) + '" loading="lazy"></div>';
      }
      var tags = e.tags.map(function (t) {
        return '<span class="entry-tag">#' + escapeHTML(t) + '</span>';
      }).join('<span class="tag-dot" aria-hidden="true">·</span>');

      html += '<article class="entry reveal" data-id="' + escapeHTML(e.id) + '" style="--reveal-delay:' + Math.min(idx * 50, 250) + 'ms">' +
        '<div class="entry-date" aria-hidden="true">' +
          '<span class="entry-day">' + pad2(e.date.getDate()) + '</span>' +
          '<span class="entry-ym">' + y + '.' + pad2(e.date.getMonth() + 1) + '</span>' +
        '</div>' +
        '<div class="entry-axis" aria-hidden="true"><span class="entry-dot"></span></div>' +
        '<div class="entry-card" role="button" tabindex="0" aria-label="阅读日记：' + escapeHTML(e.title) + '">' +
          '<div class="entry-main">' +
            '<div class="entry-meta">' +
              '<span class="mood-seal">' + escapeHTML(e.mood) + '</span>' +
              '<span class="entry-weekday">' + WEEKDAYS[e.date.getDay()] + '</span>' +
              '<span class="entry-tags">' + tags + '</span>' +
            '</div>' +
            '<h3 class="entry-title">' + escapeHTML(e.title) + '</h3>' +
            '<p class="entry-excerpt">' + escapeHTML(e.paragraphs[0] || '') + '</p>' +
            '<span class="entry-more">翻开这一页<span class="arrow" aria-hidden="true">→</span></span>' +
          '</div>' +
          thumb +
        '</div>' +
      '</article>';
    });
    timelineEl.innerHTML = html;
    watchReveal(timelineEl);
  }

  var yearChipsEl = $('#yearChips');
  if (yearChipsEl) {
    yearChipsEl.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.chip');
      if (!btn) return;
      diaryState.year = btn.getAttribute('data-year');
      renderYearChips();
      renderTimeline();
    });
  }

  var searchEl = $('#diarySearch');
  if (searchEl) {
    searchEl.addEventListener('input', function () {
      diaryState.query = searchEl.value.trim().toLowerCase();
      renderTimeline();
    });
  }

  if (timelineEl) {
    timelineEl.addEventListener('click', function (ev) {
      var card = ev.target.closest('.entry-card');
      if (!card) return;
      var entry = card.closest('.entry');
      if (entry) openEntry(entry.getAttribute('data-id'));
    });
    timelineEl.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      var card = ev.target.closest('.entry-card');
      if (!card) return;
      ev.preventDefault();
      var entry = card.closest('.entry');
      if (entry) openEntry(entry.getAttribute('data-id'));
    });
  }

  /* ---------- 日记阅读弹窗 ---------- */
  var entryModal = $('#entryModal');
  var entryCloseTimer = null;
  var entryTrigger = null;

  function updateBodyLock() {
    var locked = (entryModal && !entryModal.hidden) || (lightbox && !lightbox.hidden);
    document.body.classList.toggle('no-scroll', !!locked);
  }

  function openEntry(id) {
    var e = diariesById[id];
    if (!e || !entryModal) return;

    $('#entryModalDate').textContent = fmtCN(e.date) + ' · ' + WEEKDAYS[e.date.getDay()];
    $('#entryModalMood').textContent = e.mood;
    $('#entryModalTitle').textContent = e.title;
    $('#entryModalTags').innerHTML = e.tags.map(function (t) {
      return '<span>#' + escapeHTML(t) + '</span>';
    }).join('');
    $('#entryModalBody').innerHTML = e.paragraphs.map(function (p) {
      return '<p>' + escapeHTML(p) + '</p>';
    }).join('');
    $('#entryModalPhotos').innerHTML = e.photos.map(function (pid) {
      var p = photoById[pid];
      if (!p) return '';
      return '<figure>' +
        '<img src="' + escapeHTML(p.src) + '" alt="' + escapeHTML(p.caption) + '" loading="lazy">' +
        '<figcaption>' + escapeHTML(p.caption) + ' · ' + fmtDot(p.date) + '</figcaption>' +
      '</figure>';
    }).join('');
    $('#entryModalEnd').textContent = '— 写于 ' + fmtCN(e.date);

    var idx = diary.findIndex(function (x) { return x.id === id; });
    var newer = idx > 0 ? diary[idx - 1] : null;
    var older = idx < diary.length - 1 ? diary[idx + 1] : null;
    var prevBtn = $('#entryPrev');
    var nextBtn = $('#entryNext');
    prevBtn.disabled = !newer;
    nextBtn.disabled = !older;
    prevBtn.dataset.target = newer ? newer.id : '';
    nextBtn.dataset.target = older ? older.id : '';

    var scrollBox = $('#entryModalScroll');
    if (scrollBox) scrollBox.scrollTop = 0;

    clearTimeout(entryCloseTimer);
    var wasHidden = entryModal.hidden;
    if (wasHidden) entryTrigger = document.activeElement;
    entryModal.hidden = false;
    void entryModal.offsetWidth;
    entryModal.classList.add('is-open');
    document.body.classList.add('no-scroll');

    if (wasHidden) {
      var closeBtn = entryModal.querySelector('.modal-close');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
  }

  function closeEntryModal() {
    if (!entryModal || entryModal.hidden) return;
    entryModal.classList.remove('is-open');
    entryCloseTimer = setTimeout(function () {
      entryModal.hidden = true;
      if (entryTrigger && document.contains(entryTrigger) && typeof entryTrigger.focus === 'function') {
        entryTrigger.focus({ preventScroll: true });
      }
      entryTrigger = null;
      updateBodyLock();
    }, 240);
  }

  if (entryModal) {
    $$('[data-close]', entryModal).forEach(function (el) {
      el.addEventListener('click', closeEntryModal);
    });
    var prevEntryBtn = $('#entryPrev');
    var nextEntryBtn = $('#entryNext');
    if (prevEntryBtn) {
      prevEntryBtn.addEventListener('click', function () {
        if (this.dataset.target) openEntry(this.dataset.target);
      });
    }
    if (nextEntryBtn) {
      nextEntryBtn.addEventListener('click', function () {
        if (this.dataset.target) openEntry(this.dataset.target);
      });
    }
  }

  /* ---------- 相册 ---------- */
  var galleryGrid = $('#galleryGrid');
  var galleryChipsEl = $('#galleryChips');
  var galleryState = { category: '全部' };

  function renderGalleryChips() {
    if (!galleryChipsEl) return;
    var cats = ['全部'];
    photos.forEach(function (p) {
      if (cats.indexOf(p.category) === -1) cats.push(p.category);
    });
    galleryChipsEl.innerHTML = cats.map(function (c) {
      var active = galleryState.category === c;
      return '<button type="button" class="chip' + (active ? ' is-active' : '') + '" data-cat="' + escapeHTML(c) + '" aria-pressed="' + active + '">' +
        escapeHTML(c) + '</button>';
    }).join('');
  }

  function currentGalleryPhotos() {
    return photos.filter(function (p) {
      return galleryState.category === '全部' || p.category === galleryState.category;
    });
  }

  function renderGallery() {
    if (!galleryGrid) return;
    var list = currentGalleryPhotos();
    galleryGrid.innerHTML = list.map(function (p, idx) {
      return '<div class="shot-wrap reveal" style="--reveal-delay:' + Math.min(idx * 45, 270) + 'ms">' +
        '<figure class="shot" role="button" tabindex="0" data-id="' + escapeHTML(p.id) + '" aria-label="查看大图：' + escapeHTML(p.caption) + '">' +
          '<span class="shot-tape" aria-hidden="true"></span>' +
          '<div class="shot-frame"><img src="' + escapeHTML(p.src) + '" alt="' + escapeHTML(p.caption) + '" loading="lazy"></div>' +
          '<figcaption>' +
            '<span class="shot-caption">' + escapeHTML(p.caption) + '</span>' +
            '<span class="shot-date">' + fmtDot(p.date) + '</span>' +
          '</figcaption>' +
        '</figure>' +
      '</div>';
    }).join('');
    watchReveal(galleryGrid);
  }

  if (galleryChipsEl) {
    galleryChipsEl.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.chip');
      if (!btn) return;
      galleryState.category = btn.getAttribute('data-cat');
      renderGalleryChips();
      renderGallery();
    });
  }

  if (galleryGrid) {
    galleryGrid.addEventListener('click', function (ev) {
      var shot = ev.target.closest('.shot');
      if (shot) openLightbox(shot.getAttribute('data-id'));
    });
    galleryGrid.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      var shot = ev.target.closest('.shot');
      if (!shot) return;
      ev.preventDefault();
      openLightbox(shot.getAttribute('data-id'));
    });
  }

  /* ---------- 相册大图 ---------- */
  var lightbox = $('#lightbox');
  var lbList = [];
  var lbIndex = 0;
  var lbCloseTimer = null;
  var lbTrigger = null;

  function renderLightbox() {
    var p = lbList[lbIndex];
    if (!p) return;
    var img = $('#lbImg');
    if (img) { img.src = p.src; img.alt = p.caption; }
    setText('#lbCaption', p.caption);
    setText('#lbMeta', fmtDot(p.date) + ' · ' + p.category);
    setText('#lbCounter', (lbIndex + 1) + ' / ' + lbList.length);
    var prev = $('#lbPrev');
    var next = $('#lbNext');
    var hideArrows = lbList.length < 2;
    if (prev) prev.style.display = hideArrows ? 'none' : '';
    if (next) next.style.display = hideArrows ? 'none' : '';
  }

  function openLightbox(id) {
    if (!lightbox) return;
    lbList = currentGalleryPhotos();
    lbIndex = lbList.findIndex(function (p) { return p.id === id; });
    if (lbIndex === -1) return;

    renderLightbox();
    clearTimeout(lbCloseTimer);
    var wasHidden = lightbox.hidden;
    if (wasHidden) lbTrigger = document.activeElement;
    lightbox.hidden = false;
    void lightbox.offsetWidth;
    lightbox.classList.add('is-open');
    document.body.classList.add('no-scroll');

    if (wasHidden) {
      var closeBtn = lightbox.querySelector('.lb-close');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
  }

  function stepLightbox(dir) {
    if (!lbList.length) return;
    lbIndex = (lbIndex + dir + lbList.length) % lbList.length;
    renderLightbox();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-open');
    lbCloseTimer = setTimeout(function () {
      lightbox.hidden = true;
      if (lbTrigger && document.contains(lbTrigger) && typeof lbTrigger.focus === 'function') {
        lbTrigger.focus({ preventScroll: true });
      }
      lbTrigger = null;
      updateBodyLock();
    }, 240);
  }

  if (lightbox) {
    $$('[data-lb-close]', lightbox).forEach(function (el) {
      el.addEventListener('click', closeLightbox);
    });
    var lbPrev = $('#lbPrev');
    var lbNext = $('#lbNext');
    if (lbPrev) lbPrev.addEventListener('click', function () { stepLightbox(-1); });
    if (lbNext) lbNext.addEventListener('click', function () { stepLightbox(1); });

    var touchX = null;
    var touchY = null;
    lightbox.addEventListener('touchstart', function (ev) {
      var t = ev.changedTouches[0];
      touchX = t.clientX;
      touchY = t.clientY;
    }, { passive: true });
    lightbox.addEventListener('touchend', function (ev) {
      if (touchX === null) return;
      var t = ev.changedTouches[0];
      var dx = t.clientX - touchX;
      var dy = t.clientY - touchY;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        stepLightbox(dx > 0 ? -1 : 1);
      }
      touchX = null;
      touchY = null;
    }, { passive: true });
  }

  /* ---------- 键盘 ---------- */
  document.addEventListener('keydown', function (ev) {
    if (lightbox && !lightbox.hidden) {
      if (ev.key === 'Escape') closeLightbox();
      else if (ev.key === 'ArrowLeft') stepLightbox(-1);
      else if (ev.key === 'ArrowRight') stepLightbox(1);
      return;
    }
    if (entryModal && !entryModal.hidden && ev.key === 'Escape') {
      closeEntryModal();
    }
  });

  /* ---------- 顶栏状态与导航高亮 ---------- */
  var header = $('#siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var navLinks = $$('.site-nav a');
  var spySections = navLinks.map(function (a) {
    return document.getElementById(a.getAttribute('href').slice(1));
  }).filter(Boolean);

  if ('IntersectionObserver' in window && spySections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var hash = '#' + en.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === hash);
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    spySections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- 启动 ---------- */
  renderUpcoming();
  renderDates();
  renderYearChips();
  renderTimeline();
  renderGalleryChips();
  renderGallery();
  var diaryControlsEl = $('.diary-controls');
  if (diaryControlsEl && !diary.length) diaryControlsEl.style.display = 'none';
  watchReveal(document);
})();

(function () {
  'use strict';

  var DATA = window.SITE_DATA;
  var I18N = window.I18N || {};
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
  var PIN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>';

  /* ---------- 语言 ---------- */
  var LANGS = ['zh', 'en', 'ja'];
  var STORAGE_KEY = 'daily-notes-lang';

  function detectLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) { /* file:// 或隐私模式下可能不可用 */ }
    var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'zh').toLowerCase();
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('en') === 0) return 'en';
    return 'zh';
  }
  var lang = detectLang();

  function dict() { return I18N[lang] || I18N.zh || {}; }

  function T(key, vars) {
    var val = dict()[key];
    if (val === undefined) val = (I18N.zh || {})[key];
    if (val === undefined) val = key;
    val = String(val);
    if (vars) {
      val = val.replace(/\{(\w+)\}/g, function (m, k) {
        return Object.prototype.hasOwnProperty.call(vars, k) ? vars[k] : m;
      });
    }
    return val;
  }

  function Larr(key) {
    var v = dict()[key];
    return Array.isArray(v) ? v : ((I18N.zh || {})[key] || []);
  }

  /* 内容字段：字符串直接返回，多语言对象按当前语言取，缺省回退中文 */
  function pick(v) {
    if (v == null) return '';
    if (typeof v === 'string' || typeof v === 'number') return String(v);
    return v[lang] || v.zh || v.en || v.ja || '';
  }

  /* ---------- 日期工具 ---------- */
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function parseYMD(str) {
    var p = String(str).split('-').map(Number);
    if (p.length === 3) return new Date(p[0], p[1] - 1, p[2]);
    return null;
  }
  function diffDays(a, b) { return Math.round((startOfDay(a) - startOfDay(b)) / DAY_MS); }
  function fmtDot(d) { return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate()); }
  function fmtLong(d) {
    var y = d.getFullYear(), m = d.getMonth(), day = d.getDate();
    if (lang === 'en') return Larr('monthsShort')[m] + ' ' + day + ', ' + y;
    if (lang === 'ja') return y + '年' + (m + 1) + '月' + day + '日';
    return y + ' 年 ' + (m + 1) + ' 月 ' + day + ' 日';
  }
  function weekdayOf(d) { return Larr('weekdaysShort')[d.getDay()] || ''; }
  function ordinal(n) {
    var s = ['th', 'st', 'nd', 'rd'];
    var v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }

  /* ---------- 站点信息 ---------- */
  var site = DATA.site || {};
  var start = parseYMD(site.startDate) || new Date(2022, 4, 20);
  var names = site.names || ['LZC', 'LYQ'];

  function setText(sel, val) {
    if (val === undefined || val === null) return;
    $$(sel).forEach(function (el) { el.textContent = val; });
  }

  function bindSite() {
    setText('[data-site="title"]', site.title);
    setText('[data-site="tagline"]', pick(site.tagline));
    setText('[data-site="nameA"]', names[0]);
    setText('[data-site="nameB"]', names[1]);
    setText('[data-site="startYear"]', String(start.getFullYear()));
    setText('[data-site="startDot"]', fmtDot(start));
    setText('[data-site="side"]', (site.title || '') + ' — DAILY NOTES');
    setText('[data-site="year"]', String(new Date().getFullYear()));
  }

  function elapsedInfo() {
    var now = new Date();
    var elapsed = Math.max(0, now.getTime() - start.getTime());
    var days = Math.floor(elapsed / DAY_MS);
    var rem = elapsed % DAY_MS;
    return {
      days: days,
      hh: Math.floor(rem / 3600000),
      mm: Math.floor((rem % 3600000) / 60000),
      ss: Math.floor((rem % 60000) / 1000)
    };
  }

  function applyStaticText() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    $$('[data-i18n]').forEach(function (el) { el.textContent = T(el.getAttribute('data-i18n')); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', T(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-placeholder]').forEach(function (el) { el.setAttribute('placeholder', T(el.getAttribute('data-i18n-placeholder'))); });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', T(el.getAttribute('data-i18n-alt'))); });

    document.title = site.title + ' · ' + T('meta.titleSuffix');
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', T('meta.desc'));

    bindSite();

    var heroSub = $('#heroSub');
    if (heroSub) {
      heroSub.innerHTML = T('hero.sub', {
        date: fmtLong(start),
        days: '<span id="heroDays">' + elapsedInfo().days + '</span>'
      });
    }
    var timerSince = $('#timerSince');
    if (timerSince) timerSince.textContent = T('timer.since', { date: fmtLong(start) });
    var footerMeta = $('#footerMeta');
    if (footerMeta) footerMeta.textContent = T('footer.meta', { year: new Date().getFullYear(), date: fmtDot(start) });

    updateLangSwitch();
  }

  /* ---------- 滚动入场 ---------- */
  var revealObserver = null;
  var instantReveal = false;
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
      if (instantReveal || !revealObserver) { el.classList.add('is-visible'); return; }
      revealObserver.observe(el);
    });
  }

  /* ---------- 在一起计时 ---------- */
  function updateClock() {
    var info = elapsedInfo();
    var d = $('#days');
    if (d) d.textContent = String(info.days);
    var hd = $('#heroDays');
    if (hd) hd.textContent = String(info.days);
    var hh = $('#hh');
    if (hh) hh.textContent = pad2(info.hh);
    var mm = $('#mm');
    if (mm) mm.textContent = pad2(info.mm);
    var ss = $('#ss');
    if (ss) ss.textContent = pad2(info.ss);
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

  function nthText(n) {
    return T('anniv.nth', { n: n, ord: ordinal(n) });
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
        ? '<span class="up-num is-text">' + T('common.today') + '</span>'
        : '<span class="up-num">' + i.days + '</span><span class="up-unit">' + T('unit.daysAfter') + '</span>';
      var dateText = fmtDot(i.next || i.anchor) + (i.nth ? ' · ' + nthText(i.nth) : '');
      return '<li class="upcoming-item">' +
        '<div class="up-days">' + daysHtml + '</div>' +
        '<strong class="up-name">' + escapeHTML(pick(it.title)) + '</strong>' +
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
      var kindLabel = it.repeat === 'yearly' ? T('dates.yearly') : T('dates.once');
      var nthSuffix = i.nth ? ' · ' + nthText(i.nth) : '';
      var target, big, statusClass = '';
      if (i.kind === 'past') {
        target = T('dates.since', { date: fmtDot(i.anchor) });
        big = '<span class="date-num">' + i.days + '</span><span class="date-unit">' + T('unit.daysAgo') + '</span>';
      } else if (i.days === 0) {
        statusClass = ' is-today';
        target = fmtDot(i.next || i.anchor) + nthSuffix;
        big = '<span class="date-num is-text">' + T('common.today') + '</span>';
      } else {
        target = T('dates.next', { date: fmtDot(i.next || i.anchor) }) + nthSuffix;
        big = '<span class="date-num">' + i.days + '</span><span class="date-unit">' + T('unit.daysAfter') + '</span>';
      }
      var cls = 'date-card' + (it.major ? ' is-major' : '') + statusClass;
      return '<div class="date-cell reveal" style="--reveal-delay:' + Math.min(idx * 70, 350) + 'ms">' +
        '<article class="' + cls + '">' +
          '<div class="date-card-top">' +
            '<span class="date-kind">' + kindLabel + '</span>' +
            '<span class="date-index">NO.' + pad2(idx + 1) + '</span>' +
          '</div>' +
          '<h3 class="date-title">' + escapeHTML(pick(it.title)) + '</h3>' +
          '<p class="date-target">' + target + '</p>' +
          '<div class="date-big">' + big + '</div>' +
          '<p class="date-note">“' + escapeHTML(pick(it.note || '')) + '”</p>' +
        '</article>' +
      '</div>';
    }).join('');
    watchReveal(grid);
  }

  /* ---------- 照片数据 ---------- */
  var photoCategories = (DATA.photoCategories || []).map(function (c) {
    return { key: String(c.key), label: c.label || c.key };
  });

  var photos = (DATA.photos || []).map(function (p) {
    return {
      id: p.id,
      src: p.src,
      caption: p.caption,
      date: parseYMD(p.date) || new Date(),
      catKey: String(p.category || ''),
      location: p.location || '',
      coords: p.coords || ''
    };
  });

  // 数据里如果出现没登记过的分类 key，也自动补一个分类
  photos.forEach(function (p) {
    if (!p.catKey) return;
    var exists = photoCategories.some(function (c) { return c.key === p.catKey; });
    if (!exists) photoCategories.push({ key: p.catKey, label: p.catKey });
  });

  function categoryLabel(key) {
    var hit = photoCategories.filter(function (c) { return c.key === key; })[0];
    return hit ? pick(hit.label) : String(key || '');
  }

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
        (y === 'all' ? T('common.all') : y) + '</button>';
    }).join('');
  }

  function getFilteredDiary() {
    var q = diaryState.query;
    return diary.filter(function (e) {
      if (diaryState.year !== 'all' && String(e.date.getFullYear()) !== diaryState.year) return false;
      if (!q) return true;
      var hay = (pick(e.title) + ' ' + e.paragraphs.map(pick).join(' ') + ' ' + e.tags.map(pick).join(' ')).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function renderTimeline() {
    if (!timelineEl) return;
    var list = getFilteredDiary();
    var descEl = $('#diaryDesc');
    if (descEl) descEl.textContent = T('journal.desc', { n: list.length });

    timelineEl.classList.toggle('is-empty', !list.length);
    if (!diary.length) {
      timelineEl.innerHTML = '<p class="timeline-empty">' + T('journal.emptyNone') + '</p>';
      return;
    }
    if (!list.length) {
      timelineEl.innerHTML = '<p class="timeline-empty">' + T('journal.emptySearch') + '</p>';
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
      var titleText = pick(e.title);
      var thumb = '';
      var firstPhoto = e.photos.length ? photoById[e.photos[0]] : null;
      if (firstPhoto) {
        thumb = '<div class="entry-thumb"><img src="' + escapeHTML(firstPhoto.src) + '" alt="' + escapeHTML(pick(firstPhoto.caption)) + '" loading="lazy"></div>';
      }
      var tags = e.tags.map(function (t) {
        return '<span class="entry-tag">#' + escapeHTML(pick(t)) + '</span>';
      }).join('<span class="tag-dot" aria-hidden="true">·</span>');

      html += '<article class="entry reveal" data-id="' + escapeHTML(e.id) + '" style="--reveal-delay:' + Math.min(idx * 50, 250) + 'ms">' +
        '<div class="entry-date" aria-hidden="true">' +
          '<span class="entry-day">' + pad2(e.date.getDate()) + '</span>' +
          '<span class="entry-ym">' + y + '.' + pad2(e.date.getMonth() + 1) + '</span>' +
        '</div>' +
        '<div class="entry-axis" aria-hidden="true"><span class="entry-dot"></span></div>' +
        '<div class="entry-card" role="button" tabindex="0" aria-label="' + escapeHTML(T('journal.entryAria', { title: titleText })) + '">' +
          '<div class="entry-main">' +
            '<div class="entry-meta">' +
              '<span class="mood-seal">' + escapeHTML(pick(e.mood)) + '</span>' +
              '<span class="entry-weekday">' + weekdayOf(e.date) + '</span>' +
              '<span class="entry-tags">' + tags + '</span>' +
            '</div>' +
            '<h3 class="entry-title">' + escapeHTML(titleText) + '</h3>' +
            '<p class="entry-excerpt">' + escapeHTML(pick(e.paragraphs[0] || '')) + '</p>' +
            '<span class="entry-more">' + T('journal.read') + '<span class="arrow" aria-hidden="true">→</span></span>' +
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

    $('#entryModalDate').textContent = fmtLong(e.date) + ' · ' + weekdayOf(e.date);
    $('#entryModalMood').textContent = pick(e.mood);
    $('#entryModalTitle').textContent = pick(e.title);
    $('#entryModalTags').innerHTML = e.tags.map(function (t) {
      return '<span>#' + escapeHTML(pick(t)) + '</span>';
    }).join('');
    $('#entryModalBody').innerHTML = e.paragraphs.map(function (p) {
      return '<p>' + escapeHTML(pick(p)) + '</p>';
    }).join('');
    $('#entryModalPhotos').innerHTML = e.photos.map(function (pid) {
      var p = photoById[pid];
      if (!p) return '';
      var cap = pick(p.caption);
      var loc = pick(p.location);
      return '<figure>' +
        '<img src="' + escapeHTML(p.src) + '" alt="' + escapeHTML(cap) + '" loading="lazy">' +
        '<figcaption>' + escapeHTML(cap) + ' · ' + fmtDot(p.date) + (loc ? ' · ' + escapeHTML(loc) : '') + '</figcaption>' +
      '</figure>';
    }).join('');
    $('#entryModalEnd').textContent = T('journal.writtenOn', { date: fmtLong(e.date) });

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
  var galleryState = { category: 'all' };

  function getCategories() {
    var cats = [{ key: 'all', label: T('common.all') }];
    photoCategories.forEach(function (c) {
      cats.push({ key: c.key, label: pick(c.label) });
    });
    return cats;
  }

  function renderGalleryChips() {
    if (!galleryChipsEl) return;
    galleryChipsEl.innerHTML = getCategories().map(function (c) {
      var active = galleryState.category === c.key;
      return '<button type="button" class="chip' + (active ? ' is-active' : '') + '" data-cat="' + escapeHTML(c.key) + '" aria-pressed="' + active + '">' +
        escapeHTML(c.label) + '</button>';
    }).join('');
  }

  function currentGalleryPhotos() {
    return photos.filter(function (p) {
      return galleryState.category === 'all' || p.catKey === galleryState.category;
    });
  }

  function renderGallery() {
    if (!galleryGrid) return;
    var list = currentGalleryPhotos();
    if (!list.length) {
      galleryGrid.innerHTML = '<p class="gallery-empty">' + T('gallery.emptyCat') + '</p>';
      return;
    }
    galleryGrid.innerHTML = list.map(function (p, idx) {
      var cap = pick(p.caption);
      var loc = pick(p.location);
      return '<div class="shot-wrap reveal" style="--reveal-delay:' + Math.min(idx * 45, 270) + 'ms">' +
        '<figure class="shot" role="button" tabindex="0" data-id="' + escapeHTML(p.id) + '" aria-label="' + escapeHTML(T('gallery.shotAria', { caption: cap })) + '">' +
          '<span class="shot-tape" aria-hidden="true"></span>' +
          '<div class="shot-frame"><img src="' + escapeHTML(p.src) + '" alt="' + escapeHTML(cap) + '" loading="lazy"></div>' +
          '<figcaption>' +
            '<span class="shot-caption">' + escapeHTML(cap) + '</span>' +
            '<span class="shot-meta">' +
              (loc ? '<span class="shot-loc">' + PIN_SVG + escapeHTML(loc) + '</span>' : '<span></span>') +
              '<span class="shot-date">' + fmtDot(p.date) + '</span>' +
            '</span>' +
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
    var cap = pick(p.caption);
    var loc = pick(p.location);
    var img = $('#lbImg');
    if (img) { img.src = p.src; img.alt = cap; }
    setText('#lbCaption', cap);
    setText('#lbMeta', (loc ? loc + ' · ' : '') + fmtDot(p.date) + ' · ' + categoryLabel(p.catKey));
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

  /* ---------- 语言切换 ---------- */
  function updateLangSwitch() {
    $$('.lang-switch button').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function setLang(next) {
    if (LANGS.indexOf(next) === -1 || next === lang) return;
    lang = next;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    instantReveal = true;
    applyStaticText();
    updateClock();
    renderUpcoming();
    renderDates();
    renderYearChips();
    renderTimeline();
    renderGalleryChips();
    renderGallery();
    instantReveal = false;
  }

  var langSwitchEl = $('.lang-switch');
  if (langSwitchEl) {
    langSwitchEl.addEventListener('click', function (ev) {
      var btn = ev.target.closest('button[data-lang]');
      if (btn) setLang(btn.getAttribute('data-lang'));
    });
  }

  /* ---------- 启动 ---------- */
  applyStaticText();
  updateClock();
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

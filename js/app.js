/* Serein — interactions */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var lang = 'en';
  try { lang = localStorage.getItem('serein-lang') || 'en'; } catch (e) {}
  var t = function (k) { var d = DATA.i18n[lang] || DATA.i18n.en; return (k in d) ? d[k] : (DATA.i18n.en[k] || k); };
  var L = function (o) { return o ? (o[lang] != null ? o[lang] : o.en) : ''; };
  var num = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };

  var ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
  var ICON_STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.5 5.3 5.8.7-4.3 4 1.1 5.8-5.1-2.8-5.1 2.8 1.1-5.8-4.3-4 5.8-.7z"/></svg>';

  /* ---------------- opening hours & availability ---------------- */
  var HOURS = { 0: [600, 1320], 1: [600, 1320], 2: [600, 1320], 3: [600, 1320], 4: [600, 1320], 5: [720, 1320], 6: [600, 1320] };
  var SLOT_STEP = 30;

  var CAPS = {
    face: ['farida', 'yasmine'], hair: ['nour'], body: ['farida'], nails: ['malak'], bridal: ['yasmine', 'nour']
  };
  var PKG_CAPS = { 'half-day': ['farida'], 'bridal-journey': ['yasmine', 'nour'], 'quiet-hour': ['farida', 'nour'] };

  function svcById(kind, id) {
    var arr = kind === 'package' ? DATA.packages : DATA.treatments;
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
  }
  function svcMeta(s) {
    if (!s) return null;
    var o = svcById(s.kind, s.id);
    if (!o) return null;
    var dur = s.kind === 'package' ? (o.id === 'half-day' ? 210 : o.id === 'bridal-journey' ? 180 : 90) : o.dur;
    return { item: o, dur: dur, price: o.price, name: L(o.name), kind: s.kind, id: s.id, cat: o.cat };
  }
  function capsFor(meta) {
    if (!meta) return [];
    if (meta.kind === 'package') return PKG_CAPS[meta.id] || ['farida', 'nour', 'yasmine', 'malak'];
    return CAPS[meta.cat] || ['farida', 'nour', 'yasmine', 'malak'];
  }
  function specialistById(id) { for (var i = 0; i < DATA.team.length; i++) if (DATA.team[i].id === id) return DATA.team[i]; return null; }

  function ymd(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function fmtTime(mins) {
    return String(Math.floor(mins / 60)).padStart(2, '0') + ':' + String(mins % 60).padStart(2, '0');
  }
  function locale() { return lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB'; }
  function fmtDayLong(dateStr) {
    var d = new Date(dateStr + 'T12:00:00');
    return new Intl.DateTimeFormat(locale(), { weekday: 'long', day: 'numeric', month: 'long' }).format(d);
  }

  /* ---------------- bookings storage ---------------- */
  var STORE = 'serein-bookings';
  function getBookings() { try { return JSON.parse(localStorage.getItem(STORE) || '[]'); } catch (e) { return []; } }
  function saveBookings(list) { try { localStorage.setItem(STORE, JSON.stringify(list)); } catch (e) {} }

  function bookedSlots(specId, dateStr) {
    return getBookings().filter(function (b) { return b.status !== 'cancelled' && b.spec === specId && b.date === dateStr; }).map(function (b) { return b.time; });
  }

  function slotsFor(dateStr, meta, specId) {
    if (!meta) return [];
    var d = new Date(dateStr + 'T12:00:00');
    var wd = d.getDay();
    var span = HOURS[wd];
    var out = [];
    var now = new Date();
    var isToday = ymd(now) === dateStr;
    var nowMins = now.getHours() * 60 + now.getMinutes();
    var specs = specId === 'any' ? capsFor(meta) : [specId];
    var busy = {};
    specs.forEach(function (sid) {
      var s = specialistById(sid);
      if (!s || s.off.indexOf(wd) > -1) return;
      bookedSlots(sid, dateStr).forEach(function (tm) { busy[tm] = (busy[tm] || 0) + 1; });
    });
    for (var m = span[0]; m + meta.dur <= span[1]; m += SLOT_STEP) {
      var tm = fmtTime(m);
      if (isToday && m <= nowMins + 45) continue;
      var freeSpecs = specs.filter(function (sid) {
        var s = specialistById(sid);
        if (!s || s.off.indexOf(wd) > -1) return false;
        return bookedSlots(sid, dateStr).indexOf(tm) === -1;
      });
      out.push({ time: tm, free: freeSpecs.length > 0, specs: freeSpecs });
    }
    return out;
  }

  /* ---------------- state ---------------- */
  var state = { cat: 'all', step: 1, service: null, spec: 'any', date: null, time: null, lastRef: null };

  /* ---------------- i18n ---------------- */
  function applyI18n() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    var lb = $('#langLabel');
    if (lb) lb.textContent = lang === 'ar' ? 'EN' : 'العربية';
    $('#langToggle').setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    $('#themeToggle').setAttribute('aria-label', lang === 'ar' ? 'تبديل الوضع الليلي' : 'Toggle dark mode');
  }

  /* ---------------- renderers ---------------- */
  function renderMarquee() {
    var words = t('marquee');
    var html = '';
    for (var r = 0; r < 2; r++) words.forEach(function (w) { html += '<span>' + w + '</span>'; });
    $('#marqueeTrack').innerHTML = html;
  }

  function renderFilters() {
    var box = $('#treatFilters');
    box.innerHTML = DATA.cats.map(function (c) {
      return '<button class="chip' + (state.cat === c.id ? ' is-active' : '') + '" data-cat="' + c.id + '" role="tab" aria-selected="' + (state.cat === c.id) + '">' + L(c) + '</button>';
    }).join('');
  }

  function renderTreatments() {
    var list = DATA.treatments.filter(function (x) { return state.cat === 'all' || x.cat === state.cat; });
    var catName = function (id) { for (var i = 0; i < DATA.cats.length; i++) if (DATA.cats[i].id === id) return L(DATA.cats[i]); return ''; };
    $('#treatGrid').innerHTML = list.map(function (x, i) {
      return '<article class="tcard" data-reveal style="transition-delay:' + (i % 3) * 60 + 'ms">' +
        '<button class="tcard-img" data-open="' + x.id + '" aria-label="' + L(x.name) + '">' +
          '<img src="' + x.img + '" alt="' + L(x.name) + '" loading="lazy" width="1100" height="825">' +
          '<span class="tcard-cat">' + catName(x.cat) + '</span>' +
        '</button>' +
        '<div class="tcard-body">' +
          '<h3 class="tcard-name">' + L(x.name) + '</h3>' +
          '<p class="tcard-desc">' + L(x.short) + '</p>' +
          '<div class="tcard-foot">' +
            '<div><div class="tcard-price">' + num(x.price) + ' ' + t('unit.egp') + '</div><div class="tcard-dur">' + x.dur + ' ' + t('unit.min') + '</div></div>' +
            '<button class="tcard-go" data-open="' + x.id + '">' + t('treat.details') + ICON_ARROW + '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
    observeReveals();
  }

  function renderPackages() {
    $('#ritualList').innerHTML = DATA.packages.map(function (p, i) {
      return '<article class="ritual" data-reveal style="transition-delay:' + i * 70 + 'ms">' +
        '<div class="ritual-media"><img src="' + p.img + '" alt="' + L(p.name) + '" loading="lazy" width="1100" height="733"></div>' +
        '<div class="ritual-body">' +
          '<h3 class="ritual-name">' + L(p.name) + '</h3>' +
          '<p class="ritual-desc">' + L(p.desc) + '</p>' +
          '<ul class="ritual-includes">' + L(p.includes).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
          '<div class="ritual-foot">' +
            '<div class="ritual-price">' + num(p.price) + ' ' + t('unit.egp') + '<small>' + p.dur + '</small></div>' +
            '<button class="btn btn-primary btn-sm" data-pkg="' + p.id + '">' + t('rituals.reserve') + '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
    observeReveals();
  }

  function renderTeam() {
    $('#teamGrid').innerHTML = DATA.team.map(function (m, i) {
      return '<article class="tm" data-reveal style="transition-delay:' + i * 60 + 'ms">' +
        '<div class="tm-img"><img src="' + m.img + '" alt="' + L(m.name) + '" loading="lazy" width="800" height="1000"></div>' +
        '<div class="tm-body">' +
          '<h3 class="tm-name">' + L(m.name) + '</h3>' +
          '<p class="tm-role">' + L(m.role) + '</p>' +
          '<div class="tm-tags">' + L(m.tags).map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
          '<button class="tm-book" data-spec="' + m.id + '">' + t('team.book') + ' ' + L(m.name) + ' ' + ICON_ARROW + '</button>' +
        '</div>' +
      '</article>';
    }).join('');
    observeReveals();
  }

  function renderGallery() {
    $('#galleryGrid').innerHTML = DATA.gallery.map(function (g, i) {
      return '<button class="gal" data-lb="' + i + '" aria-label="' + L(g.cap) + '">' +
        '<img src="' + g.img + '" alt="' + L(g.cap) + '" loading="lazy">' +
        '<span>' + L(g.cap) + '</span>' +
      '</button>';
    }).join('');
  }

  function renderTiers() {
    $('#tierList').innerHTML = DATA.tiers.map(function (tr, i) {
      return '<article class="tier' + (tr.feat ? ' is-feat' : '') + '" data-reveal style="transition-delay:' + i * 70 + 'ms">' +
        (tr.feat ? '<span class="tier-flag">' + t('member.popular') + '</span>' : '') +
        '<h3 class="tier-name">' + L(tr.name) + '</h3>' +
        '<div class="tier-price">' + num(tr.price) + ' <small>' + t('member.month') + '</small></div>' +
        '<ul class="tier-list">' + L(tr.list).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
        '<button class="btn btn-ghost btn-sm" data-tier="' + tr.id + '">' + t('member.choose') + '</button>' +
      '</article>';
    }).join('');
    observeReveals();
  }

  function renderReviews() {
    $('#revGrid').innerHTML = DATA.reviews.map(function (r, i) {
      return '<article class="rev" data-reveal style="transition-delay:' + i * 60 + 'ms">' +
        '<div class="rev-mark">“</div>' +
        '<p>' + L(r.text) + '</p>' +
        '<div class="rev-stars">' + ICON_STAR.repeat(5) + '</div>' +
        '<div class="rev-who"><span class="rev-av">' + r.who.split('.')[0] + '</span>' +
          '<div><div class="rev-name">' + r.who + '</div><div class="rev-meta">' + t('rev.sample') + ' · ' + L(r.meta) + '</div></div>' +
        '</div>' +
      '</article>';
    }).join('');
    observeReveals();
  }

  /* ---------------- reveal ---------------- */
  var io = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) { $$('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); }); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    $$('[data-reveal]:not(.is-in)').forEach(function (el) { io.observe(el); });
  }

  /* ---------------- drawer ---------------- */
  function openDrawer(id) {
    var x = svcById('treatment', id);
    if (!x) return;
    $('#drawerBody').innerHTML =
      '<div class="drawer-hero"><img src="' + x.img + '" alt="' + L(x.name) + '"></div>' +
      '<div class="drawer-content">' +
        '<p class="drawer-kicker">' + t('drawer.includes') + '</p>' +
        '<h3 class="drawer-title" id="drawerTitle">' + L(x.name) + '</h3>' +
        '<p class="drawer-desc">' + L(x.desc) + '</p>' +
        '<div class="drawer-facts">' +
          '<div><span>' + t('drawer.duration') + '</span><b>' + x.dur + ' ' + t('unit.min') + '</b></div>' +
          '<div><span>' + t('drawer.price') + '</span><b>' + num(x.price) + ' ' + t('unit.egp') + '</b></div>' +
        '</div>' +
        '<ul class="drawer-includes">' + L(x.includes).map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>' +
        '<div class="drawer-actions"><button class="btn btn-primary" data-book="' + x.id + '">' + t('drawer.book') + '</button></div>' +
      '</div>';
    var d = $('#drawer');
    d.classList.add('is-open');
    d.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    var d = $('#drawer');
    d.classList.remove('is-open');
    d.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ---------------- lightbox ---------------- */
  var lbIndex = 0;
  function openLightbox(i) {
    lbIndex = i;
    var g = DATA.gallery[i];
    $('#lbImg').src = g.img;
    $('#lbImg').alt = L(g.cap);
    $('#lightbox').classList.add('is-open');
    $('#lightbox').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    $('#lightbox').classList.remove('is-open');
    $('#lightbox').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function stepLightbox(dir) {
    lbIndex = (lbIndex + dir + DATA.gallery.length) % DATA.gallery.length;
    var g = DATA.gallery[lbIndex];
    $('#lbImg').src = g.img;
    $('#lbImg').alt = L(g.cap);
  }

  /* ---------------- booking ---------------- */
  function setStep(n) {
    state.step = n;
    $$('.booking-panel').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== String(n); });
    $$('#steps li').forEach(function (li) {
      var s = Number(li.getAttribute('data-step'));
      li.classList.toggle('is-active', s === n || (n === 5 && s === 4));
      li.classList.toggle('is-done', s < n);
    });
    renderSide();
  }

  function renderPickServices() {
    var rows = DATA.treatments.map(function (x) {
      return '<button class="pick' + (state.service && state.service.kind === 'treatment' && state.service.id === x.id ? ' is-sel' : '') + '" data-svc="treatment:' + x.id + '">' +
        '<span class="pick-cat">' + x.dur + ' ' + t('unit.min') + '</span>' +
        '<span><span class="pick-name">' + L(x.name) + '</span><br><span class="pick-meta">' + L(x.short) + '</span></span>' +
        '<span class="pick-price">' + num(x.price) + '</span>' +
      '</button>';
    }).join('');
    var pk = DATA.packages.map(function (p) {
      return '<button class="pick' + (state.service && state.service.kind === 'package' && state.service.id === p.id ? ' is-sel' : '') + '" data-svc="package:' + p.id + '">' +
        '<span class="pick-cat">' + t('rituals.title') + '</span>' +
        '<span><span class="pick-name">' + L(p.name) + '</span><br><span class="pick-meta">' + p.dur + '</span></span>' +
        '<span class="pick-price">' + num(p.price) + '</span>' +
      '</button>';
    }).join('');
    $('#pickServices').innerHTML = rows + pk;
  }

  function renderPickSpecialists() {
    var meta = svcMeta(state.service);
    var caps = capsFor(meta);
    var html = '<button class="spick spick-any' + (state.spec === 'any' ? ' is-sel' : '') + '" data-specpick="any">' +
      '<span class="spick-av">✳</span><span><span class="spick-name">' + t('book.anyone') + '</span><span class="spick-role">' + t('book.anyoneRole') + '</span></span></button>';
    DATA.team.filter(function (m) { return caps.indexOf(m.id) > -1; }).forEach(function (m) {
      html += '<button class="spick' + (state.spec === m.id ? ' is-sel' : '') + '" data-specpick="' + m.id + '">' +
        '<img src="' + m.img + '" alt="' + L(m.name) + '">' +
        '<span><span class="spick-name">' + L(m.name) + '</span><span class="spick-role">' + L(m.role) + '</span></span></button>';
    });
    $('#pickSpecialists').innerHTML = html;
  }

  function renderDays() {
    var meta = svcMeta(state.service);
    if (!meta) return;
    var caps = state.spec === 'any' ? capsFor(meta) : [state.spec];
    var days = [];
    var today = new Date();
    for (var i = 0; i < 21; i++) {
      var d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      days.push(d);
    }
    var wdShort = new Intl.DateTimeFormat(locale(), { weekday: 'short' });
    var mShort = new Intl.DateTimeFormat(locale(), { month: 'short' });
    var info = days.map(function (d) {
      var ds = ymd(d), wd = d.getDay();
      var anyOpen = caps.some(function (sid) { var s = specialistById(sid); return s && s.off.indexOf(wd) === -1; });
      var has = slotsFor(ds, meta, state.spec).some(function (s) { return s.free; });
      return { d: d, ds: ds, wd: wd, anyOpen: anyOpen, has: has };
    });
    if (!state.date || !info.some(function (x) { return x.ds === state.date && x.has; })) {
      var firstFree = info.filter(function (x) { return x.has; })[0];
      state.date = (firstFree || info[0]).ds;
    }
    $('#dayStrip').innerHTML = info.map(function (x) {
      var d = x.d, ds = x.ds, anyOpen = x.anyOpen, has = x.has;
      return '<button class="day' + (state.date === ds ? ' is-sel' : '') + (!anyOpen || !has ? ' is-off' : '') + '" data-day="' + ds + '" role="tab" aria-selected="' + (state.date === ds) + '">' +
        '<span class="day-w">' + wdShort.format(d) + '</span>' +
        '<span class="day-n">' + d.getDate() + '</span>' +
        '<span class="day-m">' + mShort.format(d) + '</span>' +
      '</button>';
    }).join('');
  }

  function renderSlots() {
    var meta = svcMeta(state.service);
    var grid = $('#slotGrid');
    if (!meta || !state.date) { grid.innerHTML = ''; return; }
    var slots = slotsFor(state.date, meta, state.spec);
    var free = slots.filter(function (s) { return s.free; });
    if (!free.length) {
      grid.innerHTML = '<p class="side-empty" style="grid-column:1/-1">' + (lang === 'ar' ? 'لا توجد أوقات متاحة في هذا اليوم. جرّبي يومًا آخر.' : 'No times left on this day. Try another day.') + '</p>';
      return;
    }
    grid.innerHTML = slots.map(function (s) {
      return '<button class="slot' + (state.time === s.time ? ' is-sel' : '') + '" data-slot="' + s.time + '"' + (s.free ? '' : ' disabled') + '>' + s.time + '</button>';
    }).join('');
  }

  function renderSide() {
    var meta = svcMeta(state.service);
    var box = $('#bookingSide');
    if (!meta) { box.innerHTML = '<h4>' + t('book.title') + '</h4><p class="side-empty">' + t('side.empty') + '</p>'; return; }
    var specName = state.spec === 'any' ? t('book.anyone') : L(specialistById(state.spec).name);
    if (state.assigned && state.spec === 'any') specName = L(specialistById(state.assigned).name);
    var when = state.date ? fmtDayLong(state.date) + (state.time ? ' · ' + state.time : '') : '—';
    box.innerHTML = '<h4>' + t('book.title') + '</h4>' +
      '<div class="side-row"><span class="k">' + t('side.service') + '</span><span class="v">' + meta.name + '</span></div>' +
      '<div class="side-row"><span class="k">' + t('side.specialist') + '</span><span class="v">' + specName + '</span></div>' +
      '<div class="side-row"><span class="k">' + t('side.when') + '</span><span class="v">' + when + '</span></div>' +
      '<div class="side-row"><span class="k">' + t('side.duration') + '</span><span class="v">' + meta.dur + ' ' + t('unit.min') + '</span></div>' +
      '<div class="side-row"><span class="k">' + t('side.total') + '</span><span class="v">' + num(meta.price) + ' ' + t('unit.egp') + '</span></div>';
  }

  function renderSummary() {
    var meta = svcMeta(state.service);
    if (!meta) return;
    var specName = state.spec === 'any' ? (state.assigned ? L(specialistById(state.assigned).name) : t('book.anyone')) : L(specialistById(state.spec).name);
    $('#bookSummary').innerHTML =
      '<div><span class="k">' + t('side.service') + '</span><span class="v">' + meta.name + '</span></div>' +
      '<div><span class="k">' + t('side.specialist') + '</span><span class="v">' + specName + '</span></div>' +
      '<div><span class="k">' + t('side.when') + '</span><span class="v">' + fmtDayLong(state.date) + ' · ' + state.time + '</span></div>' +
      '<div><span class="k">' + t('side.total') + '</span><span class="v">' + num(meta.price) + ' ' + t('unit.egp') + '</span></div>';
  }

  function goToStep3() {
    renderDays(); renderSlots(); setStep(3);
  }

  function selectService(kind, id) {
    state.service = { kind: kind, id: id };
    state.spec = 'any'; state.date = null; state.time = null; state.assigned = null;
    renderPickServices();
    renderPickSpecialists();
    setStep(2);
    scrollToBooking();
  }
  function scrollToBooking() {
    var el = document.getElementById('booking');
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  }

  function makeRef() {
    var s = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', out = '';
    for (var i = 0; i < 4; i++) out += s[Math.floor(Math.random() * s.length)];
    return 'SRN-' + out;
  }

  function confirmBooking(e) {
    e.preventDefault();
    var name = $('#bkName'), phone = $('#bkPhone'), email = $('#bkEmail'), notes = $('#bkNotes');
    var ok = true;
    var setErr = function (field, key, msg) {
      var wrap = field.closest('.field');
      var err = wrap.querySelector('.err');
      if (msg) { wrap.classList.add('has-err'); err.textContent = msg; ok = false; }
      else { wrap.classList.remove('has-err'); err.textContent = ''; }
    };
    setErr(name, 'name', name.value.trim().length < 2 ? t('book.errName') : '');
    var digits = phone.value.replace(/[^\d]/g, '');
    setErr(phone, 'phone', digits.length < 8 || digits.length > 15 ? t('book.errPhone') : '');
    setErr(email, 'email', email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value) ? t('book.errEmail') : '');
    if (!ok) return;
    if (!state.date || !state.time) { setStep(3); return; }

    var meta = svcMeta(state.service);
    var specId = state.spec === 'any' ? (state.assigned || capsFor(meta)[0]) : state.spec;
    var b = {
      ref: makeRef(),
      kind: state.service.kind,
      svc: state.service.id,
      svcName: L(svcById(state.service.kind, state.service.id).name),
      spec: specId,
      specName: L(specialistById(specId).name),
      date: state.date,
      time: state.time,
      dur: meta.dur,
      price: meta.price,
      name: name.value.trim(),
      phone: phone.value.trim(),
      email: email.value.trim(),
      notes: notes.value.trim(),
      status: 'confirmed',
      created: new Date().toISOString()
    };
    var list = getBookings(); list.push(b); saveBookings(list);
    state.lastRef = b.ref;
    renderTicket(b);
    setStep(5);
    $('#bookForm').reset();
    scrollToBooking();
  }

  function renderTicket(b) {
    $('#ticket').innerHTML =
      '<div class="ref"><span class="k">' + (lang === 'ar' ? 'الرقم المرجعي' : 'Reference') + '</span><b>' + b.ref + '</b></div>' +
      '<div><span class="k">' + t('side.service') + '</span><span class="v">' + b.svcName + '</span></div>' +
      '<div><span class="k">' + t('side.specialist') + '</span><span class="v">' + b.specName + '</span></div>' +
      '<div><span class="k">' + t('side.when') + '</span><span class="v">' + fmtDayLong(b.date) + '</span></div>' +
      '<div><span class="k">' + (lang === 'ar' ? 'الساعة' : 'Time') + '</span><span class="v">' + b.time + '</span></div>' +
      '<div><span class="k">' + t('side.total') + '</span><span class="v">' + num(b.price) + ' ' + t('unit.egp') + '</span></div>' +
      '<div><span class="k">' + (lang === 'ar' ? 'الاسم' : 'Name') + '</span><span class="v">' + b.name + '</span></div>';
  }

  function downloadIcs() {
    var b = getBookings().filter(function (x) { return x.ref === state.lastRef; })[0];
    if (!b) return;
    var dt = b.date.replace(/-/g, '') + 'T' + b.time.replace(':', '') + '00';
    var endMins = (function () { var p = b.time.split(':'); return Number(p[0]) * 60 + Number(p[1]) + b.dur; })();
    var end = b.date.replace(/-/g, '') + 'T' + fmtTime(endMins).replace(':', '') + '00';
    var lines = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Serein//Booking//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:' + b.ref + '@serein', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
      'DTSTART;TZID=Africa/Cairo:' + dt, 'DTEND;TZID=Africa/Cairo:' + end,
      'SUMMARY:' + b.svcName + ' — Serein', 'LOCATION:14 Shagaret El Dor St., Zamalek, Cairo',
      'DESCRIPTION:Reference ' + b.ref + ' with ' + b.specName,
      'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Serein appointment', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'
    ];
    var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'serein-' + b.ref + '.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  function renderMyBookings() {
    var list = getBookings().filter(function (b) { return b.status !== 'cancelled'; });
    var box = $('#mbList');
    if (!list.length) { box.innerHTML = '<p class="mb-empty">' + t('mb.empty') + '</p>'; return; }
    box.innerHTML = list.sort(function (a, b) { return (a.date + a.time) > (b.date + b.time) ? 1 : -1; }).map(function (b) {
      return '<div class="mb-item">' +
        '<div><div class="mb-svc">' + b.svcName + '</div><div class="mb-ref">' + b.ref + '</div></div>' +
        '<button class="mb-cancel" data-cancel="' + b.ref + '">' + t('mb.cancel') + '</button>' +
        '<div class="mb-when">' + fmtDayLong(b.date) + ' · ' + b.time + ' · ' + b.specName + '</div>' +
      '</div>';
    }).join('');
  }

  function cancelBooking(ref) {
    var list = getBookings().map(function (b) { if (b.ref === ref) b.status = 'cancelled'; return b; });
    saveBookings(list);
    renderMyBookings();
    if (state.date) { renderDays(); renderSlots(); }
  }

  /* ---------------- contact ---------------- */
  function submitContact(e) {
    e.preventDefault();
    var n = $('#ctName'), m = $('#ctMsg'), ok = true;
    var setErr = function (field, msg) {
      var wrap = field.closest('.field'); var err = wrap.querySelector('.err');
      if (msg) { wrap.classList.add('has-err'); err.textContent = msg; ok = false; }
      else { wrap.classList.remove('has-err'); err.textContent = ''; }
    };
    setErr(n, n.value.trim().length < 2 ? t('visit.errName') : '');
    setErr(m, m.value.trim().length < 3 ? t('visit.errMsg') : '');
    if (!ok) return;
    $('#contactOk').hidden = false;
    e.target.reset();
    setTimeout(function () { $('#contactOk').hidden = true; }, 6000);
  }

  /* ---------------- theme & lang ---------------- */
  function setTheme(next) {
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('serein-theme', next); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#0D1512' : '#F7F2E8');
  }
  function toggleTheme() {
    setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  }
  function setLang(next) {
    lang = next;
    try { localStorage.setItem('serein-lang', next); } catch (e) {}
    applyI18n();
    renderAll();
  }

  /* ---------------- wiring ---------------- */
  function renderAll() {
    renderMarquee();
    renderFilters();
    renderTreatments();
    renderPackages();
    renderTeam();
    renderGallery();
    renderTiers();
    renderReviews();
    renderPickServices();
    renderPickSpecialists();
    if (state.step === 3) { renderDays(); renderSlots(); }
    if (state.step === 4) renderSummary();
    renderSide();
  }

  function init() {
    applyI18n();
    renderAll();
    setStep(1);
    $('#year').textContent = new Date().getFullYear();

    // preloader
    var pl = $('#preloader');
    var done = function () {
      pl.classList.add('is-done');
      document.documentElement.classList.add('is-ready');
      setTimeout(function () { pl.remove(); }, 900);
    };
    if (document.readyState === 'complete') setTimeout(done, 500);
    else window.addEventListener('load', function () { setTimeout(done, 450); });
    setTimeout(done, 2600);

    // nav
    var nav = $('#nav');
    var onScroll = function () { nav.classList.toggle('is-stuck', window.scrollY > 24); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

    var burger = $('#burger'), mm = $('#mobileMenu');
    burger.addEventListener('click', function () {
      var open = mm.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
      mm.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    $$('#mobileMenu a').forEach(function (a) {
      a.addEventListener('click', function () {
        mm.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // theme/lang
    $('#themeToggle').addEventListener('click', toggleTheme);
    $('#langToggle').addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar'); });

    // hero parallax
    var media = $('.hero-frame img');
    var hero = $('.hero');
    if (media && window.matchMedia('(pointer:fine)').matches) {
      hero.addEventListener('mousemove', function (e) {
        var r = hero.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        media.style.transform = 'scale(1.06) translate3d(' + (x * -12) + 'px,' + (y * -12) + 'px,0)';
      });
      hero.addEventListener('mouseleave', function () { media.style.transform = 'scale(1.06)'; });
    }

    // delegated clicks
    document.addEventListener('click', function (e) {
      var el;
      if ((el = e.target.closest('[data-cat]'))) { state.cat = el.getAttribute('data-cat'); renderFilters(); renderTreatments(); return; }
      if ((el = e.target.closest('[data-open]'))) { openDrawer(el.getAttribute('data-open')); return; }
      if ((el = e.target.closest('[data-close-drawer]'))) { closeDrawer(); return; }
      if ((el = e.target.closest('[data-book]'))) { closeDrawer(); selectService('treatment', el.getAttribute('data-book')); return; }
      if ((el = e.target.closest('[data-pkg]'))) { selectService('package', el.getAttribute('data-pkg')); return; }
      if ((el = e.target.closest('[data-spec]'))) {
        state.service = state.service || { kind: 'treatment', id: 'signature-facial' };
        selectService(state.service.kind, state.service.id);
        state.spec = el.getAttribute('data-spec');
        renderPickSpecialists(); setStep(2); return;
      }
      if ((el = e.target.closest('[data-tier]'))) { selectService('package', 'quiet-hour'); return; }
      if ((el = e.target.closest('[data-svc]'))) {
        var v = el.getAttribute('data-svc').split(':');
        selectService(v[0], v[1]); return;
      }
      if ((el = e.target.closest('[data-specpick]'))) {
        state.spec = el.getAttribute('data-specpick'); state.time = null; state.assigned = null;
        renderPickSpecialists(); goToStep3(); return;
      }
      if ((el = e.target.closest('[data-day]'))) {
        var ds = el.getAttribute('data-day');
        var meta = svcMeta(state.service);
        var has = slotsFor(ds, meta, state.spec).some(function (s) { return s.free; });
        if (!has) return;
        state.date = ds; state.time = null; state.assigned = null;
        renderDays(); renderSlots(); renderSide(); return;
      }
      if ((el = e.target.closest('[data-slot]'))) {
        var tm = el.getAttribute('data-slot');
        var meta2 = svcMeta(state.service);
        var sl = slotsFor(state.date, meta2, state.spec).filter(function (s) { return s.time === tm; })[0];
        state.time = tm;
        state.assigned = state.spec === 'any' ? (sl ? sl.specs[0] : null) : state.spec;
        renderSlots(); renderSummary(); renderSide(); setStep(4); return;
      }
      if ((el = e.target.closest('[data-lb]'))) { openLightbox(Number(el.getAttribute('data-lb'))); return; }
      if ((el = e.target.closest('[data-cancel]'))) { cancelBooking(el.getAttribute('data-cancel')); return; }
      if ((el = e.target.closest('[data-close-modal]'))) { closeMyBookings(); return; }
    });

    // booking nav
    $('#backToSlots').addEventListener('click', function () { goToStep3(); });
    $('#bookForm').addEventListener('submit', confirmBooking);
    $('#addIcs').addEventListener('click', downloadIcs);
    $('#bookAgain').addEventListener('click', function () {
      state.service = null; state.time = null; state.date = null; state.assigned = null; state.spec = 'any';
      renderPickServices(); renderPickSpecialists(); renderSide(); setStep(1);
    });
    $('#myBookingsBtn').addEventListener('click', openMyBookings);

    // lightbox
    $('#lbClose').addEventListener('click', closeLightbox);
    $('#lbPrev').addEventListener('click', function () { stepLightbox(-1); });
    $('#lbNext').addEventListener('click', function () { stepLightbox(1); });
    $('#lightbox').addEventListener('click', function (e) { if (e.target === this) closeLightbox(); });

    // contact
    $('#contactForm').addEventListener('submit', submitContact);

    // esc
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeDrawer(); closeLightbox(); closeMyBookings(); }
      if ($('#lightbox').classList.contains('is-open')) {
        if (e.key === 'ArrowRight') stepLightbox(1);
        if (e.key === 'ArrowLeft') stepLightbox(-1);
      }
    });

    // smooth anchor offset
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href').slice(1);
        var target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 76, behavior: 'smooth' });
        history.replaceState(null, '', '#' + id);
      });
    });
  }

  function openMyBookings() {
    renderMyBookings();
    var m = $('#myBookingsModal');
    m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeMyBookings() {
    var m = $('#myBookingsModal');
    if (!m.classList.contains('is-open')) return;
    m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

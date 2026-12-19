/* modu-kr v11 공통 스크립트: AskBar 검색 · 허브 필터 · WidgetFrame 지연 로드 */
(function () {
  'use strict';
  function langOf() {
    var l = (document.documentElement.lang || 'ko').toLowerCase();
    if (l.indexOf('zh') === 0) return 'zh';
    l = l.split('-')[0];
    return ['ko', 'en', 'ja', 'zh', 'th'].indexOf(l) >= 0 ? l : 'ko';
  }

  /* ---------- AskBar ---------- */
  var idxCache = {};
  function loadIndex(url, cb) {
    if (idxCache[url]) { cb(idxCache[url]); return; }
    fetch(url).then(function (r) { return r.json(); }).then(function (data) { idxCache[url] = data; cb(data); })
      .catch(function () { cb([]); });
  }
  function norm(s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function setupAsk(root) {
    var input = root.querySelector('[data-ask-input]');
    var results = root.querySelector('[data-ask-results]');
    var btn = root.querySelector('.v11-ask-btn');
    if (!input || !results) return;
    var lang = langOf();
    var items = [], active = -1, shown = [];
    var indexUrl = root.getAttribute('data-index') || 'search-index.json';
    loadIndex(indexUrl, function (data) { items = data || []; });
    var typeLabel = { city: root.getAttribute('data-ty-city') || 'City', guide: root.getAttribute('data-ty-guide') || 'Guide', tool: root.getAttribute('data-ty-tool') || 'Tool' };
    var noneText = root.getAttribute('data-none') || 'No results';
    function render(list, q) {
      shown = list; active = -1;
      if (!list.length) {
        results.innerHTML = '<div class="v11-ask-none"></div>';
        results.firstChild.textContent = noneText;
      } else {
        results.innerHTML = '';
        list.forEach(function (it) {
          var a = document.createElement('a');
          a.className = 'v11-ask-item'; a.href = it.rel || it.url;
          var ty = document.createElement('span'); ty.className = 'ty'; ty.textContent = typeLabel[it.type] || it.type;
          var box = document.createElement('span');
          var b = document.createElement('b'); b.textContent = it.title;
          var d = document.createElement('span'); d.textContent = it.desc || '';
          box.appendChild(b); box.appendChild(d);
          a.appendChild(ty); a.appendChild(box);
          results.appendChild(a);
        });
      }
      results.classList.add('is-open');
    }
    function search(q) {
      q = norm(q);
      if (!q) { results.classList.remove('is-open'); results.innerHTML = ''; return; }
      var words = q.split(' ').filter(Boolean);
      var scored = [];
      items.forEach(function (it) {
        if (it.lang && it.lang !== lang) return;
        var hay = norm([it.title, it.desc, (it.keys || []).join(' '), it.titleKo || ''].join(' '));
        var score = 0, ok = true;
        for (var i = 0; i < words.length; i++) {
          var w = words[i];
          if (hay.indexOf(w) < 0) { ok = false; break; }
          if (norm(it.title).indexOf(w) === 0) score += 5; else if (norm(it.title).indexOf(w) >= 0) score += 3; else score += 1;
        }
        if (ok) scored.push({ it: it, s: score });
      });
      scored.sort(function (a, b) { return b.s - a.s; });
      render(scored.slice(0, 7).map(function (x) { return x.it; }), q);
    }
    function move(d) {
      var els = results.querySelectorAll('.v11-ask-item');
      if (!els.length) return;
      active = (active + d + els.length) % els.length;
      for (var i = 0; i < els.length; i++) els[i].classList.toggle('is-active', i === active);
      els[active].scrollIntoView({ block: 'nearest' });
    }
    var t = null;
    input.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { search(input.value); }, 90); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') {
        var els = results.querySelectorAll('.v11-ask-item');
        if (active >= 0 && els[active]) { e.preventDefault(); location.href = els[active].getAttribute('href'); }
        else if (els.length) { e.preventDefault(); location.href = els[0].getAttribute('href'); }
      } else if (e.key === 'Escape') { results.classList.remove('is-open'); }
    });
    if (btn) btn.addEventListener('click', function () { search(input.value); });
    document.addEventListener('click', function (e) { if (!root.contains(e.target)) results.classList.remove('is-open'); });
  }
  document.querySelectorAll('[data-askbar]').forEach(setupAsk);

  /* ---------- 허브 필터 ---------- */
  document.querySelectorAll('[data-hub-filter]').forEach(function (bar) {
    var sel = bar.getAttribute('data-target') || '[data-hub-grid]';
    var boxes = [].slice.call(document.querySelectorAll(sel));
    var cards = [];
    boxes.forEach(function (g) {
      if (g.hasAttribute('data-cat')) cards.push(g);
      else cards.push.apply(cards, [].slice.call(g.querySelectorAll('[data-cat]')));
    });
    var hideSel = bar.getAttribute('data-hide-on-filter');
    var hiders = hideSel ? [].slice.call(document.querySelectorAll(hideSel)) : [];
    var countEl = document.querySelector(bar.getAttribute('data-count') || '[data-hub-count]');
    var tpl = (countEl && countEl.getAttribute('data-tpl')) || '{n}';
    if (!cards.length) return;
    function apply(cat) {
      var n = 0;
      cards.forEach(function (c) {
        var show = (cat === 'all' || c.getAttribute('data-cat') === cat);
        if ('hidden' in c) c.hidden = !show; else c.style.display = show ? '' : 'none';
        if (show) n++;
      });
      hiders.forEach(function (h) { h.style.display = cat === 'all' ? '' : 'none'; });
      if (countEl) countEl.textContent = tpl.replace('{n}', n);
      bar.querySelectorAll('button[data-cat]').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-cat') === cat ? 'true' : 'false');
      });
    }
    bar.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-cat]') : null;
      if (!b) return; apply(b.getAttribute('data-cat'));
    });
    apply('all');
  });

  /* ---------- WidgetFrame 지연 로드 ---------- */
  var wfLoaded = false;
  function injectScript(container, src, onload) {
    var s = document.createElement('script');
    s.async = true; s.charset = 'utf-8'; s.src = src;
    if (onload) s.onload = onload;
    container.appendChild(s);
  }
  function klookToursSrc(slot) {
    return 'https://tpwdg.com/content?currency=' + (slot.getAttribute('data-currency') || 'KRW')
      + '&trs=619165&shmarker=824226&locale=' + (slot.getAttribute('data-locale') || 'ko')
      + '&city_id=' + (slot.getAttribute('data-city') || '')
      + '&category=4&amount=3&powered_by=true&campaign_id=137&promo_id=4497';
  }
  function loadTours(slot) {
    if (!slot) return;
    var body = slot.closest('.wf-body'); if (!body) return;
    body.classList.remove('is-loaded', 'is-failed');
    var inner = slot.querySelector('[data-wf-inner]') || slot;
    inner.innerHTML = '';
    var timer = null, tries = 0;
    injectScript(inner, klookToursSrc(slot));
    if (timer) clearInterval(timer);
    timer = setInterval(function () {
      tries++;
      var ifr = inner.querySelector('iframe');
      if (ifr) { clearInterval(timer); body.classList.add('is-loaded'); }
      else if (tries > 48) { clearInterval(timer); body.classList.add('is-failed'); }
    }, 250);
  }
  function loadTrip(slot) {
    var body = slot.closest('.wf-body'); if (!body) return;
    var src = slot.getAttribute('data-src');
    if (!src) return;
    var f = document.createElement('iframe');
    f.title = slot.getAttribute('data-title') || 'Trip.com hotel search';
    f.src = src; f.style.width = '100%'; f.style.height = slot.getAttribute('data-height') || '360px';
    f.style.border = '0'; f.loading = 'lazy';
    f.onload = function () { body.classList.add('is-loaded'); setTimeout(function(){ body.classList.add('is-loaded'); }, 50); };
    slot.innerHTML = ''; slot.appendChild(f);
    // iframe이 이미 캐시되어 로드 이벤트를 놓쳤을 때를 대비한 안전 표시
    setTimeout(function () { body.classList.add('is-loaded'); }, 2500);
  }
  function loadTp(slot) {
    var body = slot.closest('.wf-body'); if (!body) return;
    var src = slot.getAttribute('data-src'); if (!src) return;
    slot.innerHTML = '';
    injectScript(slot, src, function () { body.classList.add('is-loaded'); });
    setTimeout(function () {
      if (slot.querySelector('iframe') || slot.children.length > 1) body.classList.add('is-loaded');
    }, 3000);
  }
  function wfLoadSlot(slot) {
    if (!slot || slot.getAttribute('data-loaded') === '1') return;
    var kind = slot.getAttribute('data-wf-kind');
    if (kind === 'klook-tours' && !slot.getAttribute('data-city')) return;
    slot.setAttribute('data-loaded', '1');
    if (kind === 'klook-tours') loadTours(slot);
    else if (kind === 'trip-iframe') loadTrip(slot);
    else if (kind === 'tp-widget') loadTp(slot);
  }
  var slots = [].slice.call(document.querySelectorAll('[data-wf-slot]'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { io.unobserve(en.target); wfLoadSlot(en.target); } });
    }, { rootMargin: '300px 0px' });
    slots.forEach(function (s) { io.observe(s); });
  } else {
    slots.forEach(wfLoadSlot);
  }
  window.v11 = {
    loadTours: function (cityId) {
      var slot = document.querySelector('[data-wf-kind="klook-tours"]');
      if (!slot) return;
      slot.setAttribute('data-city', cityId);
      slot.setAttribute('data-loaded', '1');
      var body = slot.closest('.wf-body'); if (body) { body.classList.add('is-loaded'); body.classList.remove('is-failed'); }
      loadTours(slot);
    },
    reloadSlot: function (sel) { wfLoadSlot(document.querySelector(sel)); }
  };

  /* ---------- 공유 버튼 ---------- */
  document.querySelectorAll('[data-share]').forEach(function (b) {
    b.addEventListener('click', function () {
      var data = { title: document.title, url: location.href };
      if (navigator.share) { navigator.share(data).catch(function () {}); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () {
        var t = b.textContent; b.textContent = b.getAttribute('data-copied') || 'Copied';
        setTimeout(function () { b.textContent = t; }, 1600);
      }).catch(function () {});
    });
  });
})();

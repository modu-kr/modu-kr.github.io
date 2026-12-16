/* ============================================================================
   모두의 여행·나들이 — 도시별 가이드 페이지 스크립트
   1) 경비 계산기 (인원·박수 기준, 2인 1실)
   2) 티켓 체크리스트 저장(localStorage) + 진행률
   외부 라이브러리 없음. 계산 값은 브라우저 안에서만 쓰이고 전송되지 않습니다.
   ========================================================================== */
(function () {
  'use strict';

  var won = function (n) {
    return Math.round(n).toLocaleString('ko-KR') + '원';
  };

  /* -------------------------------------------------- 경비 계산기 */
  function initCalc() {
    var root = document.getElementById('budgetCalc');
    if (!root) return;
    var f = {
      people: document.getElementById('calcPeople'),
      nights: document.getElementById('calcNights'),
      transport: document.getElementById('calcTransport'),
      lodging: document.getElementById('calcLodging'),
      food: document.getElementById('calcFood'),
      activity: document.getElementById('calcActivity')
    };
    var out = {
      total: document.getElementById('calcTotal'),
      per: document.getElementById('calcPer'),
      cond: document.getElementById('calcCond'),
      bars: document.getElementById('calcBars')
    };
    var presetBtn = document.getElementById('calcPreset');
    var resetBtn = document.getElementById('calcReset');
    var preset = {};
    try { preset = JSON.parse(root.getAttribute('data-preset') || '{}'); } catch (e) { preset = {}; }

    function num(el, min, max) {
      var v = parseInt(String(el.value || '').replace(/[^0-9]/g, ''), 10);
      if (isNaN(v)) v = min;
      if (v < min) v = min;
      if (max && v > max) v = max;
      return v;
    }

    function render() {
      var people = num(f.people, 1, 12);
      var nights = num(f.nights, 0, 14);
      var days = nights + 1;
      var rooms = Math.ceil(people / 2);
      var transport = num(f.transport, 0, 5000000) * people;
      var lodging = num(f.lodging, 0, 5000000) * nights * rooms;
      var food = num(f.food, 0, 1000000) * days * people;
      var activity = num(f.activity, 0, 5000000) * people;
      var total = transport + lodging + food + activity;
      var per = people ? total / people : 0;

      out.total.textContent = won(total);
      out.per.textContent = '1인 약 ' + won(per);
      out.cond.textContent = people + '명 · ' + nights + '박 ' + days + '일 · 객실 ' + rooms + '실(2인 1실 기준)';

      var rows = [
        ['항공·교통', transport],
        ['숙박', lodging],
        ['식비', food],
        ['액티비티', activity]
      ];
      out.bars.innerHTML = rows.map(function (r) {
        var pct = total > 0 ? Math.round(r[1] / total * 100) : 0;
        return '<li><div class="bar-top"><span>' + r[0] + '</span><span>' + won(r[1]) + ' · ' + pct + '%</span></div>' +
          '<div class="bar"><span style="width:' + pct + '%"></span></div></li>';
      }).join('');
    }

    Object.keys(f).forEach(function (k) {
      f[k].addEventListener('input', render);
      f[k].addEventListener('change', render);
    });

    if (presetBtn) {
      presetBtn.addEventListener('click', function () {
        if (preset.people) f.people.value = preset.people;
        if (typeof preset.nights === 'number') f.nights.value = preset.nights;
        if (preset.transport) f.transport.value = preset.transport;
        if (preset.lodging) f.lodging.value = preset.lodging;
        if (preset.food) f.food.value = preset.food;
        if (preset.activity) f.activity.value = preset.activity;
        render();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        f.people.value = 2;
        f.nights.value = root.getAttribute('data-nights') || 1;
        f.transport.value = 0;
        f.lodging.value = 0;
        f.food.value = 0;
        f.activity.value = 0;
        render();
      });
    }
    render();
  }

  /* -------------------------------------------------- 패스·렌터카 본전 계산기 */
  function moneyText(cur, value, lang) {
    var n = Math.round(value).toLocaleString('en-US');
    var sym = { KRW: '₩', JPY: '¥', VND: '₫', THB: '฿' }[cur] || '';
    if (cur === 'KRW' && lang === 'ko') return n + '원';
    return sym + n;
  }

  function initPassCalc() {
    var root = document.getElementById('passCalc');
    if (!root) return;
    var input = document.getElementById('passRides');
    var verdictEl = document.getElementById('passVerdict');
    var detailEl = document.getElementById('passDetail');
    var compareEl = document.getElementById('passCompare');
    if (!input || !verdictEl) return;

    var price = parseFloat(root.getAttribute('data-price')) || 0;
    var single = parseFloat(root.getAttribute('data-single')) || 0;
    var breakEven = parseInt(root.getAttribute('data-break'), 10) || Math.max(1, Math.ceil(price / single));
    var cur = root.getAttribute('data-cur') || 'KRW';
    var scur = root.getAttribute('data-scur') || cur;
    var lang = root.getAttribute('data-lang') || 'ko';
    var lYes = root.getAttribute('data-l-yes') || 'pass wins';
    var lNo = root.getAttribute('data-l-no') || 'single tickets win';
    var lResult = root.getAttribute('data-l-result') || '{n} → {verdict}';
    var lBreak = root.getAttribute('data-l-break') || 'break-even {n}';

    function fill(tpl, map) {
      return tpl.replace(/\{(\w+)\}/g, function (m, k) { return map[k] !== undefined ? map[k] : m; });
    }

    function render() {
      var n = parseInt(String(input.value || '0').replace(/[^0-9]/g, ''), 10);
      if (isNaN(n)) n = 0;
      if (n > 30) n = 30;
      var ok = n >= breakEven;
      var verdict = ok ? lYes : lNo;
      var singleTotal = moneyText(scur, n * single, lang);
      verdictEl.textContent = fill(lResult, { n: n, verdict: verdict });
      verdictEl.className = 'calc-total ' + (ok ? 'is-yes' : 'is-no');
      detailEl.textContent = fill(lBreak, {
        n: breakEven,
        price: moneyText(cur, price, lang),
        single_total: singleTotal
      });
      compareEl.textContent = moneyText(cur, price, lang) + ' vs ' + singleTotal;
    }

    input.addEventListener('input', render);
    input.addEventListener('change', render);
    render();
  }

  /* -------------------------------------------------- 티켓 체크리스트 */
  function initChecklist() {
    var list = document.getElementById('ticketChecklist');
    if (!list) return;
    var slug = list.getAttribute('data-slug') || 'city';
    var storeKey = 'modu-city-' + slug + '-checks';
    var progress = document.getElementById('checkProgress');
    var tpl = null;
    if (progress) tpl = progress.getAttribute('data-tpl');
    var boxes = Array.prototype.slice.call(list.querySelectorAll('input[type="checkbox"]'));
    var saved = {};
    try { saved = JSON.parse(window.localStorage.getItem(storeKey) || '{}'); } catch (e) { saved = {}; }

    function update() {
      var done = boxes.filter(function (b) { return b.checked; }).length;
      if (progress) {
        progress.textContent = tpl
          ? tpl.replace('{done}', done).replace('{total}', boxes.length)
          : done + '/' + boxes.length + ' 준비 완료';
      }
      var state = {};
      boxes.forEach(function (b) { if (b.checked) state[b.getAttribute('data-key')] = 1; });
      try { window.localStorage.setItem(storeKey, JSON.stringify(state)); } catch (e) {}
    }

    boxes.forEach(function (b) {
      if (saved[b.getAttribute('data-key')]) b.checked = true;
      b.addEventListener('change', update);
    });
    update();
  }

  /* -------------------------------------------------- 준비물 6종 체크리스트 */
  function initPrep() {
    var list = document.getElementById('prepChecklist');
    if (!list) return;
    var slug = list.getAttribute('data-slug') || 'city';
    var storeKey = 'modu-city-' + slug + '-prep';
    var progress = document.getElementById('prepProgress');
    var tpl = progress ? progress.getAttribute('data-tpl') : null;
    var boxes = Array.prototype.slice.call(list.querySelectorAll('input[type="checkbox"]'));
    var saved = {};
    try { saved = JSON.parse(window.localStorage.getItem(storeKey) || '{}'); } catch (e) { saved = {}; }

    function update() {
      var done = boxes.filter(function (b) { return b.checked; }).length;
      if (progress) {
        progress.textContent = tpl
          ? tpl.replace('{done}', done).replace('{total}', boxes.length)
          : done + '/' + boxes.length;
      }
      var state = {};
      boxes.forEach(function (b) { if (b.checked) state[b.getAttribute('data-key')] = 1; });
      try { window.localStorage.setItem(storeKey, JSON.stringify(state)); } catch (e) {}
    }

    boxes.forEach(function (b) {
      if (saved[b.getAttribute('data-key')]) b.checked = true;
      b.addEventListener('change', update);
    });
    update();
  }

  function init() {
    initCalc();
    initPassCalc();
    initChecklist();
    initPrep();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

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

  /* -------------------------------------------------- 티켓 체크리스트 */
  function initChecklist() {
    var list = document.getElementById('ticketChecklist');
    if (!list) return;
    var slug = list.getAttribute('data-slug') || 'city';
    var storeKey = 'modu-city-' + slug + '-checks';
    var progress = document.getElementById('checkProgress');
    var boxes = Array.prototype.slice.call(list.querySelectorAll('input[type="checkbox"]'));
    var saved = {};
    try { saved = JSON.parse(window.localStorage.getItem(storeKey) || '{}'); } catch (e) { saved = {}; }

    function update() {
      var done = boxes.filter(function (b) { return b.checked; }).length;
      if (progress) progress.textContent = done + '/' + boxes.length + ' 준비 완료';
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
    initChecklist();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

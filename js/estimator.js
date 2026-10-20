// Instant borrowing estimate — live as you type. Illustrative only (demo).
document.addEventListener('DOMContentLoaded', function () {
  var income = document.getElementById('calc-income');
  var income2 = document.getElementById('calc-income2');
  var deposit = document.getElementById('calc-deposit');
  var out = document.getElementById('calc-out');
  var budget = document.getElementById('calc-budget');
  if (!income || !out) return;

  function num(el) {
    if (!el) return 0;
    var v = parseFloat(String(el.value).replace(/[^0-9.]/g, ''));
    return isNaN(v) ? 0 : v;
  }
  function fmt(n) {
    return '£' + Math.round(n).toLocaleString('en-GB');
  }
  // v2: the figure glides to its new value (about 0.4s, then stops; no loop).
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var shown = null, raf = 0, box = out.parentNode;
  function paint(l, h) { out.textContent = fmt(l) + ' – ' + fmt(h); }
  function show(low, high) {
    if (!shown || reduce || !window.requestAnimationFrame) { shown = { l: low, h: high }; paint(low, high); return; }
    var from = { l: shown.l, h: shown.h }, t0 = null;
    cancelAnimationFrame(raf);
    box.classList.add('is-updating');
    raf = requestAnimationFrame(function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / 400), e = 1 - Math.pow(1 - p, 3);
      shown = { l: from.l + (low - from.l) * e, h: from.h + (high - from.h) * e };
      paint(Math.round(shown.l / 500) * 500, Math.round(shown.h / 500) * 500);
      if (p < 1) raf = requestAnimationFrame(step);
      else { shown = { l: low, h: high }; paint(low, high); box.classList.remove('is-updating'); }
    });
  }
  function update() {
    var total = num(income) + num(income2);
    var dep = num(deposit);
    if (total <= 0) {
      cancelAnimationFrame(raf); shown = { l: 0, h: 0 }; paint(0, 0);
      if (budget) budget.textContent = 'Enter your income to see an instant estimate.';
      return;
    }
    var low = total * 4;
    var high = total * 4.75;
    show(low, high);
    if (budget) {
      budget.textContent = 'With your ' + fmt(dep) + ' deposit, that could mean a home budget of around ' + fmt(high + dep) + '.';
    }
  }
  [income, income2, deposit].forEach(function (el) {
    if (el) el.addEventListener('input', update);
  });
  update();
});

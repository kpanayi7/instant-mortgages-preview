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
  function update() {
    var total = num(income) + num(income2);
    var dep = num(deposit);
    if (total <= 0) {
      out.textContent = '£0 – £0';
      if (budget) budget.textContent = 'Enter your income to see an instant estimate.';
      return;
    }
    var low = total * 4;
    var high = total * 4.75;
    out.textContent = fmt(low) + ' – ' + fmt(high);
    if (budget) {
      budget.textContent = 'With your ' + fmt(dep) + ' deposit, that could mean a home budget of around ' + fmt(high + dep) + '.';
    }
  }
  [income, income2, deposit].forEach(function (el) {
    if (el) el.addEventListener('input', update);
  });
  update();
});

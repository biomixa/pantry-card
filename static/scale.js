// Servings scaler: multiplies every [data-qty] by chosen / original servings.
(function () {
  var box = document.querySelector('[data-servings]');
  if (!box) return;
  var base = Number(box.dataset.servings), now = base;
  var out = box.querySelector('output');
  var items = document.querySelectorAll('[data-qty]');
  var frac = [[0.25, '¼'], [1 / 3, '⅓'], [0.5, '½'], [2 / 3, '⅔'], [0.75, '¾']];

  function pretty(n, unit) {
    // Metric amounts are easier to weigh as plain numbers.
    if (/^(g|kg|ml|l|mg)$/i.test(unit)) return String(n >= 20 ? Math.round(n) : Math.round(n * 10) / 10);
    var whole = Math.floor(n + 0.04), rest = n - whole;
    if (rest < 0.04) return String(whole);
    for (var i = 0; i < frac.length; i++) {
      if (Math.abs(rest - frac[i][0]) < 0.04) return (whole ? whole + ' ' : '') + frac[i][1];
    }
    return String(Math.round(n * 100) / 100);
  }
  function draw() {
    out.textContent = now + (now === 1 ? ' serving' : ' servings');
    items.forEach(function (el) {
      var unit = el.dataset.unit || '';
      el.textContent = pretty(Number(el.dataset.qty) * now / base, unit) + (unit ? ' ' + unit : '');
    });
  }
  box.querySelectorAll('button').forEach(function (b) {
    b.hidden = false;
    b.addEventListener('click', function () {
      now = Math.min(99, Math.max(1, now + Number(b.dataset.step)));
      draw();
    });
  });
  draw();
})();

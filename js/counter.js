/* Relationship stopwatch.
   Always derived from (now − start date), so it is correct on any device,
   after any reload, and never depends on when the page was opened. */
(function () {
  "use strict";

  /* Add calendar months, clamping to the last day of shorter months. */
  function addMonths(date, n) {
    var d = new Date(date.getTime());
    var day = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + n);
    var daysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, daysInMonth));
    return d;
  }

  /* Calendar-accurate difference: whole years and months first,
     then the leftover as days / hours / minutes / seconds. */
  function elapsed(start, now) {
    if (now <= start) return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
    var months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    if (addMonths(start, months) > now) months--;
    var rest = Math.floor((now - addMonths(start, months)) / 1000);
    return {
      years: Math.floor(months / 12),
      months: months % 12,
      days: Math.floor(rest / 86400),
      hours: Math.floor((rest % 86400) / 3600),
      minutes: Math.floor((rest % 3600) / 60),
      seconds: rest % 60,
    };
  }

  function start(root, startDate) {
    var cells = {};
    root.querySelectorAll("[data-unit]").forEach(function (el) { cells[el.dataset.unit] = el; });
    var padded = { hours: 1, minutes: 1, seconds: 1 };

    function tick() {
      var e = elapsed(startDate, new Date());
      Object.keys(cells).forEach(function (k) {
        var text = padded[k] ? String(e[k]).padStart(2, "0") : String(e[k]);
        if (cells[k].textContent !== text) cells[k].textContent = text;
      });
      /* Re-align to the next whole second so the display never drifts. */
      setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    }
    tick();
  }

  window.Stopwatch = { start: start, elapsed: elapsed };
})();

/* The 25 letters: envelope grid, release dates, and the reader. */
(function () {
  "use strict";

  var READ_KEY = "letters-read";
  var pad = function (n) { return String(n).padStart(2, "0"); };

  function parseDay(s) {                       // "YYYY-MM-DD" → local midnight
    var p = String(s).split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function shortDate(d) {
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
  }
  function paragraphs(text) {
    return String(text || "").trim().split(/\n\s*\n/).map(function (t) {
      var p = document.createElement("p");
      p.textContent = t.trim();
      return p;
    });
  }
  function loadRead() {
    try { return JSON.parse(localStorage.getItem(READ_KEY)) || []; } catch (e) { return []; }
  }
  function saveRead(list) {
    try { localStorage.setItem(READ_KEY, JSON.stringify(list)); } catch (e) { /* private mode */ }
  }

  function init(site, letters) {
    var grid = document.getElementById("env-grid");
    var modal = document.getElementById("lm");
    if (!grid || !modal || !letters.length) return;

    var cfg = site.letters || {};
    var bypass = /[?&]unlock=all\b/.test(location.search);
    var firstDay = cfg.firstLetterDate ? parseDay(cfg.firstLetterDate) : null;
    var daily = cfg.reveal === "daily" && !bypass;
    var read = loadRead();
    var current = -1;
    var opener = null;

    /* When does letter i (0-based) open? null = always open. */
    function unlockDate(i) {
      if (!daily) return null;
      if (letters[i].unlockOn) return parseDay(letters[i].unlockOn);
      if (!firstDay) return null;
      var d = new Date(firstDay.getTime());
      d.setDate(d.getDate() + i);
      return d;
    }
    function isLocked(i) {
      var d = unlockDate(i);
      return !!d && new Date() < d;
    }

    /* ---------- envelope grid ---------- */
    var tilts = [-2.5, 1.5, -1, 2.5, -1.5, 1, 3, -2, 0.5, -3];
    var cards = letters.map(function (letter, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "env" + (i % 7 === 3 ? " env--pink" : "") + (i % 9 === 5 ? " env--dark" : "");
      b.style.setProperty("--r", tilts[(i * 3) % tilts.length] + "deg");
      b.setAttribute("data-reveal", "");
      b.style.transitionDelay = (i % 5) * 50 + "ms";
      b.innerHTML =
        '<span class="env__seal"></span>' +
        '<span class="env__no">' + pad(i + 1) + "</span>" +
        '<span class="env__meta mono"></span>';
      b.addEventListener("click", function () {
        if (isLocked(i)) {
          b.classList.remove("is-shaking");
          void b.offsetWidth;
          b.classList.add("is-shaking");
          return;
        }
        open(i, b, true);
      });
      grid.appendChild(b);
      return b;
    });

    function paint() {
      var unlocked = 0;
      cards.forEach(function (b, i) {
        var locked = isLocked(i);
        var seen = read.indexOf(i) !== -1;
        if (!locked) unlocked++;
        b.classList.toggle("is-locked", locked);
        b.classList.toggle("is-read", seen && !locked);
        b.setAttribute("aria-disabled", locked ? "true" : "false");
        var meta = b.querySelector(".env__meta");
        meta.textContent = locked ? "opens " + shortDate(unlockDate(i)) : seen ? "read" : "";
        b.setAttribute("aria-label",
          "Letter " + (i + 1) + (locked ? ", opens " + shortDate(unlockDate(i)) : seen ? ", read" : ", unopened"));
      });
      var status = document.getElementById("letters-status");
      if (status) {
        status.textContent = daily
          ? "[ " + unlocked + " of " + letters.length + " unsealed · a new one every morning ]"
          : "[ " + read.length + " of " + letters.length + " read ]";
      }
    }

    /* ---------- reader ---------- */
    var sheet = document.getElementById("lm-sheet");
    var prevBtn = document.getElementById("lm-prev");
    var nextBtn = document.getElementById("lm-next");

    function neighbour(from, step) {
      for (var i = from + step; i >= 0 && i < letters.length; i += step) if (!isLocked(i)) return i;
      return -1;
    }

    function fill(i) {
      var letter = letters[i];
      current = i;
      document.getElementById("lm-env-no").textContent = pad(i + 1);
      document.getElementById("lm-count").textContent = "Letter No. " + pad(i + 1) + " / " + letters.length;
      document.getElementById("lm-title").textContent = letter.title || "";
      var text = document.getElementById("lm-text");
      text.replaceChildren.apply(text, paragraphs(letter.body));
      document.getElementById("lm-sign").textContent = letter.signoff || cfg.signoff || "";
      prevBtn.disabled = neighbour(i, -1) === -1;
      nextBtn.disabled = neighbour(i, 1) === -1;
      sheet.scrollTop = 0;
      if (read.indexOf(i) === -1) { read.push(i); saveRead(read); paint(); }
    }

    function open(i, from, withEnvelope) {
      if (from) opener = from;
      fill(i);
      modal.hidden = false;
      modal.classList.remove("is-open", "is-quick", "is-closing");
      void modal.offsetWidth;                       // restart the animation
      modal.classList.toggle("is-quick", !withEnvelope);
      modal.classList.add("is-open");
      document.documentElement.classList.add("is-reading");
      sheet.focus({ preventScroll: true });
    }

    function close() {
      if (modal.hidden) return;
      modal.classList.add("is-closing");
      setTimeout(function () {
        modal.hidden = true;
        modal.classList.remove("is-open", "is-quick", "is-closing");
        document.documentElement.classList.remove("is-reading");
        if (opener) opener.focus({ preventScroll: true });
      }, 260);
    }

    modal.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) close();
    });
    prevBtn.addEventListener("click", function () { var n = neighbour(current, -1); if (n > -1) open(n, null, false); });
    nextBtn.addEventListener("click", function () { var n = neighbour(current, 1); if (n > -1) open(n, null, false); });

    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft" && !prevBtn.disabled) prevBtn.click();
      if (e.key === "ArrowRight" && !nextBtn.disabled) nextBtn.click();
      if (e.key === "Tab") {                        // keep focus inside the letter
        var f = Array.prototype.filter.call(sheet.querySelectorAll("button"), function (b) { return !b.disabled; });
        if (!f.length) return;
        if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === sheet)) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });

    paint();
  }

  window.Letters = { init: init, paragraphs: paragraphs, parseDay: parseDay };
})();

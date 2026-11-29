/* Fills the page from the files in /content and wires up the small
   interactions. Nothing in here is personal — edit /content instead. */
(function () {
  "use strict";

  var PHOTO_DIR = "assets/photos/";

  var S = window.SITE || {};
  var L = window.LETTERS || [];
  S.memories = window.MEMORIES || [];
  S.song = window.SONG || S.song || {};
  S.about = window.ABOUT || S.about || {};
  S.letters = window.LETTER_SETTINGS || {};
  S.letterForYou = window.LETTER_FOR_YOU || {};

  var $ = function (sel) { return document.querySelector(sel); };
  var $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
  var pad = function (n) { return String(n).padStart(2, "0"); };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function lookup(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, S);
  }
  /* "___" becomes the long underline gap, "\n" a line break. */
  function setText(node, value) {
    node.textContent = "";
    String(value).split("\n").forEach(function (line, i) {
      if (i) node.appendChild(document.createElement("br"));
      line.split("___").forEach(function (part, j) {
        if (j) node.appendChild(el("span", "blank"));
        node.appendChild(document.createTextNode(part));
      });
    });
  }
  /* A bare filename lives in assets/photos/; a full path is used as-is. */
  function photo(img, file, alt, focus) {
    if (!file) { img.hidden = true; return; }
    img.src = /[\/:]/.test(file) ? file : PHOTO_DIR + file;
    img.alt = alt || "";
    if (focus) img.style.objectPosition = focus;
  }

  /* A video in a memory: silent, still until hovered (or tapped on a phone). */
  var VIDEO = /\.(mp4|webm|mov|m4v)$/i;
  var src = function (file) { return /[\/:]/.test(file) ? file : PHOTO_DIR + file; };
  function clip(fig, file, poster, alt, focus) {
    var v = el("video");
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    v.preload = poster ? "none" : "metadata";
    v.src = src(file) + (poster ? "" : "#t=0.1");
    if (poster) v.poster = src(poster);
    if (alt) v.setAttribute("aria-label", alt);
    if (focus) v.style.objectPosition = focus;
    var play = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); fig.classList.add("is-playing"); };
    var stop = function () { v.pause(); fig.classList.remove("is-playing"); };
    var mouse = function (e) { return e.pointerType === "mouse"; };
    fig.addEventListener("pointerenter", function (e) { if (mouse(e)) play(); });
    fig.addEventListener("pointerleave", function (e) { if (mouse(e)) stop(); });
    fig.addEventListener("pointerup", function (e) { if (!mouse(e)) v.paused ? play() : stop(); });
    return v;
  }

  /* ---------- text bindings: <span data-bind="her"> ---------- */
  $$("[data-bind]").forEach(function (n) {
    var v = lookup(n.dataset.bind);
    if (v == null || v === "") { n.hidden = true; return; }
    setText(n, v);
  });
  document.title = "For " + (S.her || "you");
  $("#year").textContent = new Date().getFullYear();

  /* ---------- hero ---------- */
  var H = S.hero || {};
  var since = new Date(S.since);

  photo($("#hero-img"), H.photo, H.photoAlt, H.photoFocus);
  if (H.tag) $("#hero-tag").textContent = "( " + H.tag + " )";

  /* The date is shown exactly as written in site.js, whatever timezone the viewer is in. */
  var w = String(S.since).match(/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/);
  var wall = w ? new Date(Date.UTC(+w[1], w[2] - 1, +w[3], +w[4], +w[5])) : since;
  var utc = w ? "UTC" : undefined;
  $("#since-date").textContent =
    wall.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: utc }) + " · " +
    wall.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: utc });
  $("#counter").setAttribute("aria-label", String((S.stopwatch || {}).heading || "").replace("___", ""));
  window.Stopwatch.start($("#counter"), since);

  /* ---------- pink starbursts (irregular, generated) ---------- */
  $$("svg[data-burst]").forEach(function (svg) {
    var n = +svg.dataset.burst, seed = +svg.dataset.seed || 7, pts = [];
    var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (var i = 0; i < n * 2; i++) {
      var a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2 + (rnd() - 0.5) * 0.14;
      var r = i % 2 ? 18 + rnd() * 10 : 58 + rnd() * 40;
      pts.push((Math.cos(a) * r).toFixed(1) + "," + (Math.sin(a) * r).toFixed(1));
    }
    svg.innerHTML = '<polygon points="' + pts.join(" ") + '"/>';
  });

  /* ---------- memories ---------- */
  var SLOTS = 8;
  var POLAROID = { 0: 1, 3: 1, 5: 1, 7: 1 };
  var grid = $("#mem-grid");
  S.memories.forEach(function (m, i) {
    var slot = i % SLOTS;
    var fig = el("figure", "mem mem--s" + slot + (POLAROID[slot] ? " mem--polaroid" : " mem--print"));
    fig.setAttribute("data-reveal", "");

    var label = el("div", "mem__label");
    label.appendChild(el("span", "mem__no", pad(i + 1)));
    if (m.title) label.appendChild(el("strong", "mem__title", m.title));
    if (m.date) label.appendChild(el("span", "mem__date mono", "[ " + m.date + " ]"));

    var frame = el("div", "mem__frame");
    var file = m.file || m.src;
    if (VIDEO.test(file || "")) {
      frame.appendChild(clip(fig, file, m.poster, m.alt, m.focus));
    } else {
      var img = el("img");
      img.loading = "lazy"; img.decoding = "async";
      img.width = 1000; img.height = 1250;
      photo(img, file, m.alt, m.focus);
      frame.appendChild(img);
    }
    if (slot === 3) frame.insertAdjacentHTML("afterbegin", '<svg class="clip" aria-hidden="true"><use href="#i-clip"/></svg>');
    else if (!POLAROID[slot] || slot === 7) frame.appendChild(el("span", "tape"));

    var cap = el("figcaption", "mem__cap hand", m.caption || "");
    if (POLAROID[slot]) frame.appendChild(cap);

    fig.appendChild(label);
    fig.appendChild(frame);
    if (!POLAROID[slot]) fig.appendChild(cap);
    grid.appendChild(fig);
  });

  /* ---------- about ---------- */
  var A = S.about || {};
  if (A.show === false) {
    $("#us").hidden = true;
    $$('a[href="#us"]').forEach(function (a) { a.hidden = true; });
  }
  photo($("#about-photo"), A.photo, A.photoAlt, A.photoFocus);
  photo($("#about-small"), A.photoSmall, A.photoSmallAlt, A.photoSmallFocus);
  (A.story || []).forEach(function (p) { $("#story").appendChild(el("p", null, p)); });
  (A.littleThings || []).forEach(function (t) { $("#little-things").appendChild(el("li", null, t)); });
  (A.insideJokes || []).forEach(function (t) { $("#inside-jokes").appendChild(el("li", null, t)); });
  (A.usThings || []).forEach(function (t) { $("#us-things").appendChild(el("li", null, t)); });

  /* Letter beads spelling both names, strung on a gentle wave. */
  var beads = $("#beads");
  beads.style.setProperty("--n", ((S.her || "") + (S.him || "")).replace(/\s/g, "").length + 1);
  ((S.her || "") + "&" + (S.him || "")).toUpperCase().split("").forEach(function (ch, i) {
    if (ch === " ") return;
    var b = el("span", "bead" + (ch === "&" ? " bead--amp" : ""), ch);
    b.style.setProperty("--y", (Math.sin(i * 0.85) * 9).toFixed(1) + "px");
    b.style.setProperty("--r", (Math.sin(i * 2.3) * 14).toFixed(1) + "deg");
    beads.appendChild(b);
  });

  /* ---------- a letter for you ---------- */
  /* Each line of `keys` is one row of keycaps; a space leaves a gap. */
  var keys = $("#keys");
  String((S.letterSection || {}).keys || "").toUpperCase().split("\n").forEach(function (word, w) {
    var row = el("div", "keys__row");
    word.trim().split("").forEach(function (ch, i) {
      if (ch === " ") { row.appendChild(el("span", "key key--gap")); return; }
      var k = el("span", "key", ch);
      k.style.setProperty("--r", (Math.sin((i + 1) * (w + 2) * 1.7) * 9).toFixed(1) + "deg");
      k.style.setProperty("--y", (Math.cos((i + 2) * (w + 1) * 1.3) * 7).toFixed(1) + "px");
      row.appendChild(k);
    });
    keys.appendChild(row);
  });

  var B = S.letterForYou;
  var body = $("#page-body");
  window.Letters.paragraphs(B.body).forEach(function (p) { body.appendChild(p); });
  var bypass = /[?&]unlock=all\b/.test(location.search);
  var sealedUntil = B.sealedUntil ? window.Letters.parseDay(B.sealedUntil) : null;
  if (sealedUntil && new Date() < sealedUntil && !bypass) {
    $("#page").classList.add("is-sealed");
    $("#sealed-date").textContent = sealedUntil.toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  }

  /* ---------- our song (the record player) ---------- */
  var song = S.song || {};
  if (!song.file || !window.Record) {
    $("#song").hidden = true;
    $$('a[href="#song"]').forEach(function (a) { a.hidden = true; });
  } else {
    photo($("#song-cover"), song.cover, "", song.coverFocus);
    window.Record.init($("#song"), src(song.file));
  }

  /* ---------- the letters (can be switched off in letters.js) ---------- */
  if (S.letters.show === false || !L.length) {
    $("#letters").hidden = true;
    $$('a[href="#letters"]').forEach(function (a) { a.hidden = true; });
  } else {
    $("#letters-count").textContent = L.length;
    window.Letters.init(S, L);
  }

  /* ---------- reveal on scroll ---------- */
  var targets = $$("[data-reveal]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach(function (t) { t.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    targets.forEach(function (t) { io.observe(t); });
  }
})();

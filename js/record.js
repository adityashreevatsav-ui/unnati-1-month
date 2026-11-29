/* The record player in "Our song". Plays one audio file; the record spins
   while it plays and the tonearm travels across it with the song.
   The song itself is set in content/site.js → song.file. */
(function () {
  "use strict";

  function fmt(s) {
    if (!isFinite(s) || s < 0) s = 0;
    s = Math.floor(s);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function init(root, src) {
    if (!root || !src) return;
    var audio = root.querySelector("audio");
    var seek = root.querySelector("#song-seek");
    var time = root.querySelector("#song-time");
    var length = root.querySelector("#song-length");
    var label = root.querySelector("#song-toggle");
    var toggles = Array.prototype.slice.call(root.querySelectorAll("[data-toggle]"));
    var seeking = false;

    audio.src = src;

    function progress(p) {
      root.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    }
    function showTime(t) {
      time.textContent = fmt(t) + (isFinite(audio.duration) ? " / " + fmt(audio.duration) : "");
    }
    function render() {
      var playing = !audio.paused && !audio.ended;
      root.classList.toggle("is-playing", playing);
      label.textContent = playing ? "( pause )" : "( play )";
      toggles.forEach(function (b) {
        b.setAttribute("aria-pressed", String(playing));
        if (b !== label) b.setAttribute("aria-label", playing ? "Pause the song" : "Play the song");
      });
    }
    function toggle() {
      if (audio.paused) {
        root.classList.add("is-on", "has-played");      // the needle drops
        var p = audio.play();
        if (p && p.catch) p.catch(function () { render(); });
      } else {
        audio.pause();
      }
    }

    toggles.forEach(function (b) { b.addEventListener("click", toggle); });
    audio.addEventListener("play", render);
    audio.addEventListener("pause", render);
    audio.addEventListener("loadedmetadata", function () {
      if (length) length.textContent = fmt(audio.duration);
      showTime(audio.currentTime);
    });
    audio.addEventListener("timeupdate", function () {
      if (seeking || !audio.duration) return;
      var p = audio.currentTime / audio.duration;
      progress(p);
      seek.value = Math.round(p * 1000);
      showTime(audio.currentTime);
    });
    /* If the connection drops mid-song, pick up where it left off (once per
       stretch of 10 s, so a file that truly can't load doesn't loop). */
    var lastRetry = 0;
    audio.addEventListener("error", function () {
      var wasOn = root.classList.contains("is-playing");
      var at = audio.currentTime;
      render();
      if (Date.now() - lastRetry < 10000) {
        root.classList.remove("is-playing");
        time.textContent = "couldn't load the song";
        return;
      }
      lastRetry = Date.now();
      audio.load();
      audio.addEventListener("loadedmetadata", function resume() {
        audio.removeEventListener("loadedmetadata", resume);
        audio.currentTime = at;
        if (wasOn) { var p = audio.play(); if (p && p.catch) p.catch(render); }
      });
    });

    audio.addEventListener("ended", function () {
      root.classList.remove("is-on");                  // the arm goes back to rest
      audio.currentTime = 0;
      progress(0);
      seek.value = 0;
      showTime(0);
      render();
    });

    /* Dragging the line under the deck moves the needle with it. */
    seek.addEventListener("input", function () {
      seeking = true;
      root.classList.add("is-on", "is-seeking");
      var p = seek.value / 1000;
      progress(p);
      if (audio.duration) {
        audio.currentTime = p * audio.duration;
        showTime(audio.currentTime);
      }
    });
    seek.addEventListener("change", function () {
      seeking = false;
      root.classList.remove("is-seeking");
    });

    showTime(0);
    render();
  }

  window.Record = { init: init };
})();

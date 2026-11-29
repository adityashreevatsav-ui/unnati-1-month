/* ------------------------------------------------------------------
   GENERAL TEXT & PERSONAL DETAILS
   Change the text between the quotes — nothing else needs touching.

   Two small conventions used in headings:
     ___   draws the long underline gap  (e.g. "Our ___memories")
     \n    starts a new line

   Image values are filenames inside  assets/photos/
   Text in [ square brackets ] is a placeholder waiting for your words.

   The other content files:
     song.js             "Our song", the record player
     memories.js         the photographs in "Our memories"
     about.js            "A little about us"
     letters.js          the letters (the envelopes; switched off for now)
     letter-for-you.js   "A letter for you", the long letter at the end
   ------------------------------------------------------------------ */

window.SITE = {
  /* Names — used in the hero, the beads, the letters and the footer. */
  her: "Unnati",
  him: "Adi",

  /* The exact moment you got together: 31 October 2026, 4:00 AM, Dubai.
     Format: YYYY-MM-DDTHH:MM:SS+HH:MM (the end is the timezone offset).
     The stopwatch counts from this instant. */
  since: "2026-10-31T04:00:00+04:00",

  nav: {
    home: "Home",
    memories: "Memories",
    us: "Us",
    song: "Song",
    letters: "Letters",
    letter: "For you",
  },

  /* SECTION 01 — home */
  hero: {
    photo: "hero-cover.svg",
    photoAlt: "",
    photoFocus: "center",            // which part of the photo to keep in view
    tag: "an archive of us",
    edition: "One month of us.",
    intro: "A small corner of the internet, built for one person — somewhere to keep us.",
    footnote: "Vol. 01 · Made by hand · For one reader only",
  },

  stopwatch: {
    index: "(01)",
    heading: "Since we ___became us.",
    counting: "and counting…",
    years: "Years",
    months: "Months",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
  },

  /* SECTION 03 — the photos themselves are in memories.js */
  memoriesSection: {
    heading: "Our ___memories",
    note: "(03) Our first month,\nin no particular order.",
    aside: "[ I drive better than you ]",
  },

  /* LETTERS (switched off for now — see show: in letters.js).
     If you switch them back on, renumber the labels below. */
  lettersSection: {
    heading: "letters",              // shown after the number of letters
    note: "(04) Written along the way,\nkept here for you.",
    hint: "pick one, any one",
  },

  /* SECTION 04 — the letter itself is in letter-for-you.js */
  letterSection: {
    label: "(04) Read slowly",
    keys: "A letter\nfor you",      // spelled out on the keyboard keys; \n starts a new row
    sealedTitle: "Not yet.",
    sealedText: "This one opens on",
  },

  footer: "Made with a ridiculous amount of love, for exactly one person.",
};

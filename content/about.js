/* ------------------------------------------------------------------
   A LITTLE ABOUT US  (section 04 — the brushed-metal spread)

   Text in [ square brackets ] is a placeholder waiting for your words.
   Lists can have as many or as few entries as you like.
   Photos are filenames inside  assets/photos/
     photo       the paper-clipped Polaroid (portrait, 4:5)
     photoSmall  the small print beside it (square)
   ------------------------------------------------------------------ */

window.ABOUT = {
  /* false → this whole section and its "Us" link are hidden. Nothing here is deleted. */
  show: false,

  index: "(04)",
  heading: "A little\nabout",       // the beads with both names follow it

  photo: "about-main.svg",
  photoAlt: "",
  photoFocus: "center",
  photoCaption: "[ caption ]",
  photoSmall: "about-small.svg",
  photoSmallAlt: "",
  photoSmallFocus: "center",
  quote: "[ a line that sums us up ]",

  /* One entry per paragraph. */
  story: [
    "[ When I met you mujhe tu ek dum annoying lagi. Playing Fifa was ]",
    "[ Our story, paragraph two — how it became us. ]",
  ],

  littleThingsHeading: "Little things",
  littleThings: [
    "[ Ramen with you ]",
    "[ Sunrise on the benches ]",
    "[ JBR again ]",
    "[ Shisha at Yula ]",
  ],

  insideJokesHeading: "Inside jokes",
  insideJokes: ["[ joke ]", "[ joke ]", "[ joke ]", "[ joke ]"],
  insideJokesNote: "don't ask",

  usThingsHeading: "What makes us, us",
  usThings: [
    "[ Something that makes us us ]",
    "[ Another one ]",
    "[ And another ]",
    "[ One more ]",
  ],
};

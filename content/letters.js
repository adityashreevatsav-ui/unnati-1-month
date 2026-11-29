/* ------------------------------------------------------------------
   THE LETTERS  (the envelopes)
   Switched off for now: set  show: true  below to bring them back.
   Add or remove entries freely — the count in the heading follows.
   ------------------------------------------------------------------ */

/* How the letters are released.
   reveal: "all"   → every letter can be opened straight away.
   reveal: "daily" → one letter unlocks per day: Letter 01 on
                     firstLetterDate, Letter 02 the day after, and so on.
                     Format: YYYY-MM-DD. If it is left as "", every
                     letter is open.
   Tip: add ?unlock=all to the address to preview everything. */
window.LETTER_SETTINGS = {
  /* false → the envelopes section and its link at the top are hidden.
     Nothing below is deleted. */
  show: false,

  reveal: "all",
  firstLetterDate: "",
  signoff: "— yours, Adi",
};

/* One entry per letter, in order (the first is Letter 01).
   - title: the heading shown at the top of the letter
   - body:  the letter itself. Leave a blank line between paragraphs.
   Optional per letter:
   - unlockOn: "YYYY-MM-DD"  → override the day this letter opens
   - signoff:  "— me"        → override the default sign-off above */
window.LETTERS = [
  {
    title: "Letter 01",
    body: `
[ Letter 01 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 02",
    body: `
[ Letter 02 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 03",
    body: `
[ Letter 03 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 04",
    body: `
[ Letter 04 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 05",
    body: `
[ Letter 05 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 06",
    body: `
[ Letter 06 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 07",
    body: `
[ Letter 07 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 08",
    body: `
[ Letter 08 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 09",
    body: `
[ Letter 09 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 10",
    body: `
[ Letter 10 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 11",
    body: `
[ Letter 11 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 12",
    body: `
[ Letter 12 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 13",
    body: `
[ Letter 13 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 14",
    body: `
[ Letter 14 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 15",
    body: `
[ Letter 15 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 16",
    body: `
[ Letter 16 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 17",
    body: `
[ Letter 17 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 18",
    body: `
[ Letter 18 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 19",
    body: `
[ Letter 19 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 20",
    body: `
[ Letter 20 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 21",
    body: `
[ Letter 21 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 22",
    body: `
[ Letter 22 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 23",
    body: `
[ Letter 23 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 24",
    body: `
[ Letter 24 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
  {
    title: "Letter 25",
    body: `
[ Letter 25 goes here. ]

[ Leave a blank line between paragraphs. ]
`,
  },
];

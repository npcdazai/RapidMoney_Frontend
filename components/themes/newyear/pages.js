// What each kind of page says, and how it greets the visitor on arrival.
// arrival: "none" | "balloon" | "sums" | "planes" | "fireworks" | "stars" | "confetti"
// sky: over the skyline, above the footer. wish: inside the gift.
const HOME = {
  arrival: "none",
  sky: "Here’s to a brighter year.",
  wish: "May the year ahead bring good health, steady progress and every goal a little closer.",
};
const LOANS = {
  arrival: "balloon",
  sky: "Big plans this year? Take them one step at a time.",
  wish: "May this year lift your plans off the ground, and may every journey land you somewhere good.",
};
const CALCULATORS = {
  arrival: "sums",
  sky: "Make this the year it all adds up.",
  wish: "May your joys multiply, your worries be divided and everything add up this year.",
};
const BLOGS = {
  arrival: "planes",
  sky: "New year, new chapter.",
  wish: "May this year be a chapter you love reading back, full of good news and happy endings.",
};
const COMPANY = {
  arrival: "fireworks",
  sky: "Thank you for being part of our story.",
  wish: "Thank you for being with us. May this year be bright for you and everyone you love.",
};
const SUPPORT = {
  arrival: "stars",
  sky: "Here to help, this year too.",
  wish: "May this year have an easy answer for every question, and good people around you always.",
};
/** Policies and forms: only a little confetti. */
const QUIET = { ...HOME, arrival: "confetti" };

/** First match wins, so calculators come before the loan pages they mention. */
const RULES = [
  [/^\/$/, HOME],
  [/calculator/, CALCULATORS],
  [/^\/blogs/, BLOGS],
  [/^\/(about-us|career|lending-partners)/, COMPANY],
  [/^\/(contact-us|faqs|product-faq)/, SUPPORT],
  [/loan/, LOANS],
];

export const pageTheme = (pathname) =>
  RULES.find(([test]) => test.test(pathname ?? "/"))?.[1] ?? QUIET;

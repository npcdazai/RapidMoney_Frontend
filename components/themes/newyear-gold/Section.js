import Ornaments from "../Ornaments";

/** What decorates each home page section; the fields are explained in Ornaments.js. */
const SECTIONS = {
  benefits: [
    { picture: "star", kind: "float", size: 58, style: { left: "calc(var(--m) - 30px)", bottom: 120 }, from: "xl" },
    { picture: "bauble-green", kind: "float", size: 50, style: { right: "calc(var(--m) - 24px)", bottom: 126 }, from: "xl" },
  ],
  personal: [
    { picture: "clock", kind: "stand", size: 200, style: { left: "calc(var(--m) + 10px)" }, from: "xl" },
    { picture: "gifts", kind: "stand", size: 330, style: { right: "calc(var(--m) - 50px)" }, from: "xl" },
  ],
  steps: [{ picture: "garland", kind: "garland", size: 132 }],
  partners: [
    { picture: "star", kind: "hang", size: 46, thread: 24, style: { left: "calc(var(--m) + 84px)" }, from: "xl" },
    { picture: "bauble-green", kind: "hang", size: 58, thread: 66, style: { left: "max(12px, var(--m))" }, from: "md" },
    { picture: "bauble-gold", kind: "hang", size: 58, thread: 34, style: { right: "max(12px, var(--m))" }, from: "md" },
    { picture: "star", kind: "hang", size: 46, thread: 84, style: { right: "calc(var(--m) + 84px)" }, from: "xl" },
  ],
  news: [
    { picture: "star", kind: "float", size: 46, style: { left: "calc(var(--m) + 90px)", top: 40 }, from: "md" },
    { picture: "star", kind: "float", size: 46, style: { right: "calc(var(--m) + 90px)", top: 40 }, from: "md" },
  ],
  faq: [
    { picture: "garland", kind: "garland", size: 132 },
    { picture: "clock", kind: "stand", size: 150, style: { left: 40 }, from: "xxl" },
    { picture: "gifts", kind: "stand", size: 230, style: { right: 12 }, from: "xxl" },
  ],
  promo: [
    { picture: "bauble-gold", kind: "hang", size: 62, thread: 70, style: { right: "calc(var(--m) + 20px)" }, from: "md" },
    { picture: "star", kind: "hang", size: 46, thread: 30, style: { right: "calc(var(--m) + 110px)" }, from: "md" },
    { picture: "numerals", kind: "stand", size: 380, style: { left: "calc(var(--m) + 4px)", bottom: 56 }, from: "xl" },
  ],
};

export default function Section({ name, children }) {
  return <Ornaments items={SECTIONS[name]}>{children}</Ornaments>;
}

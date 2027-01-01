import Ornaments from "../Ornaments";

/** What decorates each home page section; the fields are explained in Ornaments.js. */
const SECTIONS = {
  benefits: [
    { picture: "kite-green", kind: "float", size: 64, style: { left: "calc(var(--m) - 34px)", bottom: 118 }, from: "xl" },
    { picture: "kite-saffron", kind: "float", size: 64, style: { right: "calc(var(--m) - 32px)", bottom: 120 }, from: "xl" },
  ],
  personal: [
    { picture: "tilgul", kind: "stand", size: 250, style: { left: "calc(var(--m) - 10px)" }, from: "xl" },
    { picture: "kite-saffron", kind: "float", size: 120, style: { left: "calc(var(--m) + 70px)", top: 270 }, from: "xl" },
    { picture: "kite-green", kind: "float", size: 96, style: { right: "calc(var(--m) + 90px)", top: 330 }, from: "xl" },
  ],
  steps: [{ picture: "toran", kind: "garland", size: 138 }],
  partners: [
    { picture: "kite-saffron", kind: "float", size: 84, style: { left: "max(12px, var(--m))", top: 34 }, from: "md" },
    { picture: "kite-green", kind: "float", size: 60, style: { left: "calc(var(--m) + 120px)", top: 92 }, from: "xl" },
    { picture: "kite-green", kind: "float", size: 84, style: { right: "max(12px, var(--m))", top: 40 }, from: "md" },
    { picture: "kite-saffron", kind: "float", size: 60, style: { right: "calc(var(--m) + 120px)", top: 30 }, from: "xl" },
  ],
  news: [
    { picture: "logo", kind: "float", size: 52, style: { left: "calc(var(--m) + 90px)", top: 38 }, from: "md" },
    { picture: "logo", kind: "float", size: 52, style: { right: "calc(var(--m) + 90px)", top: 38 }, from: "md" },
  ],
  faq: [
    { picture: "toran", kind: "garland", size: 138 },
    { picture: "tilgul", kind: "stand", size: 200, style: { left: 24 }, from: "xxl" },
  ],
  promo: [
    { picture: "kite", kind: "float", size: 210, style: { left: "calc(var(--m) + 50px)", bottom: 60 }, from: "xl" },
    { picture: "kite-saffron", kind: "float", size: 84, style: { right: "calc(var(--m) + 30px)", top: 50 }, from: "md" },
    { picture: "kite-green", kind: "float", size: 56, style: { right: "calc(var(--m) + 140px)", top: 28 }, from: "md" },
  ],
};

export default function Section({ name, children }) {
  return <Ornaments items={SECTIONS[name]}>{children}</Ornaments>;
}

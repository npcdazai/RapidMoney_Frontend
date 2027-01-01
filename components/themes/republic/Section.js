import Ornaments from "../Ornaments";

/** What decorates each home page section; the fields are explained in Ornaments.js. */
const SECTIONS = {
  benefits: [
    { picture: "marigold", kind: "float", size: 58, style: { left: "calc(var(--m) - 30px)", bottom: 118 }, from: "xl" },
    { picture: "marigold", kind: "float", size: 58, style: { right: "calc(var(--m) - 28px)", bottom: 120 }, from: "xl" },
  ],
  personal: [
    { picture: "drum", kind: "stand", size: 270, style: { left: "calc(var(--m) - 20px)" }, from: "xl" },
    { picture: "bugle", kind: "float", size: 230, style: { right: "calc(var(--m) + 30px)", top: 300 }, from: "xl" },
  ],
  steps: [{ picture: "drape", kind: "garland", size: 138 }],
  partners: [
    { picture: "marigold", kind: "float", size: 72, style: { left: "max(12px, var(--m))", top: 40 }, from: "md" },
    { picture: "marigold", kind: "float", size: 44, style: { left: "calc(var(--m) + 110px)", top: 96 }, from: "xl" },
    { picture: "marigold", kind: "float", size: 72, style: { right: "max(12px, var(--m))", top: 40 }, from: "md" },
    { picture: "marigold", kind: "float", size: 44, style: { right: "calc(var(--m) + 110px)", top: 34 }, from: "xl" },
  ],
  news: [
    { picture: "logo", kind: "float", size: 50, style: { left: "calc(var(--m) + 90px)", top: 38 }, from: "md" },
    { picture: "logo", kind: "float", size: 50, style: { right: "calc(var(--m) + 90px)", top: 38 }, from: "md" },
  ],
  faq: [
    { picture: "drape", kind: "garland", size: 138 },
    { picture: "drum", kind: "stand", size: 210, style: { left: 24 }, from: "xxl" },
  ],
  promo: [
    { picture: "bugle", kind: "float", size: 270, style: { left: "calc(var(--m) + 40px)", bottom: 150 }, from: "xl" },
    { picture: "marigold", kind: "float", size: 64, style: { right: "calc(var(--m) + 30px)", top: 50 }, from: "md" },
    { picture: "marigold", kind: "float", size: 40, style: { right: "calc(var(--m) + 130px)", top: 30 }, from: "md" },
  ],
};

export default function Section({ name, children }) {
  return <Ornaments items={SECTIONS[name]}>{children}</Ornaments>;
}

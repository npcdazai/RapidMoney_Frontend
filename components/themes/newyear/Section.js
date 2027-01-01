import Ornaments from "../Ornaments";

/** What decorates each home page section; the fields are explained in Ornaments.js. */
const SECTIONS = {
  benefits: [
    { picture: "orb-star", kind: "float", size: 56, style: { left: "calc(var(--m) - 30px)", bottom: 120 }, from: "xl" },
    { picture: "orb-violet", kind: "float", size: 50, style: { right: "calc(var(--m) - 24px)", bottom: 126 }, from: "xl" },
  ],
  personal: [
    { picture: "balloon", kind: "float", size: 130, style: { left: "calc(var(--m) + 30px)", bottom: 40 }, from: "xl" },
    { picture: "gifts", kind: "stand", size: 300, style: { right: "calc(var(--m) - 40px)" }, from: "xl" },
  ],
  steps: [
    { picture: "orb-violet", kind: "hang", size: 58, thread: 60, style: { left: "max(12px, var(--m))" }, from: "md" },
    { picture: "orb-star", kind: "hang", size: 44, thread: 24, style: { left: "calc(var(--m) + 84px)" }, from: "md" },
    { picture: "orb-mirror", kind: "hang", size: 58, thread: 36, style: { right: "max(12px, var(--m))" }, from: "md" },
  ],
  partners: [
    { picture: "orb-mirror", kind: "hang", size: 58, thread: 44, style: { left: "max(12px, var(--m))" }, from: "md" },
    { picture: "orb-star", kind: "hang", size: 44, thread: 70, style: { right: "calc(var(--m) + 84px)" }, from: "md" },
    { picture: "orb-violet", kind: "hang", size: 58, thread: 30, style: { right: "max(12px, var(--m))" }, from: "md" },
  ],
  news: [
    { picture: "orb-star", kind: "float", size: 46, style: { left: "calc(var(--m) + 90px)", top: 40 }, from: "md" },
    { picture: "orb-star", kind: "float", size: 46, style: { right: "calc(var(--m) + 90px)", top: 40 }, from: "md" },
  ],
  faq: [
    { picture: "balloon", kind: "float", size: 110, style: { left: 60, top: 180 }, from: "xxl" },
    { picture: "gifts", kind: "stand", size: 220, style: { right: 12 }, from: "xxl" },
  ],
  promo: [
    { picture: "orb-mirror", kind: "hang", size: 60, thread: 70, style: { right: "calc(var(--m) + 20px)" }, from: "md" },
    { picture: "orb-star", kind: "hang", size: 44, thread: 30, style: { right: "calc(var(--m) + 110px)" }, from: "md" },
  ],
};

export default function Section({ name, children }) {
  return <Ornaments items={SECTIONS[name]}>{children}</Ornaments>;
}

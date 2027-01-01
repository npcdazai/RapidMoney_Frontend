"use client";

import "./newyear-gold.css";
import GiftSurprise from "../newyear/GiftSurprise";
import { usePauseWhenHidden } from "../newyear/usePauseWhenHidden";
import { CONFETTI } from "./colours";

/** The floating gift, on every page. */
export default function Effects() {
  usePauseWhenHidden();
  return (
    <div className="yg-gift">
      <GiftSurprise confetti={CONFETTI} />
    </div>
  );
}

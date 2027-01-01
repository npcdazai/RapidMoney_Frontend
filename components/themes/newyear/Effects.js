"use client";

import { usePathname } from "next/navigation";
import Arrival from "./Arrival";
import Climber from "./Climber";
import GiftSurprise from "./GiftSurprise";
import { pageTheme } from "./pages";
import { usePauseWhenHidden } from "./usePauseWhenHidden";

/** Everything that floats over the page, on every page. */
export default function Effects() {
  const pathname = usePathname();
  const { arrival } = pageTheme(pathname);
  usePauseWhenHidden();

  return (
    <>
      <GiftSurprise />
      <Climber />
      {/* keyed by path, so it plays again on each page */}
      {arrival !== "none" && <Arrival key={pathname} kind={arrival} />}
    </>
  );
}

import type Lenis from "lenis";

/** The page's smooth scroller; null until it starts, or when animations are off. */
export const scroller: { lenis: Lenis | null } = { lenis: null };

export function scrollToY(y: number, immediate = false) {
  if (scroller.lenis) scroller.lenis.scrollTo(y, { immediate, force: true, duration: 1.1 });
  else window.scrollTo(0, y);
}

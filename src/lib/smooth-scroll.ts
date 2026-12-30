import type Lenis from "lenis";

let lenis: Lenis | null = null;
export const setLenis = (next: Lenis | null) => void (lenis = next);
export const getLenis = () => lenis;

export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { duration: 1.4 });
  else target.scrollIntoView();
}

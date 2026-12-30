import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { whenStageOpen } from "./stage";

gsap.registerPlugin(useGSAP, ScrollTrigger);
export { gsap, ScrollTrigger };

/** Runs GSAP setup only for visitors who have not asked for reduced motion, and cleans it up. */
export function useMotion(
  setup: () => void,
  scope: RefObject<HTMLElement | null>,
  deps: unknown[] = [],
) {
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => setup());
    },
    { scope, dependencies: deps, revertOnUpdate: true },
  );
}

/** Plays a paused animation once its trigger scrolls in and no preloader or page curtain covers it. */
export function playOnEnter(animation: gsap.core.Animation, trigger: Element, start = "top 86%") {
  // Anything on the first screen plays without waiting for a scroll.
  if (trigger.getBoundingClientRect().top + window.scrollY < window.innerHeight)
    start = "top bottom";
  ScrollTrigger.create({
    trigger,
    start,
    once: true,
    onEnter: () => void whenStageOpen().then(() => animation.play()),
  });
}

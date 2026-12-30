import { useRouter } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { useEffect, useRef, type CSSProperties } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/smooth-scroll";
import { NAV_LINKS } from "@/lib/site";
import { coverStage, openStage, revealStage, useCurtain } from "@/lib/stage";

const Wordmark = () => (
  <div className="relative flex h-[200%] shrink-0 flex-col items-center justify-center">
    <div className="font-display flex gap-[0.35em] text-[clamp(1.9rem,7.4vw,6.5rem)] leading-none tracking-[-0.02em]">
      {["VELVET", "THREADS"].map((word, w) => (
        <span
          key={word}
          className={
            w ? "flex overflow-hidden pr-[0.12em] italic text-primary" : "flex overflow-hidden"
          }
        >
          {[...word].map((letter, i) => (
            <span
              key={i}
              className="preloader-letter inline-block pb-[0.12em]"
              style={{ "--i": i + w * 6 } as CSSProperties}
            >
              {letter}
            </span>
          ))}
        </span>
      ))}
    </div>
    <svg
      viewBox="0 0 1000 60"
      preserveAspectRatio="none"
      className="absolute top-1/2 left-0 h-14 w-full"
      fill="none"
    >
      <path
        d="M0 34 C180 -10 260 66 420 30 S660 -4 760 32 S920 52 1000 22"
        pathLength={1}
        stroke="var(--primary-bright)"
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
        className="preloader-thread"
      />
    </svg>
  </div>
);

/** The wordmark is stitched together, then the screen parts along the thread. */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const exit = ref.current?.firstElementChild?.getAnimations()[0];
    if (!exit) return openStage();
    const remaining = 1700 - Number(exit.currentTime ?? 1700);
    const id = setTimeout(openStage, Math.max(0, remaining));
    return () => clearTimeout(id);
  }, []);
  return (
    <div ref={ref} aria-hidden className="preloader pointer-events-none fixed inset-0 z-90">
      <div className="preloader-top absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-background">
        <Wordmark />
      </div>
      <div className="preloader-bottom absolute inset-x-0 bottom-0 flex h-1/2 flex-col justify-end overflow-hidden bg-background">
        <Wordmark />
      </div>
    </div>
  );
}

const STRIPS = 5;
/** Framer Motion curtain that covers the old page and lifts off the new one. */
export function PageCurtain() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const { phase, label } = useCurtain();
  useEffect(() => {
    if (reduced) return;
    let failsafe: ReturnType<typeof setTimeout> | undefined;
    const offLoad = router.subscribe(
      "onBeforeLoad",
      ({ pathChanged, fromLocation, toLocation }) => {
        if (!pathChanged || !fromLocation) return;
        coverStage(NAV_LINKS.find((l) => l.to === toLocation.pathname)?.label ?? "Velvet Threads");
        clearTimeout(failsafe);
        failsafe = setTimeout(revealStage, 6000);
      },
    );
    const offDone = router.subscribe("onResolved", () => {
      clearTimeout(failsafe);
      requestAnimationFrame(() => requestAnimationFrame(revealStage));
    });
    return () => {
      offLoad();
      offDone();
      clearTimeout(failsafe);
    };
  }, [router, reduced]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-80 flex overflow-hidden">
      {Array.from({ length: STRIPS }, (_, i) => (
        <motion.div
          key={i}
          className="h-full flex-1 border-r border-primary/20 bg-card"
          initial={false}
          animate={phase}
          variants={{
            idle: { y: "101%", transition: { duration: 0 } },
            cover: {
              y: ["101%", "0%"],
              transition: { duration: 0.5, delay: i * 0.045, ease: [0.76, 0, 0.24, 1] },
            },
            reveal: {
              y: "-101%",
              transition: { duration: 0.7, delay: i * 0.05, ease: [0.76, 0, 0.24, 1] },
            },
          }}
        />
      ))}
      <motion.span
        className="font-display absolute inset-0 grid place-items-center text-[clamp(3rem,10vw,9rem)] italic text-primary"
        initial={false}
        animate={
          phase === "cover"
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: phase === "reveal" ? -60 : 60 }
        }
        transition={{ duration: 0.35, delay: phase === "cover" ? 0.3 : 0 }}
      >
        {label}
      </motion.span>
    </div>
  );
}

/** Lenis smooth scrolling, driven by GSAP's clock so scroll animations stay in step. */
export function SmoothScroll() {
  const router = useRouter();
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    observer.observe(document.body);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return () => observer.disconnect();

    const lenis = new Lenis({ lerp: 0.1 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // Drop leftover momentum so a new page starts where the router put it.
    const off = router.subscribe("onRendered", () =>
      lenis.scrollTo(window.scrollY, { immediate: true, force: true }),
    );
    return () => {
      off();
      clearTimeout(timer);
      observer.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, [router]);
  return null;
}

/** Dot and ring that follow a mouse; the ring grows over anything clickable. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, opacity: 0 });
    const to = (el: HTMLElement | null, p: string, duration: number) =>
      gsap.quickTo(el, p, { duration, ease: "power3" });
    const dx = to(dot.current, "x", 0.08);
    const dy = to(dot.current, "y", 0.08);
    const rx = to(ring.current, "x", 0.45);
    const ry = to(ring.current, "y", 0.45);
    let seen = false;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!seen) {
        seen = true;
        root.classList.add("has-cursor");
        gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY, opacity: 1 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const onOver = (e: PointerEvent) => {
      const t = e.target instanceof Element ? e.target : null;
      const typing = !!t?.closest("input, textarea");
      const active = !typing && !!t?.closest("a, button, label, [role=option], [data-cursor]");
      gsap.to(ring.current, {
        scale: active ? 2.1 : typing ? 0.4 : 1,
        duration: 0.45,
        ease: "power3.out",
      });
      gsap.to(dot.current, { scale: active ? 0.4 : 1, duration: 0.3 });
    };
    const onLeave = () => {
      seen = false;
      gsap.set([dot.current, ring.current], { opacity: 0 });
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerover", onOver);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
      root.classList.remove("has-cursor");
    };
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-100 mix-blend-difference">
      <div
        ref={ring}
        className="absolute top-0 left-0 size-9 rounded-full border border-foreground opacity-0"
      />
      <div
        ref={dot}
        className="absolute top-0 left-0 size-1.5 rounded-full bg-foreground opacity-0"
      />
    </div>
  );
}

export const Grain = () => (
  <div aria-hidden className="grain pointer-events-none fixed inset-0 z-60 opacity-[0.07]" />
);

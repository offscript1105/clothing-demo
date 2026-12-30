import { Fragment, useRef, type ReactNode } from "react";
import { gsap, playOnEnter, useMotion } from "@/lib/gsap";
import { unsplash, unsplashSet } from "@/lib/site";
import { cn } from "@/lib/utils";

const plain = (line: string) => line.replaceAll("*", "");

/**
 * Heading that rises out of a mask, piece by piece.
 * Wrap a word in *asterisks* to set it in gold italic.
 */
export function SplitHeading({
  as: Tag = "h2",
  lines,
  by = "word",
  className,
  lineClassName,
  accentClassName = "italic text-primary",
}: {
  as?: "h1" | "h2" | "h3";
  lines: string[];
  by?: "word" | "char";
  className?: string;
  lineClassName?: (index: number) => string;
  accentClassName?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useMotion(() => {
    const el = ref.current;
    if (!el) return;
    const tl = gsap.timeline({ paused: true });
    el.querySelectorAll("[data-line]").forEach((line, i) => {
      tl.from(
        line.querySelectorAll("[data-piece]"),
        {
          yPercent: 118,
          rotate: by === "char" ? 9 : 4,
          duration: 1.25,
          ease: "expo.out",
          stagger: by === "char" ? 0.045 : 0.07,
        },
        i * (by === "char" ? 0.22 : 0.12),
      );
    });
    playOnEnter(tl, el);
  }, ref);

  return (
    <Tag
      ref={ref}
      aria-label={lines.map(plain).join(" ")}
      className={cn("font-display", className)}
    >
      {lines.map((line, i) => (
        <span key={line} data-line aria-hidden className={cn("block", lineClassName?.(i))}>
          {line.split(" ").map((word, w) => {
            const accent = word.startsWith("*");
            const text = plain(word);
            const pieces = by === "char" ? [...text] : [text];
            return (
              <Fragment key={w}>
                {w > 0 && " "}
                <span className="-mx-[0.08em] -mb-[0.2em] inline-block overflow-hidden px-[0.08em] pb-[0.2em] align-top whitespace-nowrap">
                  {pieces.map((piece, p) => (
                    <span
                      key={p}
                      data-piece
                      className={cn("inline-block origin-bottom-left", accent && accentClassName)}
                    >
                      {piece}
                    </span>
                  ))}
                </span>
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

const FROM = {
  up: { y: 70 },
  left: { x: -90 },
  right: { x: 90 },
} as const;

/** Fades and slides its content in on scroll. With `stagger`, animates each direct child in turn. */
export function Reveal({
  children,
  from = "up",
  stagger = false,
  delay = 0,
  className,
}: {
  children: ReactNode;
  from?: keyof typeof FROM;
  stagger?: boolean;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(() => {
    const el = ref.current;
    if (!el) return;
    playOnEnter(
      gsap.from(stagger ? el.children : el, {
        ...FROM[from],
        opacity: 0,
        duration: 1.15,
        delay,
        ease: "power3.out",
        stagger: stagger ? 0.11 : 0,
        paused: true,
        clearProps: "transform,opacity",
      }),
      el,
    );
  }, ref);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Unsplash photo that is uncovered by a clip-path wipe, with optional scroll parallax. */
export function RevealImage({
  id,
  alt,
  widths = [480, 800, 1200],
  sizes,
  parallax = false,
  eager = false,
  className,
  imgClassName,
}: {
  id: string;
  alt: string;
  widths?: number[];
  sizes: string;
  parallax?: boolean;
  eager?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(() => {
    const el = ref.current;
    const frame = el?.firstElementChild;
    const img = el?.querySelector("img");
    if (!el || !frame || !img) return;
    const tl = gsap.timeline({ paused: true });
    tl.fromTo(
      frame,
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath" },
    ).from(img, { scale: 1.35, duration: 1.9, ease: "expo.out" }, 0.25);
    playOnEnter(tl, el);
    if (parallax)
      gsap.fromTo(
        img,
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
  }, ref);
  return (
    <div ref={ref} className={className}>
      <div className="size-full overflow-hidden">
        <img
          src={unsplash(id, widths[1] ?? 800)}
          srcSet={unsplashSet(id, widths)}
          sizes={sizes}
          alt={alt}
          {...(eager ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          className={cn(
            "w-full object-cover",
            parallax ? "-mt-[8%] h-[118%] max-w-none" : "h-full",
            imgClassName,
          )}
        />
      </div>
    </div>
  );
}

/** The gold thread that runs through the site, drawn as you scroll. */
export function Thread({
  d,
  viewBox,
  className,
}: {
  d: string;
  viewBox: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(() => {
    const el = ref.current;
    if (!el) return;
    gsap.fromTo(
      el.querySelectorAll("path"),
      { strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 90%", end: "bottom 45%", scrub: 0.8 },
      },
    );
  }, ref);
  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none", className)}>
      <svg
        viewBox={viewBox}
        preserveAspectRatio="none"
        fill="none"
        className="size-full overflow-visible"
      >
        <path
          d={d}
          pathLength={1}
          strokeDasharray={1}
          stroke="var(--primary)"
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

/** Counts up to a number when it scrolls into view. */
export function CountUp({
  value,
  decimals = 0,
  suffix = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useMotion(() => {
    const el = ref.current;
    if (!el) return;
    const n = { v: 0 };
    const write = () => (el.textContent = n.v.toFixed(decimals));
    write();
    playOnEnter(
      gsap.to(n, { v: value, duration: 2.2, ease: "power3.out", paused: true, onUpdate: write }),
      el,
    );
    return;
  }, ref);
  return (
    <span className="inline-block">
      <span ref={ref} aria-hidden>
        {value.toFixed(decimals)}
      </span>
      <span aria-hidden>{suffix}</span>
      <span className="sr-only">{value.toFixed(decimals) + suffix}</span>
    </span>
  );
}

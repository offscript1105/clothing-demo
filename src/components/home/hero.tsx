import { ClientOnly, Link } from "@tanstack/react-router";
import { lazy, Suspense, useRef } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal, SplitHeading } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { gsap, useMotion } from "@/lib/gsap";
import { scrollToId } from "@/lib/smooth-scroll";

const HeroScene = lazy(() => import("@/components/three/hero-scene"));

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useMotion(() => {
    const scrollTrigger = {
      trigger: ref.current,
      start: "top top",
      end: "bottom top",
      scrub: true,
    };
    gsap.to("[data-hero-scene]", { yPercent: 22, ease: "none", scrollTrigger });
    gsap.to("[data-hero-copy]", { yPercent: -28, ease: "none", scrollTrigger });
    gsap.to("[data-hero-glow]", { yPercent: 45, scale: 1.3, ease: "none", scrollTrigger });
  }, ref);

  return (
    <section
      ref={ref}
      className="relative isolate flex h-svh min-h-[40rem] items-end overflow-hidden"
    >
      <div
        data-hero-glow
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,oklch(0.36_0.07_82/0.75),transparent_60%)] md:bg-[radial-gradient(ellipse_at_73%_48%,oklch(0.38_0.075_82/0.8),transparent_52%)]"
      />
      <div data-hero-scene aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </ClientOnly>
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-background via-background/60 to-transparent md:h-1/4 md:via-transparent"
      />

      <div data-hero-copy className="shell pb-28 md:pb-[9vh]">
        <SplitHeading
          as="h1"
          by="char"
          lines={["WEAR THE", "*FUTURE*"]}
          className="text-[clamp(3.9rem,12.6vw,14rem)] leading-[0.9] font-medium tracking-[-0.045em] [text-shadow:0_8px_50px_oklch(0.1448_0_0/0.55)]"
          lineClassName={(i) => (i ? "md:ml-[0.55em]" : "")}
        />
        <Reveal
          delay={0.7}
          className="mt-6 flex flex-col gap-7 md:mt-10 md:flex-row md:items-center md:gap-12"
        >
          <p className="max-w-sm text-base leading-relaxed text-foreground/80">
            Heavyweight streetwear with a luxury finish. Limited drops, delivered free to your door.
          </p>
          <div className="flex gap-3 sm:gap-4">
            <Magnetic>
              <Button
                variant="gold"
                size="xl"
                className="px-5 sm:px-8"
                onClick={() => scrollToId("collection")}
              >
                Shop Collection
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="line" size="xl" className="px-5 sm:px-8">
                <Link to="/offers">View Offers</Link>
              </Button>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

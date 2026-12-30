import { Link } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Instagram,
  Pause,
  Play,
  RotateCcw,
  Shirt,
  Truck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal, SplitHeading } from "@/components/motion/reveal";
import { Countdown } from "@/components/site/countdown";
import { Coupon } from "@/components/site/coupon";
import { ProductGrid } from "@/components/site/products";
import { Button } from "@/components/ui/button";
import { GALLERY, OFFERS, TESTIMONIALS } from "@/data/content";
import { unsplash, unsplashSet } from "@/lib/site";

const STRIP = ["NEW DROP", "LIMITED EDITION", "FREE DELIVERY", "PREMIUM STREETWEAR"];

export function Marquee() {
  return (
    <div className="overflow-hidden border-y py-5 md:py-7">
      <div className="marquee-track flex w-max hover:[animation-play-state:paused]">
        {[0, 1].map((half) => (
          <div key={half} aria-hidden={half > 0} className="flex">
            {[...STRIP, ...STRIP].map((text, i) => (
              <span
                key={i}
                aria-hidden={i >= STRIP.length}
                className="font-display flex items-center text-3xl whitespace-nowrap md:text-5xl"
              >
                {text}
                <span className="mx-6 text-primary md:mx-10">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Collection() {
  return (
    <section id="collection" className="shell section-y scroll-mt-0">
      <div className="mb-12 grid items-end gap-6 md:mb-20 md:grid-cols-[1.6fr_1fr]">
        <SplitHeading lines={["Available *Now*"]} className="text-section" />
        <Reveal from="right">
          <p className="max-w-sm leading-relaxed text-muted-foreground md:ml-auto">
            Eight pieces from the current drop. Tap one, tell us your size, and it is yours.
          </p>
        </Reveal>
      </div>
      <ProductGrid filter={(p) => p.featured} skeletons={8} />
    </section>
  );
}

export function OffersBanner() {
  return (
    <section className="gold-flow relative overflow-hidden text-primary-foreground">
      <div className="shell section-y">
        <div className="mb-12 flex flex-col justify-between gap-10 md:mb-20 lg:flex-row lg:items-end">
          <SplitHeading
            lines={["Two days.", "*Then* *it’s* *gone.*"]}
            accentClassName="italic"
            className="text-section font-medium"
          />
          <Reveal from="right">
            <Countdown />
          </Reveal>
        </div>
        <Reveal stagger className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {OFFERS.map((o) => (
            <article key={o.id}>
              <div className="group flex h-full flex-col bg-background p-7 text-foreground transition-[translate,box-shadow] duration-700 ease-lux hover:-translate-y-3 hover:shadow-deep lg:p-9">
                <p
                  aria-hidden
                  className="font-display origin-left text-[clamp(4.5rem,9vw,8.5rem)] leading-none font-medium tracking-[-0.05em] text-primary transition-transform duration-700 ease-lux group-hover:scale-110"
                >
                  {o.figure}
                </p>
                <h3 className="font-display mt-8 text-2xl leading-tight lg:text-3xl">{o.title}</h3>
                <p className="mt-3 mb-8 leading-relaxed text-muted-foreground">{o.text}</p>
                <div className="mt-auto">
                  {"code" in o ? (
                    <Coupon code={o.code} />
                  ) : (
                    <Button asChild variant="line" className="h-12 w-full">
                      <Link to="/offers">See how it works</Link>
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

const REASONS = [
  {
    Icon: Shirt,
    title: "Premium Fabric",
    text: "Heavy cotton, soft linings and leather that gets better with wear.",
  },
  {
    Icon: Truck,
    title: "Fast Delivery",
    text: "Packed with care and on its way quickly. Delivery is free.",
  },
  {
    Icon: RotateCcw,
    title: "Easy Returns",
    text: "Not the right fit? One call or message sorts it out.",
  },
  {
    Icon: Banknote,
    title: "COD Available",
    text: "Prefer cash? Pay when the parcel is in your hands.",
  },
];

export function WhyUs() {
  return (
    <section className="shell section-y">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <SplitHeading
          lines={["Why people", "*come* *back*"]}
          className="text-section lg:sticky lg:top-32 lg:self-start"
        />
        <Reveal stagger>
          {REASONS.map(({ Icon, title, text }) => (
            <div key={title}>
              <div className="group grid grid-cols-[auto_1fr] items-center gap-x-6 border-b py-8 transition-[padding,border-color] duration-700 ease-lux hover:border-primary hover:pl-5 md:gap-x-10 md:py-10">
                <Icon
                  strokeWidth={1}
                  className="size-12 text-primary transition-transform duration-700 ease-lux group-hover:scale-115 group-hover:-rotate-8 md:size-16"
                />
                <div>
                  <h3 className="font-display text-2xl md:text-4xl">{title}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [ref, api] = useEmblaCarousel({ loop: true, align: "start" });
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing || !api) return;
    const id = setInterval(() => api.scrollNext(), 4500);
    return () => clearInterval(id);
  }, [playing, api]);
  useEffect(() => {
    if (!api) return;
    const stop = () => setPlaying(false);
    api.on("pointerDown", stop);
    return () => void api.off("pointerDown", stop);
  }, [api]);

  const step = (dir: 1 | -1) => {
    setPlaying(false);
    if (dir > 0) api?.scrollNext();
    else api?.scrollPrev();
  };
  const control = "size-12 rounded-full [&_svg]:size-5";

  return (
    <section aria-label="Customer reviews" className="overflow-hidden border-t bg-card">
      <div className="section-y">
        <div className="shell mb-12 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end">
          <SplitHeading lines={["Worn, loved,", "*reordered*"]} className="text-section" />
          <Reveal from="right" className="flex gap-3">
            <Button
              variant="line"
              size="icon"
              className={control}
              aria-label="Previous review"
              onClick={() => step(-1)}
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="line"
              size="icon"
              className={control}
              aria-label={playing ? "Pause reviews" : "Play reviews"}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <Pause /> : <Play />}
            </Button>
            <Button
              variant="line"
              size="icon"
              className={control}
              aria-label="Next review"
              onClick={() => step(1)}
            >
              <ArrowRight />
            </Button>
          </Reveal>
        </div>
        <Reveal className="shell">
          <div ref={ref} className="cursor-grab active:cursor-grabbing" data-cursor>
            <div className="flex">
              {TESTIMONIALS.map((t) => (
                <figure
                  key={t.name}
                  className="mr-10 flex min-w-0 shrink-0 basis-[88%] flex-col justify-between border-l border-primary pl-6 md:mr-16 md:basis-[62%] md:pl-10 lg:basis-[48%]"
                >
                  <blockquote className="font-display text-2xl leading-snug text-balance md:text-4xl md:leading-[1.25]">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-8 text-sm">
                    <span className="font-semibold text-primary">{t.name}</span>
                    <span className="text-muted-foreground">
                      , {t.place}. Bought the {t.item}.
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function InstagramStrip() {
  return (
    <section aria-label="Instagram gallery" className="pt-[clamp(5rem,9vw,8rem)]">
      <div className="shell mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-12">
        <SplitHeading
          lines={["Seen on the *street*"]}
          className="text-[clamp(2rem,4vw,3.75rem)] leading-tight tracking-tight"
        />
        <Magnetic>
          <Button asChild variant="line" className="h-12 px-6">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
              <Instagram /> Follow on Instagram
            </a>
          </Button>
        </Magnetic>
      </div>
      <Reveal
        stagger
        className="flex h-[22rem] snap-x gap-2 overflow-x-auto [scrollbar-width:none] md:h-[30rem] md:overflow-hidden"
      >
        {GALLERY.map((g) => (
          <a
            key={g.image}
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${g.alt}. Open Instagram`}
            className="group relative w-[62vw] shrink-0 snap-start overflow-hidden transition-[flex-grow] duration-1000 ease-lux sm:w-[36vw] md:w-0 md:flex-1 md:hover:flex-[1.9]"
          >
            <img
              src={unsplash(g.image, 700, 1.25)}
              srcSet={unsplashSet(g.image, [420, 700, 1000], 1.25)}
              sizes="(min-width: 768px) 28vw, 62vw"
              alt=""
              loading="lazy"
              className="size-full object-cover brightness-75 transition-[scale,filter] duration-1000 ease-lux group-hover:scale-112 group-hover:brightness-105"
            />
            <Instagram className="absolute bottom-5 left-5 size-6 translate-y-4 opacity-0 transition-[translate,opacity] duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
          </a>
        ))}
      </Reveal>
    </section>
  );
}

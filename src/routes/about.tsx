import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { CountUp, Reveal, RevealImage, SplitHeading, Thread } from "@/components/motion/reveal";
import { STORY, TEAM, VALUES } from "@/data/content";
import { gsap, useMotion } from "@/lib/gsap";
import { pageHead } from "@/lib/head";
import { unsplash, unsplashSet } from "@/lib/site";

const HERO = "1523398002811-999ca8dec234";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About | Velvet Threads",
      "How one heavyweight hoodie became Velvet Threads: better cloth, small drops and real people on the phone.",
      unsplash(HERO, 1200, 0.525),
    ),
  component: About,
});

function AboutHero() {
  const ref = useRef<HTMLElement>(null);
  useMotion(() => {
    const scrollTrigger = {
      trigger: ref.current,
      start: "top top",
      end: "bottom top",
      scrub: true,
    };
    gsap.fromTo(
      "[data-photo]",
      { yPercent: 0, scale: 1.08 },
      { yPercent: 20, scale: 1.2, ease: "none", scrollTrigger },
    );
    gsap.to("[data-copy]", { yPercent: -35, ease: "none", scrollTrigger });
  }, ref);
  return (
    <section
      ref={ref}
      className="relative isolate flex h-svh min-h-[36rem] items-end overflow-hidden"
    >
      <img
        data-photo
        src={unsplash(HERO, 1600)}
        srcSet={unsplashSet(HERO, [800, 1600, 2400])}
        sizes="100vw"
        width={1600}
        height={1067}
        fetchPriority="high"
        alt="Man in a varsity jacket reaching towards the camera in front of a mural"
        className="absolute inset-0 -z-20 size-full object-cover object-[50%_25%]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/35 to-background/20" />
      <div data-copy className="shell pb-28 md:pb-20">
        <SplitHeading
          as="h1"
          by="char"
          lines={["Cut for the", "*street*"]}
          className="text-[clamp(3.6rem,12vw,13rem)] leading-[0.9] font-medium tracking-[-0.045em]"
        />
      </div>
    </section>
  );
}

/** Each word lights up as the reader scrolls past it. */
function Story() {
  const ref = useRef<HTMLParagraphElement>(null);
  useMotion(() => {
    const el = ref.current;
    if (!el) return;
    gsap.fromTo(
      el.children,
      { opacity: 0.16 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 50%", scrub: 0.5 },
      },
    );
  }, ref);
  return (
    <section className="relative overflow-hidden">
      <Thread
        viewBox="0 0 1440 900"
        d="M1180 -20 C1500 180 1120 330 1290 520 S1240 800 900 760 S300 900 -20 700"
        className="absolute inset-0 opacity-70"
      />
      <div className="shell section-y relative grid gap-10 lg:grid-cols-[1fr_2.6fr]">
        <SplitHeading lines={["Our Story"]} className="text-3xl text-primary italic md:text-4xl" />
        <p
          ref={ref}
          className="font-display max-w-5xl text-[clamp(1.7rem,3.9vw,3.9rem)] leading-[1.22] tracking-[-0.015em]"
        >
          {STORY.split(" ").map((w, i) => (
            <span key={i}>{w} </span>
          ))}
        </p>
      </div>
    </section>
  );
}

const STATS = [
  { value: 10, suffix: "k+", label: "Customers" },
  { value: 500, suffix: "+", label: "Designs" },
  { value: 4.9, decimals: 1, label: "Rating" },
];

function About() {
  return (
    <>
      <AboutHero />
      <Story />
      <section aria-label="Velvet Threads in numbers" className="border-y">
        <Reveal stagger className="shell grid divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STATS.map(({ label, ...n }) => (
            <div key={label} className="py-10 sm:px-8 sm:py-16 sm:first:pl-0 lg:px-14">
              <p className="font-display text-[clamp(4.5rem,10vw,10rem)] leading-none font-medium tracking-[-0.05em] text-primary">
                <CountUp {...n} />
              </p>
              <p className="mt-4 text-lg text-muted-foreground">{label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="shell section-y">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <RevealImage
            id="1576871337622-98d48d1cf531"
            alt="Black tees hanging on a steel rail"
            sizes="(min-width: 1024px) 44vw, 92vw"
            parallax
            className="aspect-4/5 lg:sticky lg:top-24 lg:self-start"
          />
          <div className="lg:py-16">
            <SplitHeading
              lines={["What we", "*hold* *to*"]}
              className="text-section mb-8 lg:mb-14"
            />
            <Reveal stagger>
              {VALUES.map((v) => (
                <div key={v.title} className="border-t py-8 md:py-10">
                  <h3 className="font-display text-3xl md:text-4xl">{v.title}</h3>
                  <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="shell pb-[clamp(5rem,11vw,10rem)]">
        <SplitHeading lines={["The hands *behind* *it*"]} className="text-section mb-12 md:mb-20" />
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-3 lg:gap-x-10">
          {TEAM.map((m, i) => (
            <figure key={m.name} className={i === 1 ? "group sm:mt-20" : "group"}>
              <RevealImage
                id={m.image}
                alt={`Portrait of ${m.name}`}
                sizes="(min-width: 640px) 31vw, 92vw"
                className="aspect-3/4"
                imgClassName="grayscale transition-[filter] duration-1000 group-hover:grayscale-0"
              />
              <figcaption className="mt-5">
                <p className="font-display text-2xl">{m.name}</p>
                <p className="mt-1 text-muted-foreground">{m.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}

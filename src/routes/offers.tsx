import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Reveal, RevealImage, SplitHeading } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { Countdown } from "@/components/site/countdown";
import { Coupon } from "@/components/site/coupon";
import { WhatsAppIcon } from "@/components/site/icons";
import { ProductGrid } from "@/components/site/products";
import { Button } from "@/components/ui/button";
import { OFFERS } from "@/data/content";
import { COMBOS, PRODUCTS } from "@/data/products";
import { pageHead } from "@/lib/head";
import { formatPrice, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/offers")({
  head: () =>
    pageHead(
      "Offers | Velvet Threads",
      "Flat 50% off hoodies, buy 2 get 1 free, and an extra 20% off your first order with code FIRST20. Plus combo deals.",
    ),
  component: Offers,
});

function Offers() {
  return (
    <>
      <section className="gold-flow text-primary-foreground">
        <div className="shell flex min-h-[78svh] flex-col justify-end gap-12 pt-36 pb-14 md:pb-20 lg:flex-row lg:items-end lg:justify-between">
          <SplitHeading
            as="h1"
            by="char"
            lines={["Take more", "*home*"]}
            accentClassName="italic"
            className="text-[clamp(3.8rem,12vw,13rem)] leading-[0.9] font-medium tracking-[-0.045em]"
          />
          <Reveal from="right" className="shrink-0">
            <p className="mb-5 font-medium">These offers end in</p>
            <Countdown />
          </Reveal>
        </div>
      </section>

      <section aria-label="Offers in detail" className="shell section-y">
        {OFFERS.map((o, i) => (
          <Reveal key={o.id} from={i % 2 ? "right" : "left"}>
            <article className="group grid items-center gap-6 border-b py-12 transition-colors duration-700 hover:border-primary md:grid-cols-[1.1fr_1.4fr_auto] md:gap-12 md:py-16">
              <p
                aria-hidden
                className="font-display text-[clamp(6rem,14vw,14rem)] leading-[0.8] font-medium tracking-[-0.06em] text-primary transition-[translate] duration-700 ease-lux md:group-hover:translate-x-4"
              >
                {o.figure}
              </p>
              <div>
                <h2 className="font-display text-3xl leading-tight md:text-4xl">{o.title}</h2>
                <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{o.detail}</p>
                {"code" in o && (
                  <div className="mt-6 max-w-xs">
                    <Coupon code={o.code} />
                  </div>
                )}
              </div>
              <Magnetic className="justify-self-start">
                <Button asChild variant="whatsapp" size="xl">
                  <a href={whatsappLink(o.message)} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon /> Claim offer
                  </a>
                </Button>
              </Magnetic>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="border-y bg-card">
        <div className="shell section-y">
          <SplitHeading lines={["Combo *deals*"]} className="text-section mb-12 md:mb-20" />
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-3 lg:gap-x-14">
            {COMBOS.map((c) => {
              const items = c.productIds.flatMap((id) => PRODUCTS.find((p) => p.id === id) ?? []);
              const separate = items.reduce((sum, p) => sum + p.price, 0);
              return (
                <article key={c.id} className="group flex flex-col">
                  <div className="relative grid grid-cols-2 gap-1.5">
                    {items.map((p) => (
                      <RevealImage
                        key={p.id}
                        id={p.image}
                        alt={p.alt}
                        widths={[320, 520, 800]}
                        sizes="(min-width: 768px) 16vw, 46vw"
                        className="aspect-2/3"
                        imgClassName="transition-[scale] duration-1000 ease-lux group-hover:scale-108"
                      />
                    ))}
                    <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-primary text-primary-foreground transition-[rotate] duration-700 ease-lux group-hover:rotate-180">
                      <Plus className="size-5" aria-hidden />
                    </span>
                  </div>
                  <h3 className="font-display mt-6 text-3xl">{c.name}</h3>
                  <p className="mt-2 text-muted-foreground">{c.note}</p>
                  <p className="mt-1 text-muted-foreground">
                    {items.map((p) => p.name).join(" + ")}
                  </p>
                  <p className="mt-5 mb-6 flex flex-wrap items-baseline gap-x-3">
                    <span className="text-2xl font-semibold text-primary tabular-nums">
                      {formatPrice(c.price)}
                    </span>
                    <s className="text-muted-foreground tabular-nums">{formatPrice(separate)}</s>
                    <span className="text-sm">Save {formatPrice(separate - c.price)}</span>
                  </p>
                  <Button asChild variant="line" className="mt-auto h-12">
                    <a
                      href={whatsappLink(
                        `Hi Velvet Threads, I would like the ${c.name} combo (${formatPrice(c.price)}).`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Order this combo
                    </a>
                  </Button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="shell section-y">
        <SplitHeading
          lines={["Everything *marked* *down*"]}
          className="text-section mb-12 md:mb-20"
        />
        <ProductGrid filter={(p) => p.oldPrice > p.price} skeletons={12} showDiscount />
      </section>
    </>
  );
}

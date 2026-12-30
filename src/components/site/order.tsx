import { Phone } from "lucide-react";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal, SplitHeading, Thread } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { SITE, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/** The site's main call to action, shown before the footer on every page. */
export function OrderSection() {
  return (
    <section id="order" className="relative overflow-hidden border-t bg-card">
      <Thread
        viewBox="0 0 1440 700"
        d="M-20 520 C220 380 300 660 560 560 S820 90 1080 170 S1300 420 1470 210"
        className="absolute inset-0 opacity-40"
      />
      <div className="shell section-y relative text-center">
        <SplitHeading
          lines={["Want to Order?", "Call / *WhatsApp* *Us*"]}
          className="text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.05] tracking-tight"
        />
        <Reveal className="mt-6 md:mt-8">
          <a
            href={SITE.phoneHref}
            className="font-display block text-[clamp(2.4rem,12.8vw,13rem)] leading-none font-medium tracking-[-0.045em] whitespace-nowrap text-primary transition-colors duration-500 hover:text-foreground"
          >
            {SITE.phoneDisplay}
          </a>
        </Reveal>
        <Reveal
          delay={0.1}
          className="mx-auto mt-8 max-w-md text-base leading-relaxed text-muted-foreground md:mt-10"
        >
          <p>
            Tell us the piece and your size. We confirm stock, price and delivery with you directly.
          </p>
        </Reveal>
        <Reveal
          delay={0.2}
          className="mt-8 flex flex-col justify-center gap-4 sm:flex-row md:mt-10"
        >
          <Magnetic className="w-full sm:w-auto">
            <Button asChild variant="gold" size="xl" className="w-full sm:min-w-60">
              <a href={SITE.phoneHref}>
                <Phone /> Call to Order
              </a>
            </Button>
          </Magnetic>
          <Magnetic className="w-full sm:w-auto">
            <Button asChild variant="whatsapp" size="xl" className="w-full sm:min-w-60">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Order on WhatsApp
              </a>
            </Button>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}

/** Pulsing WhatsApp button on every page, plus the call/WhatsApp bar on phones. */
export function OrderDock() {
  return (
    <aside aria-label="Quick order">
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground transition-transform duration-500 ease-lux hover:scale-110 md:right-7 md:bottom-7 md:size-16"
      >
        <span className="pulse-ring absolute inset-0 -z-10 rounded-full bg-whatsapp" />
        <span className="pulse-ring absolute inset-0 -z-10 rounded-full bg-whatsapp [animation-delay:1.1s]" />
        <WhatsAppIcon className="size-7 md:size-8" />
      </a>
      <div className="glass fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-x-0 border-b-0 p-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] md:hidden">
        <Button asChild variant="gold" className="h-12 font-semibold">
          <a href={SITE.phoneHref}>
            <Phone /> Call Now
          </a>
        </Button>
        <Button asChild variant="whatsapp" className="h-12 font-semibold">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> WhatsApp
          </a>
        </Button>
      </div>
    </aside>
  );
}

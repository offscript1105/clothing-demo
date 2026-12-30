import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal, SplitHeading } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/head";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact | Velvet Threads",
      `Call or WhatsApp Velvet Threads on ${SITE.phoneDisplay}, email us, or visit the studio in Bandra West, Mumbai.`,
    ),
  component: Contact,
});

function InfoCard({
  Icon,
  title,
  children,
}: {
  Icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="group h-full border bg-card p-7 transition-[translate,border-color,box-shadow] duration-700 ease-lux hover:-translate-y-2 hover:border-primary hover:shadow-gold md:p-9">
        <Icon
          strokeWidth={1.2}
          className="size-9 text-primary transition-transform duration-700 ease-lux group-hover:scale-115 group-hover:-rotate-8"
        />
        <h2 className="font-display mt-8 mb-3 text-2xl">{title}</h2>
        <div className="leading-relaxed text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address.slice(1).join(", "))}`;

/** Drawn stand-in for a live map. */
function MapPlaceholder() {
  return (
    <div className="relative isolate h-[26rem] overflow-hidden border-y bg-card md:h-[36rem]">
      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 -z-10 size-full"
        fill="none"
        aria-hidden
      >
        <path
          d="M0 0 H330 C280 120 390 210 320 330 S250 500 340 600 H0Z"
          fill="var(--background)"
        />
        <g stroke="var(--foreground)" strokeOpacity=".13" strokeWidth="2">
          <path d="M420 0 L520 600 M620 0 L690 600 M880 0 L860 600 M1040 0 L1090 600 M1250 0 L1210 600 M360 90 L1440 40 M340 210 L1440 190 M330 440 L1440 470 M320 540 L1440 570" />
          <path
            strokeOpacity=".07"
            d="M470 0 L590 600 M740 0 L770 600 M960 0 L980 600 M1150 0 L1150 600 M1350 0 L1320 600 M350 150 L1440 115 M330 270 L1440 265 M330 390 L1440 400"
          />
        </g>
        <path
          d="M790 0 C770 180 740 260 720 330 S650 500 640 600"
          stroke="var(--primary)"
          strokeOpacity=".65"
          strokeWidth="5"
        />
        <path
          d="M330 330 C560 300 900 350 1440 320"
          stroke="var(--foreground)"
          strokeOpacity=".28"
          strokeWidth="5"
        />
      </svg>
      <div className="absolute top-[42%] left-1/2 md:top-[55%] -translate-x-1/2 -translate-y-full text-center">
        <span className="relative mx-auto grid size-16 place-items-center rounded-full bg-primary text-primary-foreground">
          <span className="pulse-ring absolute inset-0 -z-10 rounded-full bg-primary" />
          <MapPin className="size-7" />
        </span>
      </div>
      <div className="shell absolute inset-x-0 bottom-6 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between md:bottom-10">
        <address className="glass p-5 leading-relaxed not-italic">
          {SITE.address.map((l) => (
            <span key={l} className="block first:font-semibold">
              {l}
            </span>
          ))}
        </address>
        <Magnetic>
          <Button asChild variant="gold" size="xl">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
          </Button>
        </Magnetic>
      </div>
    </div>
  );
}

function Contact() {
  const link =
    "text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline";
  return (
    <>
      <section className="shell pt-40 pb-16 md:pt-52 md:pb-24">
        <SplitHeading
          as="h1"
          by="char"
          lines={["Come say", "*hello*"]}
          className="text-[clamp(3.8rem,13vw,14rem)] leading-[0.9] font-medium tracking-[-0.045em]"
          lineClassName={(i) => (i ? "md:ml-[1.1em]" : "")}
        />
      </section>
      <section aria-label="Contact details" className="shell pb-20 md:pb-28">
        <Reveal stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <InfoCard Icon={Phone} title="Phone and WhatsApp">
            <a href={SITE.phoneHref} className={link}>
              {SITE.phoneDisplay}
            </a>
            <p>The fastest way to order.</p>
          </InfoCard>
          <InfoCard Icon={Mail} title="Email">
            <a href={`mailto:${SITE.email}`} className={link}>
              {SITE.email}
            </a>
            <p>For anything that can wait a little.</p>
          </InfoCard>
          <InfoCard Icon={MapPin} title="Address">
            {SITE.address.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </InfoCard>
          <InfoCard Icon={Clock} title="Timing">
            {SITE.hours.map((h) => (
              <p key={h.days} className="mb-2">
                {h.days}
                <span className="block text-foreground">{h.time}</span>
              </p>
            ))}
          </InfoCard>
        </Reveal>
      </section>
      <Reveal>
        <MapPlaceholder />
      </Reveal>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { Reveal, RevealImage, SplitHeading } from "@/components/motion/reveal";
import { pageHead } from "@/lib/head";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/enquiry")({
  validateSearch: z.object({ product: z.string().optional().catch(undefined) }),
  head: () =>
    pageHead(
      "Enquiry | Velvet Threads",
      "Ask about a piece, a size or an order. Leave your number and Velvet Threads will call you back.",
    ),
  component: Enquiry,
});

function Enquiry() {
  const { product } = Route.useSearch();
  return (
    <section className="grid lg:min-h-svh lg:grid-cols-[0.8fr_1fr]">
      <div className="relative h-[52svh] lg:h-auto">
        <RevealImage
          id="1614495039153-e9cd13240469"
          alt="Man in a black knit leaning in warm low light"
          widths={[640, 1000, 1500]}
          sizes="(min-width: 1024px) 45vw, 100vw"
          eager
          className="absolute inset-0 lg:sticky lg:top-0 lg:h-svh"
          imgClassName="object-[50%_20%]"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background to-transparent to-55% lg:bg-linear-to-l lg:to-30%" />
      </div>
      <div className="px-[clamp(1.25rem,4vw,4rem)] pb-20 lg:flex lg:flex-col lg:justify-center lg:pt-32 lg:pb-24">
        <SplitHeading
          as="h1"
          lines={["Ask us", "*anything*"]}
          className="relative -mt-16 text-[clamp(3.4rem,8vw,8rem)] leading-[0.95] font-medium tracking-[-0.04em] lg:mt-0"
        />
        <Reveal delay={0.2} className="mt-6 mb-10 max-w-md leading-relaxed text-muted-foreground">
          <p>
            Leave your details and we will call you back. In a hurry? Ring{" "}
            <a
              href={SITE.phoneHref}
              className="whitespace-nowrap text-primary underline-offset-4 hover:underline"
            >
              {SITE.phoneDisplay}
            </a>
            .
          </p>
        </Reveal>
        <Reveal delay={0.3} className="max-w-2xl">
          <EnquiryForm {...(product ? { initialProduct: product } : {})} />
        </Reveal>
      </div>
    </section>
  );
}

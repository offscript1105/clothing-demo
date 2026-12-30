import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/hero";
import {
  Collection,
  InstagramStrip,
  Marquee,
  OffersBanner,
  Testimonials,
  WhyUs,
} from "@/components/home/sections";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Velvet Threads | Streetwear with a luxury finish",
      "Limited drops of hoodies, jackets, sneakers and oversized shirts. Free delivery, cash on delivery, and ordering by phone or WhatsApp.",
    ),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Collection />
      <OffersBanner />
      <WhyUs />
      <Testimonials />
      <InstagramStrip />
    </>
  );
}

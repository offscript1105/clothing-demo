import { useQuery } from "@tanstack/react-query";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { PointerEvent } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { discountPercent, type Product } from "@/data/products";
import { productsQuery } from "@/lib/products";
import { formatPrice, unsplash, unsplashSet, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./icons";

const TAG_STYLE: Record<Product["tag"], string> = {
  NEW: "bg-foreground text-background",
  HOT: "bg-background text-primary border border-primary/60",
  "50% OFF": "bg-primary text-primary-foreground",
};

export function ProductCard({
  product,
  showDiscount = false,
}: {
  product: Product;
  showDiscount?: boolean;
}) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const spring = { stiffness: 170, damping: 18 };
  const rotateX = useSpring(useTransform(y, [0, 1], [11, -11]), spring);
  const rotateY = useSpring(useTransform(x, [0, 1], [-13, 13]), spring);
  const gx = useTransform(x, (v) => `${v * 100}%`);
  const gy = useTransform(y, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, oklch(0.8867 0.104 94.08 / 30%), transparent 55%)`;

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <article
      className="group perspective-[1000px]"
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      data-cursor
    >
      <motion.div style={{ rotateX, rotateY }} className="transform-3d">
        <div className="relative aspect-4/5 overflow-hidden bg-card transition-shadow duration-700 group-hover:shadow-gold">
          <img
            src={unsplash(product.image, 600, 1.25)}
            srcSet={unsplashSet(product.image, [320, 600, 900], 1.25)}
            sizes="(min-width: 1024px) 23vw, (min-width: 640px) 32vw, 46vw"
            width={600}
            height={750}
            loading="lazy"
            alt={product.alt}
            className="size-full object-cover transition-transform duration-1000 ease-lux group-hover:scale-112"
          />
          <motion.div
            aria-hidden
            style={{ background: glare }}
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span
            className={cn(
              "absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold",
              TAG_STYLE[product.tag],
            )}
          >
            {showDiscount ? `${discountPercent(product)}% OFF` : product.tag}
          </span>
          <div className="absolute inset-x-2 bottom-2 translate-y-[130%] transition-transform duration-600 ease-lux group-focus-within:translate-y-0 group-hover:translate-y-0 touch:translate-y-0 sm:inset-x-3 sm:bottom-3">
            <Button
              asChild
              variant="whatsapp"
              className="h-11 w-full px-2 text-xs font-semibold sm:text-sm"
            >
              <a
                href={whatsappLink(
                  `Hi Velvet Threads, I would like to order the ${product.name} (${formatPrice(product.price)}). My size is: `,
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Order ${product.name} on WhatsApp`}
              >
                <WhatsAppIcon /> Order on WhatsApp
              </a>
            </Button>
          </div>
        </div>
        <div className="mt-4 translate-z-8">
          <h3 className="font-display text-lg leading-tight sm:text-xl">{product.name}</h3>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
            <span className="text-lg font-semibold text-primary tabular-nums">
              {formatPrice(product.price)}
            </span>
            <s className="text-sm text-muted-foreground tabular-nums">
              <span className="sr-only">Was </span>
              {formatPrice(product.oldPrice)}
            </s>
          </p>
        </div>
      </motion.div>
    </article>
  );
}

const GRID =
  "grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-14";

export function ProductGrid({
  filter,
  skeletons,
  showDiscount,
}: {
  filter: (p: Product) => boolean;
  skeletons: number;
  showDiscount?: boolean;
}) {
  const { data, isError, refetch } = useQuery(productsQuery);

  if (isError)
    return (
      <div className="py-16 text-center">
        <p className="mb-6 text-muted-foreground">The collection did not load.</p>
        <Button variant="line" size="xl" onClick={() => void refetch()}>
          Try again
        </Button>
      </div>
    );
  if (!data)
    return (
      <div className={GRID} role="status" aria-label="Loading products">
        {Array.from({ length: skeletons }, (_, i) => (
          <div key={i}>
            <Skeleton className="aspect-4/5 bg-secondary" />
            <Skeleton className="mt-4 h-6 w-3/4 bg-secondary" />
            <Skeleton className="mt-3 h-6 w-1/2 bg-secondary" />
          </div>
        ))}
      </div>
    );
  return (
    <Reveal stagger className={GRID}>
      {data.filter(filter).map((p) => (
        <ProductCard key={p.id} product={p} showDiscount={!!showDiscount} />
      ))}
    </Reveal>
  );
}

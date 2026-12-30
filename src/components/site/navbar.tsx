import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import { getLenis, scrollToId } from "@/lib/smooth-scroll";
import { NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Monogram } from "./icons";

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) setHidden(false);
      else if (Math.abs(y - last) < 6) return;
      else setHidden(y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) getLenis()?.stop();
    else getLenis()?.start();
  };

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5"
      initial={false}
      animate={{ y: hidden && !open ? "-120%" : "0%" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onFocusCapture={() => setHidden(false)}
    >
      <nav
        aria-label="Main"
        className="glass mx-auto grid h-16 max-w-[88rem] grid-cols-[1fr_auto] items-center rounded-sm pr-2.5 pl-4 md:grid-cols-[1fr_auto_1fr] md:pl-6"
      >
        <Link
          to="/"
          aria-label="Velvet Threads home"
          className="group flex items-center gap-3 justify-self-start"
        >
          <Monogram className="size-8 transition-transform duration-700 ease-lux group-hover:rotate-[360deg]" />
          <span className="font-display text-lg leading-none tracking-tight">Velvet Threads</span>
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                activeOptions={{ exact: true }}
                className="group relative block py-2 text-sm text-foreground/75 transition-colors hover:text-foreground data-[status=active]:text-primary"
              >
                {l.label}
                <span className="absolute inset-x-0 bottom-1 h-px origin-right scale-x-0 bg-primary transition-transform duration-500 ease-lux group-hover:origin-left group-hover:scale-x-100 group-data-[status=active]:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 justify-self-end">
          <Magnetic>
            <Button
              variant="gold"
              className="h-11 px-5 font-semibold"
              onClick={() => scrollToId("order")}
            >
              Order Now
            </Button>
          </Magnetic>
          <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Trigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                className="size-11 hover:bg-foreground/10 hover:text-foreground md:hidden [&_svg]:size-6"
              >
                <Menu />
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-0 z-70 flex flex-col bg-background px-6 pt-5 pb-10 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in"
              >
                <div className="flex items-center justify-between">
                  <Dialog.Title className="font-display text-lg">Menu</Dialog.Title>
                  <Dialog.Close asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Close menu"
                      className="size-11 hover:bg-foreground/10 hover:text-foreground [&_svg]:size-6"
                    >
                      <X />
                    </Button>
                  </Dialog.Close>
                </div>
                <ul className="my-auto">
                  {NAV_LINKS.map((l, i) => (
                    <motion.li
                      key={l.to}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.08 + i * 0.06,
                        duration: 0.7,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        to={l.to}
                        activeOptions={{ exact: true }}
                        onClick={() => onOpenChange(false)}
                        className={cn(
                          "font-display block border-b py-3 text-5xl tracking-tight",
                          "data-[status=active]:italic data-[status=active]:text-primary",
                        )}
                      >
                        {l.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <a href={SITE.phoneHref} className="font-display text-2xl text-primary">
                  {SITE.phoneDisplay}
                </a>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </nav>
    </motion.header>
  );
}

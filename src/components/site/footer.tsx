import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Facebook, Instagram, Youtube } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { newsletterSchema } from "@/lib/enquiry-schema";
import { joinNewsletter } from "@/lib/enquiry.functions";
import { NAV_LINKS, SITE, whatsappLink } from "@/lib/site";
import { Monogram } from "./icons";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/", Icon: Facebook },
  { label: "YouTube", href: "https://www.youtube.com/", Icon: Youtube },
];
const linkClass =
  "inline-block py-1.5 text-muted-foreground transition-[color,translate] duration-300 hover:translate-x-1.5 hover:text-primary";

function Newsletter() {
  const [error, setError] = useState("");
  const join = useServerFn(joinNewsletter);
  const signup = useMutation({
    mutationFn: join,
    onSuccess: ({ ok }) => setError(ok ? "" : "That did not save. Please try again."),
    onError: () => setError("That did not save. Please try again."),
  });
  const done = signup.data?.ok === true;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const parsed = newsletterSchema.safeParse({
      email: form.get("email"),
      website: form.get("website"),
    });
    if (!parsed.success)
      return setError(parsed.error.issues[0]?.message ?? "Enter a valid email address");
    setError("");
    signup.mutate({ data: parsed.data });
  };

  if (done)
    return (
      <p role="status" className="font-display text-xl text-primary">
        You are on the list.
      </p>
    );
  return (
    <form onSubmit={onSubmit} noValidate>
      <p className="text-muted-foreground">New drops and private offers, by email.</p>
      <div className="mt-4 flex border-b border-input transition-colors focus-within:border-primary">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Your email"
          aria-invalid={!!error}
          aria-describedby="newsletter-error"
          className="h-12 min-w-0 flex-1 bg-transparent text-base outline-hidden placeholder:text-muted-foreground"
        />
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="hidden"
          defaultValue=""
        />
        <Button
          type="submit"
          variant="ghost"
          size="icon"
          aria-label="Sign up"
          disabled={signup.isPending}
          className="size-12 text-primary hover:bg-transparent hover:text-foreground [&_svg]:size-5"
        >
          <ArrowRight />
        </Button>
      </div>
      <p id="newsletter-error" role="alert" className="mt-2 min-h-5 text-sm text-destructive">
        {error}
      </p>
    </form>
  );
}

export function Footer() {
  return (
    <footer className="overflow-hidden border-t pb-24 md:pb-0">
      <Reveal
        stagger
        className="shell grid gap-12 py-16 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.3fr] lg:gap-16 lg:py-24"
      >
        <div>
          <Monogram className="size-12" />
          <p className="mt-5 max-w-xs leading-relaxed text-muted-foreground">
            Streetwear weight, luxury finish. Designed in Mumbai and delivered free.
          </p>
          <ul className="mt-6 flex gap-3">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <Magnetic strength={0.5}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="group grid size-11 place-items-center rounded-full border transition-colors duration-500 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    <Icon className="size-[1.1rem] transition-transform duration-500 ease-lux group-hover:scale-110 group-hover:-rotate-12" />
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Quick links">
          <h2 className="font-display mb-4 text-xl">Quick Links</h2>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display mb-4 text-xl">Customer Care</h2>
          <ul>
            <li>
              <a href={SITE.phoneHref} className={linkClass}>
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink("Hi Velvet Threads, I need help with an order.")}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Help with an order
              </a>
            </li>
            <li>
              <a
                href={whatsappLink(
                  "Hi Velvet Threads, I would like to return or exchange a piece.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Returns and exchanges
              </a>
            </li>
            <li>
              <Link to="/enquiry" className={linkClass}>
                Size and fit advice
              </Link>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={linkClass}>
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display mb-4 text-xl">Newsletter</h2>
          <Newsletter />
        </div>
      </Reveal>
      <div className="shell">
        <p className="border-t py-6 text-sm text-muted-foreground">
          © 2026 Velvet Threads. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

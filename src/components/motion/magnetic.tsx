import { useRef, type PointerEvent, type ReactNode } from "react";
import { gsap, useMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Pulls its content towards the pointer. */
export function Magnetic({
  children,
  strength = 0.32,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = useRef<((x: number, y: number) => void) | null>(null);
  useMotion(() => {
    const x = gsap.quickTo(ref.current, "x", { duration: 0.9, ease: "elastic.out(1, 0.4)" });
    const y = gsap.quickTo(ref.current, "y", { duration: 0.9, ease: "elastic.out(1, 0.4)" });
    move.current = (dx, dy) => {
      x(dx);
      y(dy);
    };
  }, ref);
  const onPointerMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    move.current?.(
      (e.clientX - r.left - r.width / 2) * strength,
      (e.clientY - r.top - r.height / 2) * strength,
    );
  };
  return (
    <span
      className={cn("inline-block", className)}
      onPointerMove={onPointerMove}
      onPointerLeave={() => move.current?.(0, 0)}
    >
      <span ref={ref} className="block">
        {children}
      </span>
    </span>
  );
}

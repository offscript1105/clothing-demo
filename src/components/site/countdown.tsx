import { useEffect, useState } from "react";
import { OFFER_DAYS, resolveDeadline, splitDuration } from "@/lib/countdown";
import { cn } from "@/lib/utils";

const KEY = "velvet-offer-ends";

function readDeadline() {
  const now = Date.now();
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(KEY);
  } catch {
    /* storage blocked: count down from now */
  }
  const end = resolveDeadline(stored, now);
  try {
    localStorage.setItem(KEY, String(end));
  } catch {
    /* storage blocked */
  }
  return end;
}

export function Countdown({ className }: { className?: string }) {
  const [left, setLeft] = useState(OFFER_DAYS * 86_400_000);
  useEffect(() => {
    let end = readDeadline();
    const tick = () => {
      if (Date.now() >= end) end = readDeadline();
      setLeft(end - Date.now());
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div
      role="timer"
      aria-label="Time left on these offers"
      className={cn("flex gap-5 sm:gap-8", className)}
    >
      {Object.entries(splitDuration(left)).map(([unit, value]) => (
        <div key={unit}>
          <div className="font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-none font-medium">
            {String(value).padStart(2, "0")}
          </div>
          <div className="mt-2 text-sm">{unit}</div>
        </div>
      ))}
    </div>
  );
}

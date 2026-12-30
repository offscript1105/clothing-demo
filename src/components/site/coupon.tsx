import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export function Coupon({ code }: { code: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const id = setTimeout(() => setState("idle"), 2200);
    return () => clearTimeout(id);
  }, [state]);
  const copy = () =>
    navigator.clipboard.writeText(code).then(
      () => setState("copied"),
      () => setState("failed"),
    );
  return (
    <button
      type="button"
      onClick={() => void copy()}
      className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 border border-dashed border-primary px-4 text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
    >
      <span className="font-semibold">Code: {code}</span>
      <span aria-live="polite" className="flex items-center gap-2 text-sm">
        {state === "copied" ? "Copied" : state === "failed" ? "Select to copy" : "Copy"}
        {state === "copied" ? <Check className="size-4" /> : <Copy className="size-4" />}
      </span>
    </button>
  );
}

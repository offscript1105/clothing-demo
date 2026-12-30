import { describe, expect, it } from "vitest";
import { COMBOS, PRODUCTS } from "@/data/products";
import { resolveDeadline, splitDuration } from "@/lib/countdown";
import { enquirySchema } from "@/lib/enquiry-schema";
import { SITE, whatsappLink } from "@/lib/site";

const valid = {
  name: "Asha",
  phone: "+91 98765 43210",
  email: "asha@example.com",
  product: "Rust Bomber Jacket",
  size: "M",
  message: "Is it in stock?",
  website: "",
};

describe("shop rules", () => {
  it("sells every hoodie at exactly half price", () => {
    const hoodies = PRODUCTS.filter((p) => p.category === "Hoodie");
    expect(hoodies.length).toBeGreaterThan(0);
    for (const h of hoodies) expect(h.price * 2).toBe(h.oldPrice);
  });
  it("prices every combo below its pieces bought separately", () => {
    for (const c of COMBOS) {
      const parts = c.productIds.map((id) => PRODUCTS.find((p) => p.id === id)?.price ?? 0);
      expect(parts).not.toContain(0);
      expect(c.price).toBeLessThan(parts.reduce((a, b) => a + b, 0));
    }
  });
  it("ends the offer in two days and keeps a running deadline", () => {
    const now = 1_000_000_000_000;
    const end = resolveDeadline(null, now);
    expect(splitDuration(end - now)).toEqual({ days: 2, hours: 0, minutes: 0, seconds: 0 });
    expect(resolveDeadline(String(end), now + 5000)).toBe(end);
  });
  it("validates the enquiry form", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
    for (const bad of [
      { phone: "12345" },
      { email: "nope" },
      { name: "" },
      { product: "" },
      { size: "" },
      { message: "" },
    ])
      expect(enquirySchema.safeParse({ ...valid, ...bad }).success).toBe(false);
  });
  it("sends WhatsApp orders to the shop number", () => {
    expect(SITE.phoneDisplay).toBe("1234567890");
    expect(SITE.phoneHref).toBe("tel:+911234567890");
    expect(whatsappLink("Hi & bye")).toBe("https://wa.me/911234567890?text=Hi%20%26%20bye");
  });
});

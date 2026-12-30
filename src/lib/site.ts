/** Contact details and shop-wide helpers. Change the business details here only. */
export const SITE = {
  name: "Velvet Threads",
  phoneDisplay: "1234567890",
  phoneHref: "tel:+911234567890",
  whatsappNumber: "911234567890",
  email: "hello@velvetthreads.in",
  address: ["Velvet Threads Studio", "Linking Road, Bandra West", "Mumbai 400050"],
  hours: [
    { days: "Monday to Saturday", time: "10 am to 9 pm" },
    { days: "Sunday", time: "11 am to 7 pm" },
  ],
} as const;

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/offers", label: "Offers" },
  { to: "/enquiry", label: "Enquiry" },
  { to: "/contact", label: "Contact" },
] as const;

export function whatsappLink(message = "Hi Velvet Threads, I would like to place an order.") {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
export const formatPrice = (value: number) => rupees.format(value);

export function unsplash(id: string, width: number, ratio?: number) {
  return `/images/${id}.jpg`;
}
export function unsplashSet(id: string, widths: number[], ratio?: number) {
  return widths.map((w) => `${unsplash(id, w, ratio)} ${w}w`).join(", ");
}

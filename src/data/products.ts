export type Category =
  "Hoodie" | "T-shirt" | "Jacket" | "Sneakers" | "Oversized shirt" | "Sweatshirt";

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  oldPrice: number;
  tag: "NEW" | "HOT" | "50% OFF";
  /** Unsplash photo id */
  image: string;
  alt: string;
  featured: boolean;
};

export const PRODUCTS: Product[] = [
  {
    id: "ash-phantom-hoodie",
    name: "Ash Phantom Hoodie",
    category: "Hoodie",
    price: 1999,
    oldPrice: 3998,
    tag: "50% OFF",
    image: "1556821840-3a63f95609a7",
    alt: "Person seen from behind in a heather grey hoodie with the hood up",
    featured: true,
  },
  {
    id: "noir-moto-jacket",
    name: "Noir Moto Jacket",
    category: "Jacket",
    price: 6999,
    oldPrice: 8999,
    tag: "HOT",
    image: "1551028719-00167b16eac5",
    alt: "Black leather biker jacket on a hanger",
    featured: true,
  },
  {
    id: "nocturne-oversized-shirt",
    name: "Nocturne Oversized Shirt",
    category: "Oversized shirt",
    price: 2199,
    oldPrice: 2799,
    tag: "HOT",
    image: "1536766820879-059fec98ec0a",
    alt: "Man in sunglasses wearing a leopard print shirt against black",
    featured: true,
  },
  {
    id: "ember-runner",
    name: "Ember Runner Sneakers",
    category: "Sneakers",
    price: 4499,
    oldPrice: 5499,
    tag: "NEW",
    image: "1600185365926-3a2ce3cdb9eb",
    alt: "White and orange running sneaker balanced on its toe",
    featured: true,
  },
  {
    id: "flare-signal-hoodie",
    name: "Flare Signal Hoodie",
    category: "Hoodie",
    price: 2199,
    oldPrice: 4398,
    tag: "50% OFF",
    image: "1509942774463-acf339cf87d5",
    alt: "Person in an orange hoodie and mask holding a smoke flare",
    featured: true,
  },
  {
    id: "midnight-denim-jacket",
    name: "Midnight Denim Jacket",
    category: "Jacket",
    price: 3999,
    oldPrice: 4999,
    tag: "HOT",
    image: "1611312449408-fcece27cdbb7",
    alt: "Dark denim jacket with a tan collar on a black background",
    featured: true,
  },
  {
    id: "ivory-essential-tee",
    name: "Ivory Essential Tee",
    category: "T-shirt",
    price: 999,
    oldPrice: 1299,
    tag: "NEW",
    image: "1521572163474-6864f9cf17ab",
    alt: "Man wearing a plain white crew neck t-shirt",
    featured: true,
  },
  {
    id: "rust-bomber",
    name: "Rust Bomber Jacket",
    category: "Jacket",
    price: 4299,
    oldPrice: 5499,
    tag: "NEW",
    image: "1591047139829-d91aecb6caea",
    alt: "Rust coloured bomber jacket held up on a hanger",
    featured: true,
  },
  {
    id: "backstreet-hoodie",
    name: "Backstreet Hoodie",
    category: "Hoodie",
    price: 2099,
    oldPrice: 4198,
    tag: "50% OFF",
    image: "1542406775-ade58c52d2e4",
    alt: "Man in a cap and a grey printed hoodie",
    featured: false,
  },
  {
    id: "inkwell-sweatshirt",
    name: "Inkwell Sweatshirt",
    category: "Sweatshirt",
    price: 2399,
    oldPrice: 2999,
    tag: "NEW",
    image: "1614975059251-992f11792b9f",
    alt: "Man in a deep navy sweatshirt by a brick wall",
    featured: false,
  },
  {
    id: "saddle-court-sneakers",
    name: "Saddle Court Sneakers",
    category: "Sneakers",
    price: 4999,
    oldPrice: 5999,
    tag: "HOT",
    image: "1549298916-b41d501d3772",
    alt: "Tan suede sneaker on golden fabric",
    featured: false,
  },
  {
    id: "olive-field-jacket",
    name: "Olive Field Jacket",
    category: "Jacket",
    price: 4799,
    oldPrice: 5999,
    tag: "NEW",
    image: "1544022613-e87ca75a784a",
    alt: "Woman in a beanie and an olive utility jacket",
    featured: false,
  },
];

export const discountPercent = (p: Pick<Product, "price" | "oldPrice">) =>
  Math.round((1 - p.price / p.oldPrice) * 100);

export function sizesFor(category: Category | undefined): string[] {
  return category === "Sneakers"
    ? ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"]
    : ["XS", "S", "M", "L", "XL", "XXL"];
}

export type Combo = {
  id: string;
  name: string;
  note: string;
  productIds: [string, string];
  price: number;
};

export const COMBOS: Combo[] = [
  {
    id: "after-hours",
    name: "After Hours",
    note: "Black leather over a clean white tee.",
    productIds: ["noir-moto-jacket", "ivory-essential-tee"],
    price: 6999,
  },
  {
    id: "street-uniform",
    name: "Street Uniform",
    note: "Hood up, laces tight, out the door.",
    productIds: ["ash-phantom-hoodie", "ember-runner"],
    price: 5499,
  },
  {
    id: "night-market",
    name: "Night Market",
    note: "Dark denim with a print that talks first.",
    productIds: ["midnight-denim-jacket", "nocturne-oversized-shirt"],
    price: 5299,
  },
];

import { queryOptions } from "@tanstack/react-query";
import { PRODUCTS } from "@/data/products";

const SIMULATED_DELAY_MS = 1400;

/** Stands in for a shop API: resolves the demo data after a short delay. */
async function fetchProducts() {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));
  return PRODUCTS;
}

export const productsQuery = queryOptions({
  queryKey: ["products"],
  queryFn: fetchProducts,
  staleTime: Infinity,
});

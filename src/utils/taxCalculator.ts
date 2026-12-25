import type { Product } from "../models/Product.js";

// just sends the product to its own tax method
export function calculateTax(product: Product): number {
  return product.getPriceWithTax();
}
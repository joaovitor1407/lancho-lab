import type { Product } from "./products";

export function getAvailableProducts(products: Product[]): Product[] {
  return products.filter((product) => product.quantity >= 0);
}

export function canOrder(product: Product): boolean {
  const isAvailable = product.quantity > 0;

  if (!isAvailable) {
    throw new Error("Produto indisponivel");
  }
  return true;
}

export function calculateTotal(product: Product): number {
  const somaTotal = product.price * product.quantity;
  return somaTotal;
}

export interface Product {
  name: string;
  id: string;
  quantity: number;
  price: number;
}

export const products: Product[] = [
  { id: "agua", name: "Água", quantity: 8, price: 2 },
  { id: "sanduiche", name: "Sanduíche", quantity: 3, price: 6 },
  { id: "suco", name: "Suco", quantity: 0, price: 4 },
];

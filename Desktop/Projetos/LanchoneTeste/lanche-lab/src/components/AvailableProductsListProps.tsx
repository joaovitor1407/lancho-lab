import type { Product } from "../products";

interface AvailableProductsListProps {
  produtos: Product[];
}
export function AvailableProductsList({
  produtos,
}: AvailableProductsListProps) {
  if (produtos.length === 0) return <p>Nenhum Produto Disponível</p>;

  return (
    <section aria-labelledby="titulo-Disponiveis">
      <h1 id="titulo-disponiveis" className="prodDisponiveis">
        Produtos:
      </h1>
      <ul>
        {" "}
        {produtos.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong> - R$ {product.price} - (Estoque:
            {product.quantity})
          </li>
        ))}
      </ul>
    </section>
  );
}

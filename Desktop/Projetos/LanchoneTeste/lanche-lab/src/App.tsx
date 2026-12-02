import { AvailableProductsList } from "./components/AvailableProductsListProps";
import { getAvailableProducts } from "./productRules";
import { products } from "./products";

function App() {
  const availableProducts = getAvailableProducts(products);

  return (
    <main>
      <AvailableProductsList
        produtos={availableProducts}
      ></AvailableProductsList>
    </main>
  );
}
export default App;

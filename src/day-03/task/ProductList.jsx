import Card from "./Card";
import products from "./products.js";
import ProductCard from "./ProductCard.jsx";
const ProductList = () => {
  return (
    <div className="flex flex-wrap gap-4">
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
};
export default ProductList;

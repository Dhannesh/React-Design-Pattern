import Product from "./Product";
import SortFilterControls from "./SortFilterControl";
import LoadingSpinner from "../common/LoadingSpinner";

const ProductListPresenter = ({
  products,
  categories,
  filters,
  onfilterChange,
  loading,
  error,
  add2Cart
}) => {
  if (loading)
    return <LoadingSpinner message="Loading products and Category..." />;
  return (
    <div className="product-list-container">
      <div className="product-list-header">
        <h1>Available Products</h1>
        <p>you can select any product and add into cart</p>
      </div>
      <SortFilterControls
        categories={categories}
        filters={filters}
        onfilterChange={onfilterChange}
      />

      <div style={{ color: "#222", display: "flex", gap: "1rem" }}>
        <h3>Current Filters</h3>
        <p>Search: {filters.searchTerm}</p>
        <p>Sort: {filters.sortBy}</p>
        <p>Category: {filters.category}</p>
      </div>
      <div className="products-grid">
        {products.map((product) => (
          <Product key={product.id} product={product} add2Cart={add2Cart} />
        ))}
      </div>
    </div>
  );
};
export default ProductListPresenter;

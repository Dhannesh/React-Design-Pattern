const Product = ({ product, add2Cart }) => {
  return (
    <div
      className={product.inStock ? "product-card" : "product-card out-of-stock"}
    >
      <img
        src={product.imageUrl}
        alt={product.name}
        className="product-image"
      />
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-description">{product.description}</div>
        <div className="product-rating">
          <div className="stars">
            {[...Array(5)].map((_, index) => (
              <span
                key={index}
                className={`star ${index < product.rating ? "" : "empty"}`}
              >
                ★
              </span>
            ))}
          </div>

          <span className="rating-text">
            {product.rating} ({product.reviewCount} reviews)
          </span>
        </div>
        <div className="product-price">
          <div className="original-price">{product.originalPrice}</div>
          <div className="current-price">{product.price}</div>
          <div className="discount-badge">
            {((product.price / product.originalPrice) * 100).toFixed(2)}%
          </div>
        </div>
        <div className="product-actions">
          <button
            className={
              product.inStock
                ? "add-to-cart-btn"
                : "add-to-cart-btn out-of-stock"
            }
            onClick={add2Cart}
          >
            Add to Cart
          </button>
          <button className="wishlist-btn">Add to Wishlist</button>
        </div>
      </div>
    </div>
  );
};
export default Product;

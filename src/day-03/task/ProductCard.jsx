function ProductCard({ product }) {
  const { id, title, category, description, price, rating, stock, thumbnail } =
    product;
  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition hover:shadow-xl">
      <img src={thumbnail} alt={title} className="h-60 w-full object-cover" />

      {/* Header */}
      <div className="border-b border-gray-100 px-6 py-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>

          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            {stock}
          </span>
        </div>

        <p className="mt-1 text-sm text-gray-500">{category}</p>
      </div>

      {/* Body */}
      <div className="space-y-4 px-6 py-5">
        <p className="text-sm leading-6 text-gray-600">{description}</p>

        <div className="flex items-center justify-between">
          <span className="text-3xl font-bold text-purple-600">₹{price}</span>

          <span className="rounded bg-yellow-100 px-2 py-1 text-sm font-medium text-yellow-700">
            ⭐ {rating}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex gap-3 border-t border-gray-100 bg-gray-50 px-6 py-4">
        <button className="flex-1 rounded-lg border border-purple-600 px-4 py-2 font-medium text-purple-600 transition hover:bg-purple-50">
          Wishlist
        </button>

        <button className="flex-1 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition hover:bg-purple-700">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

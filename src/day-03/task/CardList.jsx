import Card from "./Card";
import products from "./products";
const CardList = () => {
  return (
    <div className="flex gap-4 flex-wrap">
      {products.map((item) => (
        //  const { id, title, category, description, price, rating, stock, thumbnail }
        <Card key={item.id}>
          <Card.Image src={item.thumbnail} alt={item.title} />

          <Card.Header>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">{item.title}</h2>

              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                {item.stock}
              </span>
            </div>

            <p className="mt-1 text-sm text-gray-500">Electronics</p>
          </Card.Header>
          <Card.Body>
            <p className="text-sm leading-6 text-gray-600">
              {item.description}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold text-purple-600">
                ₹{item.price}
              </span>

              <span className="rounded bg-yellow-100 px-2 py-1 text-sm font-medium text-yellow-700">
                ⭐ {item.rating}
              </span>
            </div>
          </Card.Body>
          <Card.Footer>
            <button className="flex-1 rounded-lg border border-purple-600 px-4 py-2 font-medium text-purple-600 transition hover:bg-purple-50">
              Wishlist
            </button>

            <button className="flex-1 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition hover:bg-purple-700">
              Add to Cart
            </button>
          </Card.Footer>
        </Card>
      ))}
    </div>
  );
};
export default CardList;

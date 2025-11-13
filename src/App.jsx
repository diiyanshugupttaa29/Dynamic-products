import { useState } from "react";

const initialProducts = [
  { id: 1, name: "Laptop", category: "Electronics", price: 1200 },
  { id: 2, name: "T-Shirt", category: "Clothing", price: 25 },
  { id: 3, name: "The Great Gatsby", category: "Books", price: 15 },
  { id: 4, name: "Smartphone", category: "Electronics", price: 800 },
  { id: 5, name: "Jeans", category: "Clothing", price: 50 },
  { id: 6, name: "Sapiens", category: "Books", price: 20 },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const categories = ["All", "Electronics", "Clothing", "Books"];

  const filteredProducts =
    selectedCategory === "All"
      ? initialProducts
      : initialProducts.filter((p) => p.category === selectedCategory);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Product Filter & Shopping Cart
      </h1>

      {/* Category Filters */}
      <div className="flex justify-center gap-4 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition 
              ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-200"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Products */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white p-5 rounded-xl shadow-sm hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-1">
                  Category: {product.category}
                </p>
                <p className="text-lg font-bold text-blue-600 mb-3">
                  ₹{product.price}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Cart */}
        <div className="bg-white p-6 rounded-xl shadow-md h-fit">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Shopping Cart
          </h2>

          {cart.length === 0 ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            <div>
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center mb-4 pb-3 border-b"
                >
                  <div>
                    <p className="font-medium">
                      {item.name} (x{item.qty})
                    </p>
                    <p className="text-sm text-gray-500">
                      ₹{item.price * item.qty}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                  >
                    Remove
                  </button>
                </div>
              ))}

              <h3 className="text-xl font-bold text-right mt-6">
                Total: ₹{totalPrice}
              </h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

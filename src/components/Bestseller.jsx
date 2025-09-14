import React from "react";
import { useCart } from "../CartContext";
import toast from "react-hot-toast";

const BestSeller = () => {
  const { addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: "Peanut Butter Cookies & Cream",
      image:
        "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop&auto=format",
      originalPrice: 399,
      salePrice: 349,
    },
    {
      id: 2,
      name: "Creatine Monohydrate",
      image:
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop&auto=format",
      originalPrice: 2499,
      salePrice: 1110,
    },
    {
      id: 3,
      name: "Advanced Multivitamin",
      image:
        "https://images.unsplash.com/photo-1550572017-ea9b6731b03a?w=400&h=400&fit=crop&auto=format",
      originalPrice: 1699,
      salePrice: 1049,
    },
    {
      id: 4,
      name: "Matrix Whey Protein",
      image:
        "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&h=400&fit=crop&auto=format",
      originalPrice: 7999,
      salePrice: 4499,
    },
  ];

  const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

  const handleAddToCart = (product) => {
    addToCart({ ...product, quantity: 1 });
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center text-teal-600 mb-8">
        Best Sellers
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md p-4">
            <div className="relative mb-4">
              <img
                src={product.image}
                alt={product.name || "Product image"}
                className="w-full h-48 object-cover rounded-lg"
              />
              <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs">
                SALE
              </span>
            </div>

            <h3 className="font-bold text-gray-800 mb-2 h-12 flex items-center">
              {product.name}
            </h3>

            <div className="mb-4">
              <div className="text-gray-400 line-through text-sm">
                {formatPrice(product.originalPrice)}
              </div>
              <div className="text-xl font-bold text-teal-600">
                {formatPrice(product.salePrice)}
              </div>
            </div>

            <button
              onClick={() => handleAddToCart(product)}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-lg transition-colors"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestSeller;

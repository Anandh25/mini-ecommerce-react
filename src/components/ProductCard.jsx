import React from "react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product, showToast }) => {
  const { addToCart } = useCart();
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-xl transition-all duration-300 hover:cursor-pointer">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-48 object-cover rounded-xl"
      />
      <h2 className="text-lg font-semibold mt-4">{product.title}</h2>
      <p className="text-blue-600 font-bold mt-2">₹{product.price}</p>
      <button
        className="w-full mt-4 bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 cursor-pointer"
        onClick={() => {
          addToCart(product);
          showToast();
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;

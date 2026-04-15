import React from "react";
import { useCart } from "../context/CartContext";

const Navbar = ({
  search,
  setSearch,
  category,
  setCategory,
  setIsCartOpen,
}) => {
  const { totalCount } = useCart();

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap gap-4 justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">ShopEasy</h1>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-4 py-2 rounded-xl w-full md:w-80"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border px-4 py-2 rounded-xl"
        >
          <option>All</option>
          <option>Audio</option>
          <option>Wearables</option>
          <option>Accessories</option>
        </select>

        <button onClick={() => setIsCartOpen(true)} className="relative">
          <span className="text-2xl">🛒</span>

          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            {totalCount}
          </span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

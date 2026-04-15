import React from "react";
import products from "../data/products";
import ProductCard from "./ProductCard";

const ProductList = ({ search = "", category, showToast }) => {
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-8">Products</h2>

      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-md p-10 text-center">
          <p className="text-xl font-semibold">No products found 😕</p>
          <p className="text-gray-500 mt-2">Try another search or category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showToast={showToast}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductList;

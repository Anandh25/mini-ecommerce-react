import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartSidebar from "./components/CartSidebar";
import Footer from "./components/Footer";

const App = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [toast, setToast] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);

  const showToast = () => {
    setToast("Added to cart ✅");

    setTimeout(() => {
      setToast("");
    }, 2000);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-3 rounded-xl shadow-xl z-[9999]">
          {toast}
        </div>
      )}

      <Navbar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        setIsCartOpen={setIsCartOpen}
      />

      <main className="lg:pr-80">
        <ProductList
          search={search}
          category={category}
          showToast={showToast}
        />
      </main>

      <CartSidebar isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />

      <Footer />
    </div>
  );
};

export default App;

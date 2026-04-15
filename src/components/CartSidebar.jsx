import React from "react";
import { useCart } from "../context/CartContext";

const CartSidebar = ({ isCartOpen, setIsCartOpen }) => {
  const { cartItems, increaseQty, decreaseQty, removeFromCart, totalPrice } =
    useCart();

  return (
    <>
      {/* Mobile Overlay */}
      {isCartOpen && (
        <div
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed top-0 right-0 h-full w-80 bg-white shadow-lg p-5 z-50
          transform transition-transform duration-300
          ${isCartOpen ? "translate-x-0" : "translate-x-full"}
          lg:top-[72px] lg:translate-x-0 lg:block overflow-y-auto
        `}
      >
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-bold">Cart</h2>

          <button
            onClick={() => setIsCartOpen(false)}
            className="lg:hidden text-xl"
          >
            ✕
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className="text-gray-500">Your cart is empty</p>
        ) : (
          <>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="border-b pb-3">
                  <h3 className="font-semibold">{item.title}</h3>

                  <p className="text-sm text-gray-500">
                    ₹{item.price} × {item.qty}
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-2 bg-gray-200 rounded"
                    >
                      -
                    </button>

                    <span>{item.qty}</span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-2 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm mt-2"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t pt-4">
              <p className="text-lg font-bold mb-4">Total: ₹{totalPrice}</p>

              <button className="w-full bg-blue-600 text-white py-2 rounded-xl">
                Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

export default CartSidebar;

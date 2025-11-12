import React from "react";
import { Trash2, CreditCard } from "lucide-react";

export default function CartPanel({ cart, setCart, onCheckout }) {
  const total = cart.reduce(
    (acc, item) => acc + (item.price || 0) * item.quantity,
    0
  );

  const updateQuantity = (id, change) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + change) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="flex flex-col h-full">
      <h2 className="text-lg font-semibold mb-3">🧾 Cart</h2>

      {cart.length === 0 ? (
        <div className="text-gray-400 text-center mt-10 italic">
          No items in cart
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-2">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-gray-700 p-3 rounded-lg shadow-sm hover:bg-gray-600 transition"
            >
              <div className="flex-1">
                <p className="font-medium text-gray-100 text-sm truncate">
                  {item.name}
                </p>
                <p className="text-xs text-gray-400">
                  Ksh {item.price?.toFixed(2)} × {item.quantity}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="px-2 py-1 bg-gray-800 rounded hover:bg-gray-700"
                >
                  −
                </button>
                <span className="w-6 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="px-2 py-1 bg-gray-800 rounded hover:bg-gray-700"
                >
                  +
                </button>
                <button
                  onClick={() => removeItem(item.id)}
                  className="ml-2 text-red-400 hover:text-red-300"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="mt-4 border-t border-gray-600 pt-3 space-y-3">
        <div className="flex justify-between text-sm text-gray-300">
          <span>Total:</span>
          <span className="font-bold text-green-400">
            Ksh {total.toFixed(2)}
          </span>
        </div>

        <button
          onClick={onCheckout}
          disabled={cart.length === 0}
          className="w-full bg-green-600 hover:bg-green-700 py-2 rounded-lg font-medium text-white mt-4 flex items-center justify-center gap-2 transition disabled:opacity-50"
        >
          <CreditCard size={18} /> Checkout
        </button>
      </div>
    </div>
  );
}

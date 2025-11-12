import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import ItemCard from "../components/POS/ItemCard";
import CartPanel from "../components/POS/CartPanel";
import TopRibbon from "../components/Layout/TopRibbon";
import { toast } from "react-toastify";
import { CreditCard, X } from "lucide-react";

export default function POSPage() {
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [serverOnline, setServerOnline] = useState(true);
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [selectedMethods, setSelectedMethods] = useState([{ method: "", amount: 0 }]);
  const [total, setTotal] = useState(0);
  const [change, setChange] = useState(0);

  const API_URL =
    process.env.REACT_APP_API_BASE_URL ||
    "http://127.0.0.1:8000/management/items/";

  // ✅ Fetch items
  const fetchItems = useCallback(async () => {
    try {
      const res = await axios.get(API_URL, { timeout: 5000 });
      const data = res.data.filter(
        (i) => i.is_enabled !== false && i.archived !== true
      );
      setItems(data);
      setServerOnline(true);
    } catch (error) {
      console.error("❌ Error fetching items:", error);
      setServerOnline(false);
      toast.error("⚠️ Unable to connect to backend server.", {
        position: "bottom-right",
      });
    } finally {
      setLoading(false);
    }
  }, [API_URL]);

  // ✅ Load items on mount
  useEffect(() => {
    fetchItems();
    const interval = setInterval(fetchItems, 15000);
    return () => clearInterval(interval);
  }, [fetchItems]);

  // ✅ Refresh when management updates
  useEffect(() => {
    const listener = (e) => {
      if (e.key === "items_updated") {
        fetchItems();
        toast.info("🔄 Items updated — refreshing list");
      }
    };
    window.addEventListener("storage", listener);
    return () => window.removeEventListener("storage", listener);
  }, [fetchItems]);

  // ✅ Persistent Cart Logic
  useEffect(() => {
    try {
      const saved = localStorage.getItem("pos_cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch (err) {
      console.error("Error loading cart:", err);
    }
  }, []);

  // ✅ Save cart whenever it changes (with debounce)
  useEffect(() => {
    const timeout = setTimeout(() => {
      localStorage.setItem("pos_cart", JSON.stringify(cart));
    }, 200);
    setTotal(cart.reduce((acc, i) => acc + (i.price || 0) * i.quantity, 0));
    return () => clearTimeout(timeout);
  }, [cart]);

  // ✅ Fetch payment methods
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/management/payment-methods")
      .then((r) => {
        if (Array.isArray(r.data)) setPaymentMethods(r.data);
        else setPaymentMethods([]);
      })
      .catch((err) => {
        console.error("Error fetching payment methods:", err);
        toast.error("⚠️ Could not load payment methods");
      });
  }, []);

  // ✅ Add to Cart
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    toast.success(`🛒 Added ${item.name} to cart`, { autoClose: 800 });
  };

  // ✅ Checkout Modal
  const openCheckout = () => {
    if (cart.length === 0) {
      toast.warning("Cart is empty!");
      return;
    }
    setShowCheckout(true);
  };

  const handlePaymentChange = (index, field, value) => {
    const updated = [...selectedMethods];
    updated[index][field] = value;
    setSelectedMethods(updated);

    // 🧮 Auto calculate change
    const totalPaid = updated.reduce(
      (acc, m) => acc + parseFloat(m.amount || 0),
      0
    );
    setChange(totalPaid - total);
  };

  const addPaymentRow = () =>
    setSelectedMethods([...selectedMethods, { method: "", amount: 0 }]);

  const removePaymentRow = (index) =>
    setSelectedMethods(selectedMethods.filter((_, i) => i !== index));

  const confirmCheckout = async () => {
    const totalPaid = selectedMethods.reduce(
      (acc, m) => acc + parseFloat(m.amount || 0),
      0
    );

    if (totalPaid < total) {
      toast.error("💰 Payment total must equal or exceed the sale total.");
      return;
    }

    try {
      await axios.post("http://127.0.0.1:8000/pos/sales", {
        items: cart,
        total,
        payments: selectedMethods,
      });

      toast.success("✅ Sale completed successfully!");
      setCart([]);
      localStorage.removeItem("pos_cart");
      setShowCheckout(false);
      setSelectedMethods([{ method: "", amount: 0 }]);
      setChange(0);
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to complete sale");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-gray-100">
      {/* 🔝 Top Ribbon */}
      <div className="sticky top-0 z-40 shadow-lg bg-gray-800/90 backdrop-blur-sm">
        <TopRibbon />
      </div>

      {/* 🧾 Main Layout */}
      <div className="flex flex-col md:flex-row flex-1 gap-4 p-4 overflow-hidden">
        {/* 🛒 Item Grid */}
        <div className="flex-1 bg-gray-800 rounded-xl p-4 shadow-lg overflow-y-auto max-h-[85vh] order-1">
          {loading ? (
            <div className="text-center text-gray-400 py-10 animate-pulse">
              Loading items...
            </div>
          ) : !serverOnline ? (
            <div className="text-center py-10">
              <p className="text-red-400 font-medium">
                ❌ Cannot reach backend server.
              </p>
              <button
                onClick={() => fetchItems()}
                className="mt-4 px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium"
              >
                Retry Connection
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center text-gray-500 py-10 italic">
              No items found. Add some under <br />
              <span className="text-gray-300">Management → Items</span>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
              {items.map((item) => (
                <ItemCard key={item.id} item={item} onAdd={addToCart} />
              ))}
            </div>
          )}
        </div>

        {/* 💳 Cart Panel */}
        <div
          className={`
            fixed bottom-0 left-0 right-0 md:static md:w-1/3
            bg-gray-800 rounded-t-2xl md:rounded-xl 
            p-4 shadow-xl transition-all duration-300
            transform ${cart.length > 0 ? "translate-y-0" : "translate-y-full"}
            md:translate-y-0 z-30 md:order-2 order-2 md:right-0
          `}
        >
          <CartPanel cart={cart} setCart={setCart} onCheckout={openCheckout} />
        </div>
      </div>

      {/* 💰 Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl p-6 w-full max-w-md shadow-lg relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-200"
              onClick={() => setShowCheckout(false)}
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-semibold mb-4 text-center">
              Checkout Summary
            </h2>

            {/* 🧾 Item List */}
            <div className="text-gray-300 mb-4 space-y-2 max-h-52 overflow-y-auto">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between border-b border-gray-700 pb-1"
                >
                  <span>{item.name}</span>
                  <span>
                    {item.quantity} × {item.price.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* 💰 Total */}
            <div className="flex justify-between mb-4 text-lg font-semibold">
              <span>Total:</span>
              <span className="text-green-400">Ksh {total.toFixed(2)}</span>
            </div>

            {/* Payment Inputs */}
            <div className="space-y-2">
              {selectedMethods.map((m, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-gray-700 p-2 rounded-lg"
                >
                  <select
                    value={m.method}
                    onChange={(e) =>
                      handlePaymentChange(i, "method", e.target.value)
                    }
                    className="flex-1 bg-gray-800 text-gray-100 rounded px-2 py-1"
                  >
                    <option value="">Select method</option>
                    {paymentMethods.map((pm) => (
                      <option key={pm.id} value={pm.name}>
                        {pm.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min="0"
                    placeholder="Amount"
                    value={m.amount}
                    onChange={(e) =>
                      handlePaymentChange(i, "amount", e.target.value)
                    }
                    className="w-24 bg-gray-800 text-gray-100 rounded px-2 py-1"
                  />
                  {i > 0 && (
                    <button
                      onClick={() => removePaymentRow(i)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addPaymentRow}
                className="text-blue-400 hover:text-blue-300 text-sm mt-2"
              >
                + Add Payment Method
              </button>
            </div>

            {/* 🧮 Change */}
            <div className="mt-4 text-right text-gray-300">
              Change:{" "}
              <span
                className={`font-semibold ${
                  change < 0 ? "text-red-400" : "text-green-400"
                }`}
              >
                Ksh {change.toFixed(2)}
              </span>
            </div>

            {/* ✅ Confirm */}
            <button
              className="mt-5 w-full bg-green-600 hover:bg-green-700 py-2 rounded-lg text-white font-medium flex items-center justify-center gap-2"
              onClick={confirmCheckout}
            >
              <CreditCard size={18} /> Confirm & Save Sale
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
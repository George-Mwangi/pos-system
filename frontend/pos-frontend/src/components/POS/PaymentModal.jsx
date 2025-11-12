import React, { useState, useContext, useEffect } from "react";
import { POSContext } from "../../context/POSContext";

export default function PaymentModal({ isOpen, onClose }) {
  const { total, clearCart } = useContext(POSContext);

  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [amountReceived, setAmountReceived] = useState(0);
  const [change, setChange] = useState(0);

  // Mixed payment states
  const [mixedAmounts, setMixedAmounts] = useState({
    cash: 0,
    card: 0,
    mobile: 0,
  });

  useEffect(() => {
    if (paymentMethod === "mixed") {
      const totalMixed =
        Number(mixedAmounts.cash) +
        Number(mixedAmounts.card) +
        Number(mixedAmounts.mobile);
      setAmountReceived(totalMixed);
      setChange(totalMixed - total);
    } else {
      setChange(amountReceived - total);
    }
  }, [paymentMethod, amountReceived, mixedAmounts, total]);

  if (!isOpen) return null;

  const handleAmountChange = (e) => {
    const val = parseFloat(e.target.value) || 0;
    setAmountReceived(val);
  };

  const handleMixedChange = (type, value) => {
    setMixedAmounts((prev) => ({ ...prev, [type]: parseFloat(value) || 0 }));
  };

  const handleConfirm = () => {
    if (amountReceived < total) {
      alert("Amount received is less than total!");
      return;
    }

    // Future: send payment details to backend
    clearCart();
    onClose();
    alert("✅ Payment successful!");
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm z-50">
      <div className="bg-pos-panel text-pos-text rounded-xl shadow-soft w-[420px] p-6 border border-pos-border">
        <h2 className="text-xl font-semibold mb-4 text-center text-pos-accent">
          Complete Payment
        </h2>

        {/* Payment Method */}
        <div className="mb-4">
          <label className="block text-pos-subtext mb-1">Payment Method</label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full bg-pos-bg border border-pos-border rounded-lg p-2 text-pos-text"
          >
            <option value="cash">Cash</option>
            <option value="card">Card</option>
            <option value="mobile">Mobile</option>
            <option value="mixed">Mixed</option>
          </select>
        </div>

        {/* Dynamic Payment Fields */}
        {paymentMethod === "mixed" ? (
          <div className="space-y-3 mb-4">
            {["cash", "card", "mobile"].map((type) => (
              <div key={type}>
                <label className="block text-pos-subtext capitalize mb-1">
                  {type} amount
                </label>
                <input
                  type="number"
                  value={mixedAmounts[type]}
                  onChange={(e) => handleMixedChange(type, e.target.value)}
                  className="w-full bg-pos-bg border border-pos-border rounded-lg p-2 text-pos-text"
                />
              </div>
            ))}
            <p className="text-sm text-pos-subtext text-right">
              Total mixed:{" "}
              <span className="text-pos-accent font-semibold">
                Ksh{" "}
                {(
                  Number(mixedAmounts.cash) +
                  Number(mixedAmounts.card) +
                  Number(mixedAmounts.mobile)
                ).toFixed(2)}
              </span>
            </p>
          </div>
        ) : (
          <div className="mb-4">
            <label className="block text-pos-subtext mb-1">Amount Received</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={amountReceived}
              onChange={handleAmountChange}
              className="w-full bg-pos-bg border border-pos-border rounded-lg p-2 text-pos-text"
            />
          </div>
        )}

        {/* Change Summary */}
        <div className="text-right mb-4">
          <p className="text-pos-subtext text-sm">
            Total:{" "}
            <span className="text-pos-accent font-semibold">
              Ksh {total.toFixed(2)}
            </span>
          </p>
          <p
            className={`text-lg font-bold ${
              change < 0 ? "text-pos-danger" : "text-pos-accent"
            }`}
          >
            Change: Ksh {change.toFixed(2)}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex justify-between">
          <button
            onClick={onClose}
            className="bg-pos-bg hover:bg-pos-border text-pos-text px-4 py-2 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="bg-pos-accent hover:bg-pos-accentDark text-black px-4 py-2 rounded-lg font-semibold shadow-glow"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

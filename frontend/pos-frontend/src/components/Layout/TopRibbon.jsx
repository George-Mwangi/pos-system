import React from "react";
import WaffleMenu from "./WaffleMenu";

export default function TopRibbon({ onSearch, onPayment }) {
  return (
    <div className="flex justify-between items-center bg-pos-panel border-b border-pos-border p-2 shadow-lg">
      {/* Left Controls */}
      <div className="flex items-center gap-2">
        <button className="px-3 py-2 bg-pos-border rounded-lg hover:bg-pos-accent hover:text-black">
          🔍 Search
        </button>
        <button className="px-3 py-2 bg-pos-border rounded-lg hover:bg-pos-accent hover:text-black">
          👤 Customer
        </button>
        <button className="px-3 py-2 bg-pos-border rounded-lg hover:bg-pos-accent hover:text-black">
          🔄 Transfer
        </button>
        <button className="px-3 py-2 bg-pos-border rounded-lg hover:bg-pos-accent hover:text-black">
          💸 Discount
        </button>
        <button className="px-3 py-2 bg-pos-border rounded-lg hover:bg-pos-accent hover:text-black">
          ➕ New Sale
        </button>
        <button className="px-3 py-2 bg-pos-border rounded-lg hover:bg-pos-accent hover:text-black">
          ↩️ Refund
        </button>
        <button className="px-3 py-2 bg-pos-border rounded-lg hover:bg-pos-accent hover:text-black">
          💵 Cash Drawer
        </button>
        <button className="px-3 py-2 bg-pos-border rounded-lg hover:bg-pos-accent hover:text-black">
          🍽️ Service Type
        </button>
      </div>

      {/* Center Actions */}
      <div className="flex items-center gap-2">
        <button
          className="px-4 py-2 bg-pos-accent text-black font-semibold rounded-lg shadow-glow"
          title="Save Sale (F9)"
        >
          💾 F9 Save
        </button>
        <button
          onClick={onPayment}
          className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-glow"
          title="Payment (F10)"
        >
          💰 F10 Payment
        </button>
      </div>

      {/* Payment Shortcuts */}
      <div className="flex items-center gap-2">
        {["Cash", "Mobile", "Card", "Company", "Check"].map((method) => (
          <button
            key={method}
            className="px-3 py-2 bg-pos-border rounded-lg hover:bg-pos-accent hover:text-black"
          >
            {method}
          </button>
        ))}
      </div>

      {/* Waffle Menu */}
      <WaffleMenu />
    </div>
  );
}
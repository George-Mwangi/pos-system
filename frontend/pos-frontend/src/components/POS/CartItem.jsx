import React, { useContext } from "react";
import { POSContext } from "../../context/POSContext";

export default function CartItem({ item }) {
  const { removeFromCart, changeQuantity } = useContext(POSContext);

  return (
    <div className="flex justify-between items-center bg-pos-bg p-2 rounded-lg border border-pos-border">
  <div>
    <p className="font-medium text-pos-text">{item.name}</p>
    <p className="text-sm text-pos-subtext">
      Ksh {item.price} x {item.quantity}
    </p>
  </div>
  <div className="flex items-center gap-2">
    <input
      type="number"
      min="1"
      value={item.quantity}
      onChange={(e) => changeQuantity(item.id, parseInt(e.target.value))}
      className="w-12 bg-pos-panel border border-pos-border rounded text-center text-pos-text"
    />
    <button
      onClick={() => removeFromCart(item.id)}
      className="text-pos-danger hover:text-red-500 font-bold"
    >
      ✕
    </button>
  </div>
</div>
  );
}

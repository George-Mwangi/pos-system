import React, { useContext } from "react";
import { POSContext } from "../../context/POSContext";

export default function ProductCard({ item }) {
  const { addToCart } = useContext(POSContext);

  return (
    <div
      onClick={() => addToCart(item)}
      className="cursor-pointer rounded-2xl overflow-hidden shadow-soft hover:shadow-glow transition-transform transform hover:scale-105 bg-pos-panel border border-pos-border text-pos-text"
    >
      <img
        src={item.image_url}
        alt={item.name}
        className="w-full h-32 object-cover"
      />
      <div className="p-3">
        <p className="font-semibold text-gray-100">{item.name}</p>
        <p className="text-green-400 font-bold">Ksh {item.price}</p>
      </div>
    </div>
  );
}
import React from "react";

export default function ItemCard({ item, onAdd }) {
  return (
    <div
      onClick={() => onAdd(item)}
      className="bg-gray-700 hover:bg-gray-600 cursor-pointer rounded-xl shadow-md transition-transform transform hover:scale-105 overflow-hidden"
    >
      {/* ✅ Image or fallback */}
      <div className="h-32 bg-gray-800 flex items-center justify-center">
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.name}
            className="h-full w-full object-cover"
            onError={(e) => (e.target.style.display = "none")}
          />
        ) : (
          <span className="text-gray-500 text-sm">No Image</span>
        )}
      </div>

      {/* ✅ Item details */}
      <div className="p-3 text-center">
        <h4 className="text-gray-100 font-medium text-sm truncate">
          {item.name}
        </h4>
        <p className="text-gray-400 text-xs">{item.product_group}</p>
        <p className="text-green-400 font-semibold mt-1">
          Ksh {item.price?.toFixed(2) ?? "0.00"}
        </p>
      </div>
    </div>
  );
}

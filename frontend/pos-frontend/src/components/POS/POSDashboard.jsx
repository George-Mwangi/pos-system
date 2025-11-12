import React from "react";
import TopBar from "./TopBar";
import ProductGrid from "./ProductGrid";
import CartPanel from "./CartPanel";

export default function POSDashboard() {
  return (
    <div className="flex flex-col h-screen bg-pos-bg text-pos-text">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-3">
          <ProductGrid />
        </div>
        <div className="w-full md:w-1/3 border-l border-slate-800">
          <CartPanel />
        </div>
      </div>
    </div>
  );
}

import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

export default function TopBar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="flex flex-wrap justify-between items-center bg-slate-900 text-gray-100 p-3 shadow-lg border-b border-slate-800">
      {/* Search */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Search items..."
          className="px-3 py-2 rounded-lg bg-slate-800 text-gray-200 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-green-500 w-64"
        />
        <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition">
          Search
        </button>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2">
        {["Customer", "Transfer", "Discount", "Refund", "Cash Drawer", "Service Type", "Save Sale"].map((btn) => (
          <button
            key={btn}
            className="bg-pos-panel border border-pos-border hover:bg-pos-accent hover:text-black px-3 py-2 rounded-lg transition text-sm"
          >
            {btn}
          </button>
        ))}
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="bg-pos-panel border border-pos-border hover:bg-pos-accent hover:text-black px-3 py-2 rounded-lg transition text-sm"
        >
          {theme === "dark" ? "☀ Light" : "🌙 Dark"}
        </button>
      </div>
    </div>
  );
}
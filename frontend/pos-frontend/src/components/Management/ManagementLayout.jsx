import React from "react";
import { useNavigate } from "react-router-dom";

export default function ManagementLayout({ children }) {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen bg-pos-bg text-pos-text">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 border-r border-gray-700 flex flex-col">
        <div className="p-4 text-xl font-bold text-center border-b border-gray-700">
          ⚙️ Management
        </div>

        <nav className="flex-1 p-3 space-y-2">
          <button
            onClick={() => navigate("/management/items")}
            className="w-full text-left px-4 py-2 rounded-md hover:bg-gray-800 transition"
          >
            🛍️ Items
          </button>
          <button
            onClick={() => navigate("/management/payments")}
            className="w-full text-left px-4 py-2 rounded-md hover:bg-gray-800 transition"
          >
            💳 Payment Methods
          </button>
          <button
            onClick={() => navigate("/management/users")}
            className="w-full text-left px-4 py-2 rounded-md hover:bg-gray-800 transition"
          >
            👤 Users
          </button>
        </nav>

        {/* Back to POS */}
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={() => navigate("/pos")}
            className="w-full bg-green-600 hover:bg-green-700 px-3 py-2 rounded-md font-medium"
          >
            ← Back to POS
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6">{children}</main>
    </div>
  );
}

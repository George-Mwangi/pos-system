import React from "react";
import { useNavigate } from "react-router-dom";
import WaffleMenu from "../components/Layout/WaffleMenu";

export default function ManagementPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-pos-bg text-pos-text">
      {/* Top bar */}
      <div className="flex justify-between items-center p-3 bg-pos-panel border-b border-pos-border">
        <h1 className="text-lg font-semibold text-pos-accent">Management</h1>
        <WaffleMenu />
      </div>

      {/* Management options */}
      <div className="p-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <button
          onClick={() => navigate("/management/payment-methods")}
          className="bg-pos-panel hover:bg-pos-border border border-pos-border p-4 rounded-xl text-left shadow-soft transition"
        >
          💳 <span className="font-semibold">Payment Methods</span>
          <p className="text-sm text-pos-subtext">Manage cash, card, and custom methods.</p>
        </button>

        <button
          onClick={() => navigate("/management/users")}
          className="bg-pos-panel hover:bg-pos-border border border-pos-border p-4 rounded-xl text-left shadow-soft transition"
        >
          👥 <span className="font-semibold">Users & Roles</span>
          <p className="text-sm text-pos-subtext">Manage system users and permissions.</p>
        </button>

        <button
          onClick={() => navigate("/management/inventory")}
          className="bg-pos-panel hover:bg-pos-border border border-pos-border p-4 rounded-xl text-left shadow-soft transition"
        >
          📦 <span className="font-semibold">Inventory</span>
          <p className="text-sm text-pos-subtext">Add and track stock items.</p>
        </button>

        <button
          onClick={() => navigate("/management/reports")}
          className="bg-pos-panel hover:bg-pos-border border border-pos-border p-4 rounded-xl text-left shadow-soft transition"
        >
          📊 <span className="font-semibold">Reports</span>
          <p className="text-sm text-pos-subtext">View sales, profit, and end-of-day summaries.</p>
        </button>
      </div>
    </div>
  );
}
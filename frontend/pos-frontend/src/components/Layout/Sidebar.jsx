import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function WaffleMenu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <div className="relative">
      {/* Waffle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-md bg-pos-panel hover:bg-pos-border text-pos-accent shadow-soft transition"
        title="Menu"
      >
        <div className="grid grid-cols-3 gap-0.5">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 bg-pos-accent rounded-sm"
            ></div>
          ))}
        </div>
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-pos-panel border border-pos-border rounded-xl shadow-soft p-3 z-50">
          <h3 className="text-pos-accent text-sm font-semibold mb-2">
            ⚙️ Menu
          </h3>
          <ul className="space-y-1 text-pos-text text-sm">
            <li>
              <button
                onClick={() => handleNavigation("/management")}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-pos-bg"
              >
                🧩 Management
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation("/open-sales")}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-pos-bg"
              >
                🧾 View Open Sales
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation("/cash-in-out")}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-pos-bg"
              >
                💵 Cash In / Out
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation("/credit-payments")}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-pos-bg"
              >
                💳 Credit Payments
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation("/end-of-day")}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-pos-bg"
              >
                🕓 End of Day
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation("/user-info")}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-pos-bg"
              >
                👤 User Info
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation("/settings")}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-pos-bg"
              >
                ⚙️ App Settings
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation("/logout")}
                className="w-full text-left px-3 py-2 rounded-md text-pos-danger hover:bg-pos-bg"
              >
                🚪 Sign Out
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

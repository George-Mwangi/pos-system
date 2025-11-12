import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function WaffleMenu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleNav = (path) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-lg bg-pos-accent text-black font-semibold hover:bg-pos-accentDark shadow-glow"
      >
        ☰
      </button>

      {open && (
        <div className="absolute right-0 mt-2 bg-pos-panel border border-pos-border rounded-xl shadow-lg w-48 z-50">
          <ul className="text-pos-text text-sm">
            <li
              onClick={() => handleNav("/management")}
              className="p-2 hover:bg-pos-border cursor-pointer"
            >
              ⚙️ Management
            </li>
            <li
              onClick={() => handleNav("/open-sales")}
              className="p-2 hover:bg-pos-border cursor-pointer"
            >
              🧾 Open Sales
            </li>
            <li
              onClick={() => handleNav("/cash-in-out")}
              className="p-2 hover:bg-pos-border cursor-pointer"
            >
              💵 Cash In/Out
            </li>
            <li
              onClick={() => handleNav("/reports")}
              className="p-2 hover:bg-pos-border cursor-pointer"
            >
              📊 Reports
            </li>
            <li
              onClick={() => handleNav("/settings")}
              className="p-2 hover:bg-pos-border cursor-pointer"
            >
              ⚙️ Settings
            </li>
            <li
              onClick={() => handleNav("/logout")}
              className="p-2 hover:bg-pos-border cursor-pointer text-pos-danger"
            >
              🚪 Sign Out
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

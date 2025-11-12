// src/components/Management/ManagementHome.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function ManagementHome() {
  const navigate = useNavigate();

  const sections = [
    { name: "🛍️ Items", path: "/management/items" },
    { name: "💳 Payment Methods", path: "/management/payments" },
    { name: "👤 Users", path: "/management/users" },
  ];

  return (
    <div className="grid grid-cols-3 gap-6">
      {sections.map((section) => (
        <div
          key={section.name}
          onClick={() => navigate(section.path)}
          className="bg-gray-800 border border-gray-700 rounded-xl p-6 text-center cursor-pointer hover:bg-gray-700 transition"
        >
          <div className="text-4xl mb-2">{section.name.split(" ")[0]}</div>
          <h2 className="text-lg font-semibold text-gray-200">{section.name}</h2>
        </div>
      ))}
    </div>
  );
}

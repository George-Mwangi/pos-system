// src/components/Management/ManageUsers.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function ManageUsers() {
  const navigate = useNavigate();

  return (
    <div className="text-gray-200">
      <div className="flex justify-between items-center mb-6 border-b border-gray-700 pb-3">
        <h1 className="text-2xl font-bold">👤 Manage Users</h1>
        <button
          onClick={() => navigate("/management")}
          className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-md"
        >
          ← Back to Management
        </button>
      </div>

      <p className="text-gray-400 mb-3">Create, edit, and manage user permissions here.</p>

      <div className="bg-gray-800 p-4 rounded-md border border-gray-700 text-center">
        <p>Coming soon: User list + roles management</p>
      </div>
    </div>
  );
}

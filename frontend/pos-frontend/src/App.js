import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// 🧾 Pages
import POSPage from "./pages/POSPage";

// ⚙️ Management Components
import ManagementLayout from "./components/Management/ManagementLayout";
import ManageItems from "./components/Management/ManageItems";
import ManagePayments from "./components/Management/ManagePayments";
import ManageUsers from "./components/Management/ManageUsers";
import ManagementHome from "./components/Management/ManagementHome";

// 🧭 Optional: Toasts for notifications
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-gray-100">
        <Toaster position="top-right" />

        <Routes>
          {/* 🟩 Default route - POS Screen */}
          <Route path="/" element={<POSPage />} />

          {/* 🧾 POS */}
          <Route path="/pos" element={<POSPage />} />

          {/* ⚙️ Management Section */}
          <Route
            path="/management/*"
            element={
              <ManagementLayout>
                <Routes>
                  {/* 🏠 Management Dashboard */}
                  <Route path="/" element={<ManagementHome />} />
                  {/* 🛍️ Items */}
                  <Route path="items" element={<ManageItems />} />
                  {/* 💳 Payment Methods */}
                  <Route path="payments" element={<ManagePayments />} />
                  {/* 👤 Users */}
                  <Route path="users" element={<ManageUsers />} />
                  <Route path="/management/items" element={<ManageItems />} />
                </Routes>
              </ManagementLayout>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}
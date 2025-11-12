// src/components/Management/ManagePayments.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const defaultMethods = [
  {
    id: 1,
    name: "Cash",
    active: true,
    requiresApproval: false,
    requireCustomer: false,
    shortcut: "F1",
    allowedLevels: [...Array(10).keys()], // 0..9
  },
  {
    id: 2,
    name: "Card",
    active: true,
    requiresApproval: false,
    requireCustomer: false,
    shortcut: "F2",
    allowedLevels: [1,2,3,4,5,6,7,8,9],
  },
  {
    id: 3,
    name: "Mobile Money",
    active: true,
    requiresApproval: true,
    requireCustomer: true,
    shortcut: "F3",
    allowedLevels: [3,4,5,6,7,8,9],
  },
];

function LevelPicker({ value = [], onChange }) {
  const toggle = (lvl) => {
    if (value.includes(lvl)) onChange(value.filter((v) => v !== lvl));
    else onChange([...value, lvl].sort((a,b)=>a-b));
  };

  return (
    <div className="flex flex-wrap gap-2">
      {[...Array(10).keys()].map((lvl) => (
        <button
          key={lvl}
          type="button"
          onClick={() => toggle(lvl)}
          className={`w-8 h-8 rounded-full border ${
            value.includes(lvl)
              ? "bg-pos-accent text-black border-pos-accent"
              : "bg-pos-bg text-pos-subtext border-pos-border"
          }`}
          title={`Level ${lvl}`}
        >
          {lvl}
        </button>
      ))}
    </div>
  );
}

export default function ManagePayments() {
  const navigate = useNavigate();
  const [paymentMethods, setPaymentMethods] = useState(defaultMethods);

  // Modal state for add/edit
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null); // null = add, object = edit
  const emptyMethod = {
    name: "",
    active: true,
    requiresApproval: false,
    requireCustomer: false,
    shortcut: "",
    allowedLevels: [0], // default to lowest level
  };
  const [form, setForm] = useState(emptyMethod);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyMethod);
    setShowModal(true);
  };

  const openEdit = (method) => {
    setEditing(method.id);
    setForm({ ...method });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) return toast.error("Method name is required");
    if (!form.allowedLevels || form.allowedLevels.length === 0)
      return toast.error("Select at least one allowed level");

    if (editing) {
      setPaymentMethods((prev) =>
        prev.map((m) => (m.id === editing ? { ...m, ...form } : m))
      );
      toast.success("Payment method updated");
    } else {
      const newMethod = {
        ...form,
        id: Date.now(),
      };
      setPaymentMethods((prev) => [...prev, newMethod]);
      toast.success("Payment method added");
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete payment method?")) return;
    setPaymentMethods((prev) => prev.filter((m) => m.id !== id));
    toast("Payment method removed");
  };

  const toggleActive = (id) =>
    setPaymentMethods((prev) =>
      prev.map((m) => (m.id === id ? { ...m, active: !m.active } : m))
    );

  return (
    <div className="text-gray-200">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 border-b border-gray-700 pb-3">
        <h1 className="text-2xl font-bold">💳 Manage Payment Methods</h1>
        <div className="flex gap-2">
          <button
            onClick={openAdd}
            className="bg-pos-accent hover:bg-pos-accentDark px-4 py-2 rounded-md font-medium text-black"
          >
            + Add Payment Method
          </button>
          <button
            onClick={() => navigate("/management")}
            className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-md"
          >
            ← Back to Management
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <table className="w-full text-left text-gray-300">
          <thead className="bg-gray-900 text-gray-100">
            <tr>
              <th className="py-3 px-4 border-b border-gray-700">#</th>
              <th className="py-3 px-4 border-b border-gray-700">Method</th>
              <th className="py-3 px-4 border-b border-gray-700">Active</th>
              <th className="py-3 px-4 border-b border-gray-700">Approval</th>
              <th className="py-3 px-4 border-b border-gray-700">Customer Req.</th>
              <th className="py-3 px-4 border-b border-gray-700">Shortcut</th>
              <th className="py-3 px-4 border-b border-gray-700">Allowed Levels</th>
              <th className="py-3 px-4 border-b border-gray-700 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paymentMethods.map((m, idx) => (
              <tr key={m.id} className="hover:bg-gray-700 transition">
                <td className="py-3 px-4 border-b border-gray-700">{idx + 1}</td>
                <td className="py-3 px-4 border-b border-gray-700">{m.name}</td>
                <td className="py-3 px-4 border-b border-gray-700">
                  <button
                    onClick={() => toggleActive(m.id)}
                    className={`px-2 py-1 rounded-md ${
                      m.active ? "bg-green-600" : "bg-gray-600"
                    }`}
                    title="Toggle active"
                  >
                    {m.active ? "Active" : "Inactive"}
                  </button>
                </td>
                <td className="py-3 px-4 border-b border-gray-700">
                  {m.requiresApproval ? "Yes" : "No"}
                </td>
                <td className="py-3 px-4 border-b border-gray-700">
                  {m.requireCustomer ? "Yes" : "No"}
                </td>
                <td className="py-3 px-4 border-b border-gray-700">{m.shortcut}</td>
                <td className="py-3 px-4 border-b border-gray-700">
                  <div className="flex gap-1 flex-wrap">
                    {m.allowedLevels.map((lvl) => (
                      <span
                        key={lvl}
                        className="px-2 py-0.5 rounded bg-pos-panel text-pos-text text-xs border border-pos-border"
                      >
                        {lvl}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-3 px-4 border-b border-gray-700 text-right">
                  <button
                    onClick={() => openEdit(m)}
                    className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-md mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(m.id)}
                    className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-md"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {paymentMethods.length === 0 && (
              <tr>
                <td colSpan={8} className="p-6 text-center text-pos-subtext">
                  No payment methods added
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-start pt-24 z-50">
          <div className="bg-gray-900 p-6 rounded-lg shadow-lg w-[680px] border border-gray-700">
            <h2 className="text-xl font-bold mb-4 text-gray-100">
              {editing ? "✏️ Edit Payment Method" : "➕ Add Payment Method"}
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">Method Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-gray-100"
                  placeholder="e.g. Bank Transfer"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Shortcut Key</label>
                <input
                  type="text"
                  value={form.shortcut}
                  onChange={(e) => setForm({ ...form, shortcut: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-gray-100"
                  placeholder="e.g. F4"
                />
              </div>

              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(e) => setForm({ ...form, active: e.target.checked })}
                  />
                  Active
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.requiresApproval}
                    onChange={(e) => setForm({ ...form, requiresApproval: e.target.checked })}
                  />
                  Requires Approval
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.requireCustomer}
                    onChange={(e) => setForm({ ...form, requireCustomer: e.target.checked })}
                  />
                  Customer Required
                </label>
              </div>

              <div>
                <label className="block text-sm mb-1">Allowed User Levels</label>
                <LevelPicker
                  value={form.allowedLevels}
                  onChange={(v) => setForm({ ...form, allowedLevels: v })}
                />
                <p className="text-xs text-pos-subtext mt-2">
                  Select which user levels (0-9) can use this payment method.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="bg-pos-accent hover:bg-pos-accentDark px-4 py-2 rounded-md text-black"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

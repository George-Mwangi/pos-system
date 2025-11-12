import React, { useState, useEffect } from "react";

export default function PaymentMethods() {
  const [methods, setMethods] = useState([]);
  const [newMethod, setNewMethod] = useState({
    name: "",
    active: true,
    requiresApproval: false,
    requiresCustomer: false,
    shortcut: "",
    allowedLevels: [],
  });

  // Simulate fetching methods (replace with API later)
  useEffect(() => {
    setMethods([
      { id: 1, name: "Cash", active: true, requiresApproval: false, requiresCustomer: false, shortcut: "F1", allowedLevels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
      { id: 2, name: "Card", active: true, requiresApproval: false, requiresCustomer: false, shortcut: "F2", allowedLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
      { id: 3, name: "Credit", active: true, requiresApproval: true, requiresCustomer: true, shortcut: "F3", allowedLevels: [5, 6, 7, 8, 9] },
    ]);
  }, []);

  const handleAddMethod = () => {
    if (!newMethod.name.trim()) return alert("Enter a payment method name");

    const newId = methods.length ? methods[methods.length - 1].id + 1 : 1;
    setMethods([...methods, { id: newId, ...newMethod }]);
    setNewMethod({
      name: "",
      active: true,
      requiresApproval: false,
      requiresCustomer: false,
      shortcut: "",
      allowedLevels: [],
    });
  };

  const handleDelete = (id) => {
    setMethods(methods.filter((m) => m.id !== id));
  };

  const toggleLevel = (level) => {
    setNewMethod((prev) => {
      const exists = prev.allowedLevels.includes(level);
      return {
        ...prev,
        allowedLevels: exists
          ? prev.allowedLevels.filter((l) => l !== level)
          : [...prev.allowedLevels, level],
      };
    });
  };

  return (
    <div className="bg-pos-bg text-pos-text min-h-screen p-6">
      <h1 className="text-2xl font-bold text-pos-accent mb-6">
        💳 Manage Payment Methods
      </h1>

      {/* Add new method */}
      <div className="bg-pos-panel border border-pos-border rounded-xl p-5 mb-6 shadow-soft">
        <h2 className="text-lg font-semibold mb-3">Add New Method</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Method Name (e.g. Cash, Mpesa)"
            value={newMethod.name}
            onChange={(e) => setNewMethod({ ...newMethod, name: e.target.value })}
            className="bg-pos-bg border border-pos-border rounded-lg p-2 text-pos-text"
          />

          <input
            type="text"
            placeholder="Shortcut (e.g. F1)"
            value={newMethod.shortcut}
            onChange={(e) => setNewMethod({ ...newMethod, shortcut: e.target.value })}
            className="bg-pos-bg border border-pos-border rounded-lg p-2 text-pos-text"
          />

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={newMethod.active}
              onChange={(e) => setNewMethod({ ...newMethod, active: e.target.checked })}
            />
            <label>Active</label>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={newMethod.requiresApproval}
              onChange={(e) =>
                setNewMethod({ ...newMethod, requiresApproval: e.target.checked })
              }
            />
            <label>Requires Approval</label>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={newMethod.requiresCustomer}
              onChange={(e) =>
                setNewMethod({ ...newMethod, requiresCustomer: e.target.checked })
              }
            />
            <label>Customer Required</label>
          </div>
        </div>

        {/* Allowed Levels */}
        <div className="mt-4">
          <p className="text-pos-subtext mb-1">Allowed User Levels:</p>
          <div className="flex flex-wrap gap-2">
            {[...Array(10).keys()].map((lvl) => (
              <button
                key={lvl}
                onClick={() => toggleLevel(lvl)}
                className={`w-8 h-8 rounded-full border border-pos-border flex items-center justify-center ${
                  newMethod.allowedLevels.includes(lvl)
                    ? "bg-pos-accent text-black"
                    : "bg-pos-bg text-pos-subtext"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleAddMethod}
          className="mt-5 bg-pos-accent hover:bg-pos-accentDark text-black px-4 py-2 rounded-lg font-semibold shadow-glow"
        >
          ➕ Add Payment Method
        </button>
      </div>

      {/* Payment methods list */}
      <div className="bg-pos-panel border border-pos-border rounded-xl p-5 shadow-soft">
        <h2 className="text-lg font-semibold mb-4">Existing Payment Methods</h2>
        <table className="w-full text-sm border-collapse">
          <thead className="text-pos-subtext border-b border-pos-border">
            <tr>
              <th className="text-left py-2">Name</th>
              <th>Shortcut</th>
              <th>Active</th>
              <th>Approval</th>
              <th>Customer</th>
              <th>Levels</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {methods.map((m) => (
              <tr
                key={m.id}
                className="border-b border-pos-border hover:bg-pos-bg transition"
              >
                <td className="py-2">{m.name}</td>
                <td className="text-center">{m.shortcut || "-"}</td>
                <td className="text-center">{m.active ? "✅" : "❌"}</td>
                <td className="text-center">{m.requiresApproval ? "✅" : "❌"}</td>
                <td className="text-center">{m.requiresCustomer ? "✅" : "❌"}</td>
                <td className="text-center text-pos-accent">
                  {m.allowedLevels.join(", ")}
                </td>
                <td className="text-right">
                  <button
                    onClick={() => handleDelete(m.id)}
                    className="text-pos-danger hover:text-red-600"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {methods.length === 0 && (
          <p className="text-center text-pos-subtext mt-4">No payment methods added yet</p>
        )}
      </div>
    </div>
  );
}

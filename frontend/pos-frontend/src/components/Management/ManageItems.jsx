import React, { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Edit3, Trash2, ArrowLeft } from "lucide-react";
import ItemModal from "./ItemModal";
import { toast } from "react-toastify";

const API_URL = "http://127.0.0.1:8000/management/items";

export default function ManageItems({ onBack }) {
  const [items, setItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    try {
      const response = await axios.get(API_URL);
      setItems(response.data);
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSave = async (itemData) => {
  try {
    if (itemData.image_url && itemData.image_url.startsWith("data:image")) {
      const blob = await (await fetch(itemData.image_url)).blob();
      const file = new File([blob], `${itemData.name.replace(/\s+/g, "_")}.png`, {
        type: blob.type,
      });
      const formData = new FormData();
      formData.append("file", file);

      const uploadRes = await axios.post("http://127.0.0.1:8000/upload/image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      itemData.image_url = `http://127.0.0.1:8000${uploadRes.data.url}`;
    }

    if (itemData.id) {
      await axios.put(`http://127.0.0.1:8000/management/items/${itemData.id}`, itemData);
    } else {
      await axios.post("http://127.0.0.1:8000/management/items/", itemData);
    }

    fetchItems();
    setIsModalOpen(false);
    setEditingItem(null);
    localStorage.setItem("items_updated", Date.now());
    toast.success("✅ Item saved successfully!");
  } catch (error) {
    console.error("Error saving item:", error);
    const msg =
      error.response?.data?.detail ||
      (error.response?.status === 400 ? "Item already exists!" : "Failed to save item");
    toast.error(`❌ ${msg}`);
  }
};


  const handleDelete = async (id) => {
    if (window.confirm("Archive this item?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchItems();
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Manage Items</h1>
        <div className="flex gap-3">
          <button
            onClick={onBack}
            className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <ArrowLeft size={18} /> Back to POS
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Plus size={18} /> Add New
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl shadow-md">
        <table className="min-w-full border border-gray-700 bg-gray-800 rounded-xl">
          <thead className="bg-gray-700 text-gray-200">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">SKU</th>
              <th className="p-3 text-left">Barcode</th>
              <th className="p-3 text-left">Group</th>
              <th className="p-3 text-left">Cost</th>
              <th className="p-3 text-left">Markup</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Tax</th>
              <th className="p-3 text-left">Qty</th>
              <th className="p-3 text-left">Supplier</th>
              <th className="p-3 text-left">Enabled</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="12" className="text-center py-6 text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan="12" className="text-center py-6 text-gray-500">
                  No items found.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-700 hover:bg-gray-700/40 transition"
                >
                  <td className="p-3">{item.name}</td>
                  <td className="p-3">{item.sku}</td>
                  <td className="p-3">{item.barcode}</td>
                  <td className="p-3">{item.product_group}</td>
                  <td className="p-3">{item.cost?.toFixed(2)}</td>
                  <td className="p-3">{item.markup}%</td>
                  <td className="p-3">{item.price?.toFixed(2)}</td>
                  <td className="p-3">{item.tax}%</td>
                  <td className="p-3">{item.quantity}</td>
                  <td className="p-3">{item.supplier}</td>
                  <td className="p-3">
                    {item.is_enabled ? (
                      <span className="text-green-400">Yes</span>
                    ) : (
                      <span className="text-red-400">No</span>
                    )}
                  </td>
                  <td className="p-3 flex justify-end gap-2">
                    <button
                      onClick={() => {
                        setEditingItem(item);
                        setIsModalOpen(true);
                      }}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <ItemModal
          item={editingItem}
          onClose={() => {
            setIsModalOpen(false);
            setEditingItem(null);
          }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
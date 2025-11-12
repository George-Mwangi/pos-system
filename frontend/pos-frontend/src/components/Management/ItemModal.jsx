import React, { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";

/**
 * ItemModal
 * - item: optional existing item object
 * - onClose: function to close modal
 * - onSave: async function(itemData) -> should handle POST/PUT
 *
 * Note: this modal converts an uploaded image file into a data URL and sets `image_url`
 * to that data URL before calling onSave. This is convenient for local testing.
 */

export default function ItemModal({ item, onClose, onSave }) {
  const [activeTab, setActiveTab] = useState("details");
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  // track the last field the user manually edited to avoid loops:
  const [lastEdited, setLastEdited] = useState(null); // "cost" | "markup" | "price" | null
  const lastEditedRef = useRef(null);
  useEffect(() => {
    lastEditedRef.current = lastEdited;
  }, [lastEdited]);

  const [imageFile, setImageFile] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    product_group: "",
    sku: "",
    barcode: "",
    measurement_unit: "pcs",
    cost: "", // numeric-like strings to avoid input issues
    markup: "", // percent
    price: "", // numeric
    tax: "",
    is_tax_inclusive_price: true,
    is_price_change_allowed: true,
    is_using_default_quantity: true,
    is_service: false,
    is_enabled: true,
    description: "",
    quantity: "",
    supplier: "",
    reorder_point: "",
    preferred_quantity: "",
    low_stock_warning: true,
    warning_quantity: "",
    image_url: "",

    // audit fields (optional)
    created_by: "",
    updated_by: "",
    created_at: "",
    updated_at: "",
  });

  useEffect(() => {
    if (item) {
      // map incoming item -> formData; coerce numbers to strings to populate inputs
      setFormData((prev) => ({
        ...prev,
        ...item,
        cost: item.cost ?? "",
        markup: item.markup ?? "",
        price: item.price ?? "",
        tax: item.tax ?? "",
        quantity: item.quantity ?? "",
        reorder_point: item.reorder_point ?? "",
        preferred_quantity: item.preferred_quantity ?? "",
        warning_quantity: item.warning_quantity ?? "",
        image_url: item.image_url ?? "",
        created_by: item.created_by ?? "",
        updated_by: item.updated_by ?? "",
        created_at: item.created_at ?? "",
        updated_at: item.updated_at ?? "",
      }));
    }
  }, [item]);

  // helper to safely parse float
  const toNumber = (v) => {
    if (v === null || v === undefined || v === "") return NaN;
    const n = Number(String(v).replace(/,/g, ""));
    return Number.isFinite(n) ? n : NaN;
  };

  // Auto-calculation logic:
  // - If user edits cost or markup => compute price
  // - If user edits price => compute markup (if cost > 0)
  useEffect(() => {
    // run after any of these values change
    const cost = toNumber(formData.cost);
    const markup = toNumber(formData.markup);
    const price = toNumber(formData.price);
    const edited = lastEditedRef.current;

    // If user last edited cost or markup, compute price
    if (edited === "cost" || edited === "markup") {
      if (!Number.isNaN(cost)) {
        const computedMarkup = Number.isNaN(markup) ? 0 : markup;
        const computedPrice = cost * (1 + computedMarkup / 100);
        // round to 2 decimals
        const roundedPrice = Math.round(computedPrice * 100) / 100;
        // programmatic update: set lastEdited to null afterward
        setFormData((prev) => ({ ...prev, price: roundedPrice.toString() }));
        setLastEdited(null);
      }
      return;
    }

    // If user last edited price, compute markup (only if cost > 0)
    if (edited === "price") {
      if (!Number.isNaN(price) && !Number.isNaN(cost) && cost !== 0) {
        const computedMarkup = ((price - cost) / cost) * 100;
        const roundedMarkup = Math.round(computedMarkup * 100) / 100;
        setFormData((prev) => ({ ...prev, markup: roundedMarkup.toString() }));
      } else {
        // can't compute markup; leave as-is or empty
      }
      setLastEdited(null);
      return;
    }
    // if lastEdited is null (e.g. initial load) we don't auto-convert aggressively
  }, [formData.cost, formData.markup, formData.price]);

  // file -> data URL helper
  const fileToDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });

  const handleChange = (e) => {
    const { name, type, value, checked, files } = e.target;

    if (type === "file") {
      const f = files && files[0];
      setImageFile(f || null);
      if (!f) {
        setFormData((prev) => ({ ...prev, image_url: "" }));
      }
      return;
    }

    // remember user-edited fields for auto-calc behavior
    if (["cost", "markup", "price"].includes(name)) {
      // use the string value as-is (we'll parse later)
      setLastEdited(name);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // handle removal of chosen image
  const removeImage = () => {
    setImageFile(null);
    setFormData((prev) => ({ ...prev, image_url: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMessage("");

    try {
      // if an image file was chosen, convert to data URL and attach
      if (imageFile) {
        const dataUrl = await fileToDataUrl(imageFile);
        // attach data url
        formData.image_url = dataUrl;
      }

      // ensure numeric fields are numbers on save
      const payload = {
        ...formData,
        cost: Number(formData.cost || 0),
        markup: Number(formData.markup || 0),
        price: Number(formData.price || 0),
        tax: Number(formData.tax || 0),
        quantity: Number(formData.quantity || 0),
        reorder_point: Number(formData.reorder_point || 0),
        preferred_quantity: Number(formData.preferred_quantity || 0),
        warning_quantity: Number(formData.warning_quantity || 0),
      };

      // call parent's onSave (should do POST or PUT)
      await onSave(payload);
      setStatusMessage("✅ Saved successfully!");
      setTimeout(() => setStatusMessage(""), 2500);
    } catch (err) {
      console.error("Save error", err);
      setStatusMessage("❌ Error saving item.");
    } finally {
      setSaving(false);
      // keep modal open so user sees status; parent can close if desired
    }
  };

  // image preview source
  const previewSrc = imageFile
    ? URL.createObjectURL(imageFile)
    : formData.image_url
    ? formData.image_url
    : null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-start overflow-auto z-50 py-10">
      <div className="bg-gray-900 rounded-xl w-full max-w-6xl p-6 shadow-2xl border border-gray-700 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-200"
        >
          <X size={20} />
        </button>

        <h2 className="text-xl font-semibold mb-4 text-gray-100">
          {item ? "Edit Product" : "New Product"}
        </h2>

        {/* Tabs */}
        <div className="flex border-b border-gray-700 mb-4">
          {["details", "price", "stock", "comments"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium ${
                activeTab === tab
                  ? "text-green-400 border-b-2 border-green-400"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              {tab === "details"
                ? "Details"
                : tab === "price"
                ? "Price & Tax"
                : tab === "stock"
                ? "Stock Control"
                : "Comments"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* DETAILS TAB */}
          {activeTab === "details" && (
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-2 bg-gray-800 rounded text-gray-100"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">Product Group</label>
                  <input
                    type="text"
                    name="product_group"
                    value={formData.product_group}
                    onChange={handleChange}
                    className="w-full p-2 bg-gray-800 rounded text-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">SKU</label>
                  <input
                    type="text"
                    name="sku"
                    value={formData.sku}
                    onChange={handleChange}
                    className="w-full p-2 bg-gray-800 rounded text-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">Barcode</label>
                  <input
                    type="text"
                    name="barcode"
                    value={formData.barcode}
                    onChange={handleChange}
                    className="w-full p-2 bg-gray-800 rounded text-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">Measurement Unit</label>
                  <input
                    type="text"
                    name="measurement_unit"
                    value={formData.measurement_unit}
                    onChange={handleChange}
                    className="w-full p-2 bg-gray-800 rounded text-gray-100"
                  />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex items-center gap-2 text-gray-200">
                    <input
                      type="checkbox"
                      name="is_enabled"
                      checked={!!formData.is_enabled}
                      onChange={handleChange}
                    />
                    <span>Active</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-200">
                    <input
                      type="checkbox"
                      name="is_service"
                      checked={!!formData.is_service}
                      onChange={handleChange}
                    />
                    <span>Service (not using stock)</span>
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-300 mb-1">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    className="w-full p-2 bg-gray-800 rounded text-gray-100"
                  />
                </div>
              </div>

              {/* Image column */}
              <div className="border-l border-gray-700 pl-4">
                <label className="block text-gray-300 mb-1">Image</label>

                <div className="mb-3">
                  {previewSrc ? (
                    <div className="relative">
                      <img
                        src={previewSrc}
                        alt="preview"
                        className="w-full h-44 object-contain rounded bg-gray-800 border border-gray-700"
                      />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute top-1 right-1 bg-gray-700 px-2 py-1 rounded text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="w-full h-44 flex items-center justify-center rounded bg-gray-800 border border-gray-700 text-gray-500">
                      No image
                    </div>
                  )}
                </div>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleChange}
                  name="image"
                />

                <p className="text-xs text-gray-500 mt-2">
                  Upload product image (JPEG/PNG). For now the image is stored as a data URL.
                </p>

                {/* Display audit fields if present */}
                <div className="mt-4 text-xs text-gray-400 space-y-1">
                  {formData.created_by && (
                    <div>
                      <strong className="text-gray-300">Created by:</strong>{" "}
                      {formData.created_by}
                    </div>
                  )}
                  {formData.created_at && (
                    <div>
                      <strong className="text-gray-300">Created at:</strong>{" "}
                      {String(formData.created_at)}
                    </div>
                  )}
                  {formData.updated_by && (
                    <div>
                      <strong className="text-gray-300">Updated by:</strong>{" "}
                      {formData.updated_by}
                    </div>
                  )}
                  {formData.updated_at && (
                    <div>
                      <strong className="text-gray-300">Updated at:</strong>{" "}
                      {String(formData.updated_at)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* PRICE TAB */}
          {activeTab === "price" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-1">Cost</label>
                <input
                  type="number"
                  step="0.01"
                  name="cost"
                  value={formData.cost}
                  onChange={(e) => {
                    handleChange(e);
                  }}
                  className="w-full p-2 bg-gray-800 rounded text-gray-100"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Markup (%)</label>
                <input
                  type="number"
                  step="0.01"
                  name="markup"
                  value={formData.markup}
                  onChange={(e) => {
                    handleChange(e);
                  }}
                  className="w-full p-2 bg-gray-800 rounded text-gray-100"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Price</label>
                <input
                  type="number"
                  step="0.01"
                  name="price"
                  value={formData.price}
                  onChange={(e) => {
                    handleChange(e);
                  }}
                  className="w-full p-2 bg-gray-800 rounded text-gray-100"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Tax (%)</label>
                <input
                  type="number"
                  step="0.01"
                  name="tax"
                  value={formData.tax}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-800 rounded text-gray-100"
                />
              </div>

              <label className="flex items-center gap-2 text-gray-200 col-span-2">
                <input
                  type="checkbox"
                  name="is_tax_inclusive_price"
                  checked={!!formData.is_tax_inclusive_price}
                  onChange={handleChange}
                />
                Price is tax inclusive
              </label>
            </div>
          )}

          {/* STOCK TAB */}
          {activeTab === "stock" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-1">Quantity</label>
                <input
                  type="number"
                  step="1"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-800 rounded text-gray-100"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Supplier</label>
                <input
                  type="text"
                  name="supplier"
                  value={formData.supplier}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-800 rounded text-gray-100"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Reorder Point</label>
                <input
                  type="number"
                  name="reorder_point"
                  value={formData.reorder_point}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-800 rounded text-gray-100"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Preferred Quantity</label>
                <input
                  type="number"
                  name="preferred_quantity"
                  value={formData.preferred_quantity}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-800 rounded text-gray-100"
                />
              </div>

              <label className="flex items-center gap-2 text-gray-200 col-span-2">
                <input
                  type="checkbox"
                  name="low_stock_warning"
                  checked={!!formData.low_stock_warning}
                  onChange={handleChange}
                />
                Show low stock warning
              </label>

              <div>
                <label className="block text-gray-300 mb-1">Warning Quantity</label>
                <input
                  type="number"
                  name="warning_quantity"
                  value={formData.warning_quantity}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-800 rounded text-gray-100"
                />
              </div>
            </div>
          )}

          {/* COMMENTS TAB */}
          {activeTab === "comments" && (
            <div>
              <label className="block text-gray-300 mb-1">Internal Notes</label>
              <textarea
                rows={5}
                name="internal_notes"
                placeholder="Add comments, notes, or instructions..."
                className="w-full p-2 bg-gray-800 rounded text-gray-100"
              />
            </div>
          )}

          {/* Footer buttons */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-700">
            <p className="text-sm text-gray-400">{statusMessage}</p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className={`${
                  saving ? "bg-green-800 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
                } px-4 py-2 rounded-lg`}
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
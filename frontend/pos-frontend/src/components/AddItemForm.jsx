import React, { useState } from "react";

const AddItemForm = ({ onItemAdded }) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newItem = { name, price: parseFloat(price), image_url: imageUrl };

    const response = await fetch("http://127.0.0.1:8000/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem),
    });

    if (response.ok) {
      const data = await response.json();
      onItemAdded(data);
      setName("");
      setPrice("");
      setImageUrl("");
    } else {
      alert("Failed to add item");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-item-form">
      <h2>Add New Item</h2>
      <input
        type="text"
        placeholder="Item Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        required
      />
      <button type="submit">Add Item</button>
    </form>
  );
};

export default AddItemForm;
import React, { useEffect, useState } from "react";
import ItemCard from "./ItemCard";
import AddItemForm from "./AddItemForm";
import "../Styles/POS.css";

const POS = () => {
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    const response = await fetch("http://127.0.0.1:8000/items");
    const data = await response.json();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div className="pos-container">
      <h1>Point of Sale (POS)</h1>
      <AddItemForm onItemAdded={fetchItems} />
      <div className="item-grid">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default POS;
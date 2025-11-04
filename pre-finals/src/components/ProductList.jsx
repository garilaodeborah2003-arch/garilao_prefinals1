import React, { useState } from "react";
import ProductDetail from "./ProductDetail";

const ProductList = ({ products, onUpdateQuantity, total }) => {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filteredProducts =
    filter === "All"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <div className="product-list">
      <h2>Product List</h2>

      <select onChange={(e) => setFilter(e.target.value)} value={filter}>
        <option value="All">All Categories</option>
        {[...new Set(products.map((p) => p.category))].map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <div className="card-container">
        {filteredProducts.map((p) => (
          <div key={p.id} className={`card ${p.quantity < 5 ? "low-stock" : ""}`}>
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>₱{p.price.toLocaleString()}</p>
            <p>Qty: {p.quantity}</p>
            <p>Subtotal: ₱{(p.price * p.quantity).toLocaleString()}</p>

            <div className="buttons">
              <button onClick={() => onUpdateQuantity(p.id, 1)}>+</button>
              <button onClick={() => onUpdateQuantity(p.id, -1)}>-</button>
              <button onClick={() => setSelected(p)}>Details</button>
            </div>
          </div>
        ))}
      </div>

      <h3>Total Value: ₱{total.toLocaleString()}</h3>

      {selected && (
        <ProductDetail product={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
};

export default ProductList;
import React from "react";

const ProductDetail = ({ product, onClose }) => {
  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{product.name}</h2>
        <p><b>Category:</b> {product.category}</p>
        <p><b>Description:</b> {product.description}</p>
        <p><b>Specifications:</b> {product.specs}</p>
        <p><b>Rating:</b> {product.rating} ⭐</p>
        <p><b>Price:</b> ₱{product.price.toLocaleString()}</p>
        <p><b>Quantity:</b> {product.quantity}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default ProductDetail;
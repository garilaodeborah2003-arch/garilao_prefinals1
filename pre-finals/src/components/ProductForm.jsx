import React, { useState } from "react";

const ProductForm = ({ onAddProduct }) => {
  const [form, setForm] = useState({
    image: "",
    name: "",
    category: "",
    description: "",
    specs: "",
    rating: "",
    price: "",
    quantity: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const empty = Object.values(form).some((v) => v === "");
    if (empty) {
      alert("Please fill in all fields!");
      return;
    }
    onAddProduct({
      ...form,
      id: Date.now(),
      price: parseFloat(form.price),
      quantity: parseInt(form.quantity),
      rating: parseFloat(form.rating),
    });
    setForm({
      image: "",
      name: "",
      category: "",
      description: "",
      specs: "",
      rating: "",
      price: "",
      quantity: "",
    });
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>Add New Product</h2>
      {Object.keys(form).map((key) => (
        <input
          key={key}
          type={key === "price" || key === "quantity" || key === "rating" ? "number" : "text"}
          name={key}
          placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
          value={form[key]}
          onChange={handleChange}
        />
      ))}
      <button type="submit">Add Product</button>
    </form>
  );
};

export default ProductForm;

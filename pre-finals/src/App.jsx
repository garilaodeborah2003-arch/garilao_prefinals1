import React, { useState, useEffect } from "react";
import { defaultProducts } from "./data/products";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import "./App.css";

function App() {
  const [products, setProducts] = useState(defaultProducts);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const newTotal = products.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0
    );
    setTotal(newTotal);
  }, [products]);

  const handleAddProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  const handleUpdateQuantity = (id, change) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, quantity: Math.max(0, p.quantity + change) }
          : p
      )
    );
  };

  return (
    <div className="App">
      <h1>Product Management App</h1>
      <ProductForm onAddProduct={handleAddProduct} />
      <ProductList
        products={products}
        onUpdateQuantity={handleUpdateQuantity}
        total={total}
      />
    </div>
  );
}

export default App;
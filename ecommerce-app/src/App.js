import React, { useState } from "react";
import "./App.css";

import shoesImg from "./images/shoes.jpg";
import bagImg from "./images/bag.jpg";
import watchImg from "./images/watch.jpg";

function App() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const products = [
    { id: 1, name: "Shoes", price: 1500, image: shoesImg },
    { id: 2, name: "Bag", price: 1000, image: bagImg },
    { id: 3, name: "Watch", price: 2000, image: watchImg }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
    setTotal(total + product.price);
  };

  return (
    <div>

      {/* 🔵 Flipkart Style Navbar */}
      <div
        style={{
          backgroundColor: "#2874f0",
          padding: "15px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "white"
        }}
      >
        <h2 style={{ margin: 0 }}>Flipkart Clone</h2>

        <input
          type="text"
          placeholder="Search for products..."
          style={{
            width: "40%",
            padding: "8px",
            borderRadius: "3px",
            border: "none"
          }}
        />

        <div>
          🛒 Cart ({cart.length})
        </div>
      </div>

      {/* 🔽 Products Section */}
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h1>Simple React E-Commerce</h1>

        <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid gray",
                padding: "10px",
                width: "200px",
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                }}
              />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        <h2>Total: ₹{total}</h2>
      </div>

    </div>
  );
}

export default App;

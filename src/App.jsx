import React from "react";
import ProductContainer from "./components/ProductContainer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>🛍️ Smart Product Store</h1>
        <p>Advanced Product Listing – Week 6</p>
      </header>

      <ProductContainer />
    </div>
  );
}

export default App;
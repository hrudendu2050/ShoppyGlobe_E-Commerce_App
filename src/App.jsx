// src/App.js

import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ProductList from './components/ProductList';
// import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import NotFound from './components/NotFound';
import { lazy } from 'react';
import './App.css';

const Detail= lazy(()=>import("./components/ProductDetail.jsx"));


function App() {
  // State for products and cart
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cart, setCart] = useState([]);

  // --- Data Fetching with useEffect ---
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://dummyjson.com/products');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        // The API returns an object with a 'products' array
        setProducts(data.products);
        setError(null);
      } catch (e) {
        console.error("Failed to fetch products:", e);
        setError("Failed to load products. Please check your connection.");
      } finally {
        setLoading(false);
      }
    };

  fetchProducts();
  }, []); // Empty dependency array means this runs only once on mount
  // ------------------------------------

  // --- Cart Management Functions ---

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (id, newQuantity) => {
    setCart((prevCart) => {
      if (newQuantity <= 0) {
        return prevCart.filter(item => item.id !== id);
      }
      return prevCart.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      );
    });
  };

  const clearCart = () => {
    setCart([]);
  };
  // --------------------------------------------------

  // --- Conditional Rendering for Data Status ---

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px', fontSize: '1.5em' }}>
        **Loading Products... 🔄**
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '100px', color: 'red', border: '1px solid red' }}>
        **Error:** {error}
        <p>Could not connect to the product catalog.</p>
      </div>
    );
  }

  // --- Main Application Structure ---

  return (
    <Router>
      <Header cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} />
      <main>
        <Routes>
          {/* Home Page: Product List */}
          <Route path="/" element={<ProductList products={products} addToCart={addToCart} />} />

          {/* Product Detail Page */}
          <Route path="/product/:id" element={<Suspense fallback={<div><h1>Loading...</h1></div>}><Detail products={products} addToCart={addToCart}/></Suspense>} />

          {/* Shopping Cart */}
          <Route path="/cart" element={<Cart cart={cart} updateQuantity={updateQuantity} />} />

          {/* Checkout Page */}
          <Route path="/checkout" element={<Checkout cart={cart} clearCart={clearCart} />} />

          {/* 404 Not Found Page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
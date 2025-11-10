// src/components/Cart.js

import React from 'react';
import { Link } from 'react-router-dom';
import CartItem from './CartItem';

function Cart({ cart, updateQuantity }) {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Your Cart is Empty 😔</h2>
        <p>Start shopping to add items!</p>
        <Link to="/">Go to Products</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: 'auto' }}>
      <h2>🛍️ Shopping Cart</h2>
      {cart.map(item => (
        <CartItem key={item.id} item={item} updateQuantity={updateQuantity} />
      ))}
      <div style={{ textAlign: 'right', marginTop: '30px', fontSize: '1.2em' }}>
        **Cart Total: ${total.toFixed(2)}**
      </div>
      <div style={{ textAlign: 'right', marginTop: '20px' }}>
        <Link to="/checkout" style={{ padding: '15px 30px', background: 'blue', color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}

export default Cart;
// src/components/Checkout.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Checkout({ cart, clearCart }) {
  const [orderDetails, setOrderDetails] = useState({ name: '', email: '', address: '' });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart(); // Empty the cart

    // Redirect to Home after 3 seconds
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  const handleChange = (e) => {
    setOrderDetails({ ...orderDetails, [e.target.name]: e.target.value });
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Your cart is empty. Nothing to checkout!</h2>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div style={{ textAlign: 'center', padding: '100px', background: '#e6ffe6', border: '2px solid green' }}>
        <h2>🎉 Order Placed Successfully!</h2>
        <p>Thank you, **{orderDetails.name}**. You will be redirected to the home page shortly...</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', maxWidth: '1000px', margin: '40px auto', gap: '40px' }}>
      {/* User Details Form */}
      <div style={{ flex: 2 }}>
        <h2>Shipping Details</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input type="text" name="name" placeholder="Full Name" value={orderDetails.name} onChange={handleChange} required style={{ padding: '10px' }} />
          <input type="email" name="email" placeholder="Email" value={orderDetails.email} onChange={handleChange} required style={{ padding: '10px' }} />
          <textarea name="address" placeholder="Shipping Address" value={orderDetails.address} onChange={handleChange} required style={{ padding: '10px' }}></textarea>
          
          <button type="submit" style={{ padding: '15px', background: 'blue', color: 'white', border: 'none', cursor: 'pointer', fontSize: '1.1em' }}>
            Place Order
          </button>
        </form>
      </div>

      {/* Cart Summary */}
      <div style={{ flex: 1, border: '1px solid #ddd', padding: '20px', background: '#f9f9f9' }}>
        <h3>Order Summary</h3>
        {cart.map(item => (
          <p key={item.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
            {item.name} (x{item.quantity})
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </p>
        ))}
        <hr />
        <h4 style={{ display: 'flex', justifyContent: 'space-between' }}>
          **Total**
          <span>**${total.toFixed(2)}**</span>
        </h4>
      </div>
    </div>
  );
}

export default Checkout;
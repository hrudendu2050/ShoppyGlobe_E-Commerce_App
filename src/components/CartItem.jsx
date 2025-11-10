// src/components/CartItem.js

import React from 'react';

function CartItem({ item, updateQuantity }) {
  
// Access thumbnail URL from the API
  const thumbnail = item.title.split(' ').join('-').toLowerCase();

  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', borderBottom: '2px dashed #ccc', marginBottom: '10px'}}>
      <div style={{ flex: 3 }}>
        <img className='Cart-img' src={`https://cdn.dummyjson.com/product-images/${item.category}/${thumbnail}/thumbnail.webp`}/>
        <h3 className='Cart-item'>{item.title}</h3>
        <h4>${item.price.toFixed(2)}</h4>
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
        <span style={{ margin: '0 10px' }}>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
      </div>
      <div style={{ flex: 1, textAlign: 'right' }}>
        ${(item.price * item.quantity).toFixed(2)}
      </div>
      <button onClick={() => updateQuantity(item.id, 0)} style={{ background: 'red', color: 'white', border: 'none', marginLeft: '20px' }}>
        Remove
      </button>
    </div>
  );
}

export default CartItem;
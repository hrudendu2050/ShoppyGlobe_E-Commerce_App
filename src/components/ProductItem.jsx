// src/components/ProductItem.js

import React from 'react';
import { Link } from 'react-router-dom';

function ProductItem({ product, addToCart }) {
    const title1 = product.title.split(' ').join('-').toLowerCase();

  return (
    <div className='Product-item'>
        <img src={`https://cdn.dummyjson.com/product-images/${product.category}/${title1}/thumbnail.webp`}/>
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'teal' }}>
        <h2 className='Title'>{product.title}</h2>
        <span className='Details'>
            <h4 className='Ratings'>{product.rating}⭐</h4>
            <h4 className='Category'>{product.category.toUpperCase()}</h4>
        </span>
        <h3 className='Ship'>{product.shippingInformation}</h3>
        </Link>
      <p>${product.price.toFixed(2)}</p>
      <button onClick={() => addToCart(product)} style={{ padding: '10px', background: 'green', color: 'white', border: 'none', cursor: 'pointer' }}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductItem;
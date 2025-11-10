// src/components/ProductDetail.js

import React from 'react';
import { useParams, Navigate } from 'react-router-dom';

function ProductDetail({ products, addToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    // Redirect to 404 page
    return <Navigate to="/404" />;
  }
  const title1 = product.title.split(' ').join('-').toLowerCase();

  return (
    <div style={{ padding: '30px', maxWidth: '600px', margin: 'auto' }}>
      <h2>{product.title}</h2>
      <img src={`https://cdn.dummyjson.com/product-images/${product.category}/${title1}/thumbnail.webp`}/>
      <span className='Details'>
            <h4 className='Ratings'>{product.rating}⭐</h4>
            <h4 className='Category'>{product.category.toUpperCase()}</h4>
        </span>
      <p style={{ fontSize: '1.2em' }}>{product.description}</p>
      <h3>Best Price: ${product.price.toFixed(2)}</h3>
      <button onClick={() => addToCart(product)} style={{ padding: '15px', fontSize: '1.1em', background: 'green', color: 'white', border: 'none', cursor: 'pointer', marginTop: '20px' }}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetail;
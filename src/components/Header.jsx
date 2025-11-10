// src/components/Header.js

import React from 'react';
import { Link } from 'react-router-dom';

function Header({ cartCount }) {
  return (
    <header className='Header'>
      <h1>
        <Link to="/" style={{ textDecoration: 'none', color: 'black' }}>
          🛒 ShoppyGlobe
        </Link>
      </h1>
      <nav className='Navigate-btn'>
        <Link to="/" style={{ marginRight: '15px', marginTop: '20px' }}>Home</Link>
        <Link to="/cart">
          Cart ({cartCount}) 🛍️
        </Link>
      </nav>
    </header>
  );
}

export default Header;
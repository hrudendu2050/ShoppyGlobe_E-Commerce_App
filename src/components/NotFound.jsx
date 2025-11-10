// src/components/NotFound.js

import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function NotFound() {
  const location = useLocation();

  return (
    <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#fdd', border: '2px solid red', margin: '50px', borderRadius: '10px' }}>
      <h1>404 - Page Not Found 🚫</h1>
      <p style={{ fontSize: '1.2em' }}>
        We couldn't find the page you were looking for.
      </p>
      <div style={{ textAlign: 'left', display: 'inline-block', border: '1px dashed #c00', padding: '20px', marginTop: '20px', backgroundColor: '#fff' }}>
        **Error Details:**
        <ul>
          <li>**Status:** 404 Not Found</li>
          <li>**Requested Path:** `{location.pathname}`</li>
          <li>**Reason:** The requested resource does not exist on the server.</li>
        </ul>
      </div>
      <p style={{ marginTop: '30px' }}>
        <Link to="/" style={{ padding: '10px 20px', background: 'teal', color: 'white', textDecoration: 'none' }}>
          Go to Home Page
        </Link>
      </p>
    </div>
  );
}

export default NotFound;
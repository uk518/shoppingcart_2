// src/pages/HomePage.jsx
import React, { useState, Suspense, lazy } from 'react';
import Header from '../shared/Header';

const ProductList = lazy(() => import('../components/Product/ProductList'));

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <>
      <Header />
      <div style={{ padding: '1rem' }}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '0.5rem',
            fontSize: '1rem',
            width: '100%',
            maxWidth: '400px',
            marginBottom: '1rem',
          }}
        />
        <Suspense fallback={<div>Loading products...</div>}>
          <ProductList searchTerm={searchTerm} />
        </Suspense>
      </div>
    </>
  );
};

export default HomePage;

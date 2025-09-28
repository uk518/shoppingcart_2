// src/pages/ProductDetailPage.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import productsData from '../data/products.json';
import ProductImageSlider from '../components/Product/ProductImageSlider';
import { useCart } from '../context/CartContext'; // ✅ import

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart(); // ✅ use cart

  const product = productsData.find((p) => p.id === parseInt(id));

  if (!product) {
    return <p>Product not found.</p>;
  }

  const handleAddToCart = () => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem' }}>
        ← Back
      </button>

      <h2>{product.name}</h2>
      <ProductImageSlider images={product.images} />

      <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
        Price: ${product.price.toFixed(2)}
      </p>

      <p style={{ marginTop: '1rem', lineHeight: '1.6' }}>{product.description}</p>

      <button
        onClick={handleAddToCart}
        style={{
          marginTop: '1.5rem',
          padding: '0.6rem 1.2rem',
          fontSize: '1rem',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetailPage;

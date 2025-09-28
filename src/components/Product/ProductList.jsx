// src/components/Product/ProductList.jsx
import React from 'react';
import productsData from '../../data/products.json';
import { useNavigate } from 'react-router-dom';
import './ProductList.css';
import { useCart } from '../../context/CartContext'; // adjust path if needed

const ProductList = ({ searchTerm = '' }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart(); // ✅ Get addToCart


  const handleAddToCart = (product) => {
    addToCart(product); // ✅ Use addToCart from context
    // For now, just log to console — later we can use cart context or localStorage
    console.log('Added to cart:', product);
  };

  const handleViewDetails = (id) => {
    navigate(`/product/${id}`);
  };

  const filteredProducts = productsData.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="product-grid">
      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
            />
            <h3>{product.name}</h3>
            <p>${product.price.toFixed(2)}</p>
            <div className="product-actions">
              <button onClick={() => handleAddToCart(product)}
                style={{
        padding: '0.5rem 1rem',
        backgroundColor: 'green',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginTop: '0.5rem'
      }}
    >
      🛒 Add to Cart
    </button>
              <button onClick={() => handleViewDetails(product.id)}>View Details</button>
            </div>
          </div>
        ))
      ) : (
        <p style={{ gridColumn: '1 / -1' }}>No products found.</p>
      )}
    </div>
  );
};

export default ProductList;
